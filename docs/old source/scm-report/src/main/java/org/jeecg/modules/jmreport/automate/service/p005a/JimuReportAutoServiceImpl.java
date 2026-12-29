package org.jeecg.modules.jmreport.automate.service.p005a;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;

import java.io.File;
import java.sql.SQLSyntaxErrorException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ScheduledFuture;
import jakarta.annotation.PostConstruct;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.jmreport.automate.conf.JimuRepAutomateConfigBean;
import org.jeecg.modules.jmreport.automate.model.JimuReportAutoExportVO;
import org.jeecg.modules.jmreport.automate.tasks.AutoAsyncTasks;
import org.jeecg.modules.jmreport.automate.script.PyExecHandler;
import org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.FileUtils;
import org.jeecg.modules.jmreport.common.util.RandomUtil;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportExportJobDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportExportLogDao;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportExportJob;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportExportLog;
import org.jeecg.modules.jmreport.desreport.util.JmPageUtil;
import org.jeecg.modules.jmreport.desreport.util.RestTemplateUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.support.CronExpression;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;

/* compiled from: JimuReportAutoServiceImpl.java */
@Service("jimuReportAutoServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.automate.service.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/service/a/a.class */
public class JimuReportAutoServiceImpl implements IJimuReportAutoService {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportAutoServiceImpl.class);

    @Autowired
    JimuRepAutomateConfigBean automateConfigBean;

    @Autowired
    JmReportBaseConfig jmReportBaseConfig;

    @Autowired
    AutoAsyncTasks autoAsyncTasks;

    @Autowired
    private HttpServletResponse response;

    @Autowired
    PyExecHandler pyExecHandler;

    @Autowired
    JimuReportExportLogDao jimuReportExportLogDao;

    @Autowired
    JimuReportExportJobDao jimuReportExportJobDao;

    @Autowired
    @Qualifier("jmTaskScheduler")
    private TaskScheduler taskScheduler;

    @Autowired
    private JimuRepAutomateConfigBean jimuRepAutomateConfigBean;

//    已调度任务
    /* renamed from: b */
    private final Map<String, ScheduledFuture<?>> scheduledTasks = new ConcurrentHashMap();

    @Override // org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService
    public Result<?> autoExport(JimuReportAutoExportVO jimuReportAutoExportVO, boolean useScript) {
        if (null == jimuReportAutoExportVO) {
            return Result.error("参数不能为空");
        }
        if (OkConvertUtils.isEmpty(jimuReportAutoExportVO.getReportParams()) && OkConvertUtils.isEmpty(jimuReportAutoExportVO.getReportIds())) {
            return Result.error("请选择需要导出的报表");
        }
        if (OkConvertUtils.isEmpty(jimuReportAutoExportVO.getReceiverEmail())) {
            String exportFrom = jimuReportAutoExportVO.getExportFrom();
            if (OkConvertUtils.isEmpty(exportFrom) && !"job".equals(exportFrom)) {
                return Result.error("请输入接收通知的邮箱地址");
            }
        }
        if (OkConvertUtils.isEmpty(jimuReportAutoExportVO.getExportType())) {
            jimuReportAutoExportVO.setExportType("PDF");
        }
        if (!useScript) {
            String pluginDomain = this.automateConfigBean.getExport().getPluginDomain();
            if (OkConvertUtils.isEmpty(pluginDomain)) {
                return Result.error("请配置插件地址和端口");
            }
            try {
                RestTemplateUtils.m1275a(String.format("%s/export/conn/test", pluginDomain), Result.class);
            } catch (RestClientException e) {
                log.error(e.getMessage(), e);
                return Result.error("连接导出插件失败,请检查插件是否正常启动.");
            }
        }
        String str = DateUtils.formatDateWithPattern(new Date(), "yyyyMMddHHmmss") + RandomUtil.getInstance().generateRandomString(6);
        jimuReportAutoExportVO.setBatchNo(str);
        this.autoAsyncTasks.submitAutoExportTask(jimuReportAutoExportVO, useScript);
        return Result.OK("已启动后台导出任务", str);
    }

    @Override // org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService
    public Result<?> download(String batchNo, String signature) {
        if (OkConvertUtils.isEmpty(batchNo)) {
            return Result.error("批次号不能为空");
        }
        if (batchNo.length() < 6) {
            return Result.error("批次号错误");
        }
        int expired = this.automateConfigBean.getExport().getExpired();
        if (expired > 0) {
            try {
                if (DateUtils.getDateDifference(DateUtils.DiffType.DAY, new Date(), new Date(Long.parseLong(batchNo.trim().substring(0, batchNo.length() - 6)))) > expired) {
                    return Result.error("因超过有效期,该文件已被清理");
                }
            } catch (NumberFormatException e) {
                return Result.error("批次号错误");
            }
        }
        if (OkConvertUtils.isNotEmpty(signature)) {
            validateSignature(batchNo, signature);
        }
        String atoExportDownloadPath = this.autoAsyncTasks.getAtoExportDownloadPath();
        String str = atoExportDownloadPath + batchNo;
        if (!new File(str).exists()) {
            return Result.error("下载目录不存在");
        }
        String str2 = batchNo + ".zip";
        String str3 = atoExportDownloadPath + File.separator + str2;
        try {
            FileUtils.zipDirectory(str3, str);
        } catch (Exception e2) {
            log.error(e2.getMessage(), e2);
        }
        FileUtils.downloadFile(this.response, str3, str2);
        return null;
    }

    /**
     * 验证签名
     * @param str
     * @param str2
     */
    /* renamed from: a */
    private void validateSignature(String str, String str2) {
        if (OkConvertUtils.isEmpty(str2)) {
            log.error("下载批量导出报表失败:文件签名为空.");
            throw new JimuReportException("非法请求");
        }
        JimuReportExportLog byBatchNo = this.jimuReportExportLogDao.getByBatchNo(str);
        if (byBatchNo == null) {
            log.error("下载批量导出报表失败:导出记录不存在.");
            throw new JimuReportException("导出记录不存在");
        }
        if (!str2.trim().equals(AutoAsyncTasks.generateDownloadToken(byBatchNo.getId(), str))) {
            log.error("下载批量导出报表失败:文件签名验证失败.");
            throw new JimuReportException("非法请求");
        }
        byBatchNo.setUpdateTime(new Date());
    }

    @Override // org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService
    public Result<?> queryExportLogs(Integer pageNo, Integer pageSize, String batchNo, String fromId) {
        try {
            JimuReportExportLog jimuReportExportLog = new JimuReportExportLog();
            if (OkConvertUtils.isNotEmpty(batchNo)) {
                batchNo = "%" + batchNo + "%";
            }
            jimuReportExportLog.setBatchNo(batchNo);
            jimuReportExportLog.setFromId(fromId);
            return Result.OK(JmPageUtil.convertToJmPage(this.jimuReportExportLogDao.pageList(jimuReportExportLog, pageNo.intValue(), pageSize.intValue())));
        } catch (Throwable th) {
            throw new RuntimeException(th);
        }
    }

    @Override // org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService
    public Result<?> deleteExportLog(String id) {
        this.jimuReportExportLogDao.deleteById(id);
        return Result.OK("删除成功", true);
    }

    /**
     * 初始化任务
     */
    /* JADX WARN: Multi-variable type inference failed */
    @PostConstruct
    /* renamed from: a */
    public void initializeJobs() {
        List<JimuReportExportJob> arrayList = new ArrayList();
        try {
            arrayList = this.jimuReportExportJobDao.queryAllByStatus(1);
        } catch (Throwable th) {
            if ((th.getCause() instanceof SQLSyntaxErrorException) && th.getMessage().contains("doesn't exist")) {
                log.error("导出任务表(jimu_report_export_job)不存在，定时导出报表功能将无法使用。");
            } else {
                log.error(th.getMessage(), th);
            }
        }
        for (JimuReportExportJob jimuReportExportJob : arrayList) {
            try {
                scheduleJob(jimuReportExportJob);
            } catch (Exception e) {
                log.warn("启动定时导出任务失败:" + jimuReportExportJob.getId() + e.getMessage(), e);
            }
        }
    }

    /**
     * 调度任务
     * @param jimuReportExportJob
     * @return
     */
    /* renamed from: a */
    private Result<?> scheduleJob(JimuReportExportJob jimuReportExportJob) {
        if (this.scheduledTasks.containsKey(jimuReportExportJob.getId())) {
            return Result.OK();
        }
        Date date = new Date();
        if (OkConvertUtils.isNotEmpty(jimuReportExportJob.getEndTime()) && jimuReportExportJob.getEndTime().before(date)) {
            return Result.error("已经超过截止时间");
        }
        if (OkConvertUtils.isEmpty(jimuReportExportJob.getReportConf())) {
            return Result.error("请先配置需要导出的报表");
        }
        try {
            if (JSON.parseArray(jimuReportExportJob.getReportConf()).isEmpty()) {
                return Result.error("请先配置需要导出的报表");
            }
            Runnable runnable = () -> {
                executeJob(jimuReportExportJob);
            };
            if (!CronExpression.isValidExpression(jimuReportExportJob.getExecInterval())) {
                return Result.error("执行频率不是一个正确的Cron表达式");
            }
            this.scheduledTasks.put(jimuReportExportJob.getId(), this.taskScheduler.schedule(runnable, new CronTrigger(jimuReportExportJob.getExecInterval())));
            return Result.OK();
        } catch (Exception e) {
            return Result.error("请先配置需要导出的报表");
        }
    }

    /**
     * 执行任务
     * @param jimuReportExportJob
     * @return
     */
    /* renamed from: b */
    private Result<?> executeJob(JimuReportExportJob jimuReportExportJob) {
        Result<?> m59c = prepareExport(jimuReportExportJob);
        Date date = new Date();
        if (!m59c.isSuccess()) {
            log.error(m59c.getMessage());
        }
        jimuReportExportJob.setLastRunTime(date);
        this.jimuReportExportJobDao.update(jimuReportExportJob);
        if (OkConvertUtils.isNotEmpty(jimuReportExportJob.getEndTime()) && jimuReportExportJob.getEndTime().before(date)) {
            cancelJob(jimuReportExportJob.getId());
        }
        return m59c;
    }

    /**
     * 准备导出
     * @param jimuReportExportJob
     * @return
     */
    /* renamed from: c */
    private Result<?> prepareExport(JimuReportExportJob jimuReportExportJob) {
        if (OkConvertUtils.isNotEmpty(jimuReportExportJob.getBeginTime()) && jimuReportExportJob.getBeginTime().after(new Date())) {
            return Result.error("未到开始时间");
        }
        String reportConf = jimuReportExportJob.getReportConf();
        if (OkConvertUtils.isEmpty(reportConf)) {
            return Result.error("请先配置报表");
        }
        try {
            JSONArray parseArray = JSONArray.parseArray(reportConf);
            if (OkConvertUtils.isEmpty(parseArray)) {
                return Result.error("请先配置报表");
            }
            ArrayList arrayList = new ArrayList();
            parseArray.stream().map(obj -> {
                return (JSONObject) obj;
            }).forEach(jSONObject -> {
                String string = jSONObject.getString(JmConst.Form_Constant.REPORT_ID);
                JimuReportAutoExportVO.C0013a c0013a = new JimuReportAutoExportVO.C0013a();
                c0013a.setId(string);
                Object obj2 = jSONObject.get("params");
                Map<String, String> hashMap = new HashMap();
                if (OkConvertUtils.isNotEmpty(obj2)) {
//                    hashMap = (Map) TypeUtils.castToJavaBean(obj2, Map.class);
                    hashMap = JSON.toJavaObject(obj2, Map.class);
                }
                if (OkConvertUtils.isNotEmpty(hashMap)) {
                    c0013a.setParams(hashMap);
                }
                if (OkConvertUtils.isNotEmpty(jSONObject.get("exportType"))) {
                    c0013a.setExportType(jSONObject.getString("exportType"));
                }
                arrayList.add(c0013a);
            });
            JimuReportAutoExportVO jimuReportAutoExportVO = new JimuReportAutoExportVO();
            if (OkConvertUtils.isNotEmpty(jimuReportExportJob.getReceiverEmail())) {
                jimuReportAutoExportVO.setReceiverEmail(jimuReportExportJob.getReceiverEmail());
            }
            jimuReportAutoExportVO.setReportParams(arrayList);
            jimuReportAutoExportVO.setExportType("PDF");
            jimuReportAutoExportVO.setExportFrom("job");
            jimuReportAutoExportVO.setFromId(jimuReportExportJob.getId());
            jimuReportAutoExportVO.setFromName(jimuReportExportJob.getName());
            String apiBasePath = this.jmReportBaseConfig.getApiBasePath();
            if (OkConvertUtils.isNotEmpty(apiBasePath)) {
                jimuReportAutoExportVO.setDomain(apiBasePath);
            }
            if (OkConvertUtils.isNotEmpty(jimuReportExportJob.getFileSyncPath())) {
                jimuReportAutoExportVO.setFileSyncPath(jimuReportExportJob.getFileSyncPath());
            }
            return autoExport(jimuReportAutoExportVO, !this.jimuRepAutomateConfigBean.getExport().m52a());
        } catch (Exception e) {
            return Result.error("请先配置报表");
        }
    }

    /**
     * 取消任务
     * @param str
     * @return
     */
    /* renamed from: a */
    public Result<?> cancelJob(String str) {
        ScheduledFuture<?> scheduledFuture = this.scheduledTasks.get(str);
        if (scheduledFuture != null) {
            if (scheduledFuture.cancel(true)) {
                this.scheduledTasks.remove(str);
                return Result.OK();
            }
            return Result.error("操作失败");
        }
        return Result.OK();
    }

    @Override // org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService
    public Result<?> queryExportJob(Integer pageNo, Integer pageSize, String name) {
        try {
            JimuReportExportJob jimuReportExportJob = new JimuReportExportJob();
            if (OkConvertUtils.isNotEmpty(name)) {
                name = "%" + name + "%";
            }
            jimuReportExportJob.setName(name);
            return Result.OK(JmPageUtil.convertToJmPage(this.jimuReportExportJobDao.pageList(jimuReportExportJob, pageNo.intValue(), pageSize.intValue())));
        } catch (Throwable th) {
            throw new RuntimeException(th);
        }
    }

    @Override // org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService
    public Result<?> getExportJobDetail(String id) {
        return Result.OK(this.jimuReportExportJobDao.get(id));
    }

    @Override // org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService
    public Result<?> saveExportJob(JimuReportExportJob jimuReportExportJob) {
        if (OkConvertUtils.isEmpty(jimuReportExportJob.getBeginTime())) {
            jimuReportExportJob.setBeginTime(new Date());
        }
        if (OkConvertUtils.isEmpty(jimuReportExportJob.getStatus())) {
            jimuReportExportJob.setStatus(0);
        }
        if (OkConvertUtils.isEmpty(jimuReportExportJob.getExecInterval())) {
            return Result.error("请输入执行频率");
        }
        if (!CronExpression.isValidExpression(jimuReportExportJob.getExecInterval())) {
            return Result.error("执行频率需要使用正确的Cron表达式");
        }
        if (OkConvertUtils.isNotEmpty(jimuReportExportJob.getFileSyncPath()) && !FileUtils.isPathSafe(jimuReportExportJob.getFileSyncPath())) {
            return Result.error("同步目录不可以使用上一级路径(../)");
        }
        if (OkConvertUtils.isEmpty(jimuReportExportJob.getId())) {
            this.jimuReportExportJobDao.insert(jimuReportExportJob);
        } else {
            this.jimuReportExportJobDao.update(jimuReportExportJob);
        }
        return Result.OK();
    }

    @Override // org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService
    public Result<?> deleteExportJob(String id) {
        JimuReportExportJob jimuReportExportJob = this.jimuReportExportJobDao.get(id);
        if (OkConvertUtils.isEmpty(jimuReportExportJob)) {
            return Result.OK();
        }
        if (OkConvertUtils.isNotEmpty(jimuReportExportJob.getStatus()) && 1 == jimuReportExportJob.getStatus().intValue()) {
            return Result.error("不能删除启动中的导出任务");
        }
        if (this.jimuReportExportJobDao.deleteById(id) > 0) {
            return Result.OK();
        }
        return Result.error("删除失败");
    }

    @Override // org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService
    public Result<?> updateExportJobStatus(JimuReportExportJob jimuReportExportJob) {
        Result<?> m60a;
        if (OkConvertUtils.isEmpty(jimuReportExportJob.getId())) {
            return Result.error("id不能为空");
        }
        JimuReportExportJob jimuReportExportJob2 = this.jimuReportExportJobDao.get(jimuReportExportJob.getId());
        if (OkConvertUtils.isEmpty(jimuReportExportJob2)) {
            return Result.error("导出计划数据不存在");
        }
        jimuReportExportJob2.setStatus(jimuReportExportJob.getStatus());
        Result.error("操作失败");
        if (1 == jimuReportExportJob2.getStatus().intValue()) {
            m60a = scheduleJob(jimuReportExportJob2);
        } else {
            m60a = cancelJob(jimuReportExportJob2.getId());
        }
        if (m60a.isSuccess()) {
            this.jimuReportExportJobDao.update(jimuReportExportJob2);
        }
        return m60a;
    }

    @Override // org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService
    public Result<?> runNow(String jobId) {
        if (OkConvertUtils.isEmpty(jobId)) {
            return Result.error("请选择要执行的任务");
        }
        JimuReportExportJob jimuReportExportJob = this.jimuReportExportJobDao.get(jobId);
        if (OkConvertUtils.isEmpty(jimuReportExportJob)) {
            return Result.error("任务不存在");
        }
        return executeJob(jimuReportExportJob);
    }
}
