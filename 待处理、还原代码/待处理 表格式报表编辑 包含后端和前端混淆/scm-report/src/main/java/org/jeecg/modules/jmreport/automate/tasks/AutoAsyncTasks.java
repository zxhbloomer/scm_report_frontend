package org.jeecg.modules.jmreport.automate.tasks;

import com.alibaba.fastjson2.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.OpenOption;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.jmreport.automate.conf.JimuRepAutomateConfigBean;
import org.jeecg.modules.jmreport.automate.model.JimuReportAutoExportVO;
import org.jeecg.modules.jmreport.automate.script.MailHandler;
import org.jeecg.modules.jmreport.automate.script.PyExecHandler;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.DesformConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.EncryptionUtil;
import org.jeecg.modules.jmreport.common.util.FileUtils;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.common.util.storage.MinioUtil;
import org.jeecg.modules.jmreport.common.util.storage.OssBootUtil;
import org.jeecg.modules.jmreport.config.oss.JmReportUploadConfig;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportExportLogDao;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportExportLog;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.client.HttpComponentsClientHttpRequestFactory;
import org.springframework.http.converter.FormHttpMessageConverter;
import org.springframework.http.converter.StringHttpMessageConverter;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

/* compiled from: AutoAsyncTasks.java */
@Component("autoAsyncTasks")
/* renamed from: org.jeecg.modules.jmreport.automate.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/a/a.class */
public class AutoAsyncTasks {

    /**
     * 默认 Python 脚本名称
     */
    private static final String DEFAULT_SCRIPT_NAME = "auto_export.py";

    /**
     * 插件的导出 URL 路径
     */
    private static final String PLUGIN_EXPORT_ENDPOINT = "/export/report";

    @Autowired
    JimuRepAutomateConfigBean automateConfigBean;

    @Autowired
    MailHandler mailHandler;

    @Autowired
    PyExecHandler pyExecHandler;

    @Autowired
    JimuReportExportLogDao jimuReportExportLogDao;

    @Autowired
    private JmReportUploadConfig jimuReportUploadConfig;

    /* renamed from: b */
    private static final Logger log = LoggerFactory.getLogger(AutoAsyncTasks.class);

    /**
     * 自动导出文件的基础目录
     */
    private static final String BASE_EXPORT_DIRECTORY = File.separator + "temp" + File.separator + "jimuAuto" + File.separator + "export" + File.separator;

    /**
     * 用于维护插件 RestTemplate 的 Map
     */
    private static final Map<String, RestTemplate> PLUGIN_CLIENT_MAP = new ConcurrentHashMap(4);

    /**
     * 用于定时任务调度的线程池
     */
    private static final ScheduledExecutorService SCHEDULED_EXECUTOR = Executors.newScheduledThreadPool(10);

    /**
     * 固定大小的线程池，用于执行导出任务
     */
    public static ExecutorService EXPORT_TASK_EXECUTOR = Executors.newFixedThreadPool(10);


    /**
     * 提交自动报表导出任务。
     * @param jimuReportAutoExportVO 自动导出配置实体
     * @param z 标记是否使用脚本方式
     */
    public void submitAutoExportTask(JimuReportAutoExportVO jimuReportAutoExportVO, boolean z) {
        String exportType = jimuReportAutoExportVO.getExportType();
        if (OkConvertUtils.isEmpty(exportType)) {
            exportType = "PDF";
        }
        StringBuilder sb = new StringBuilder();
        if (OkConvertUtils.isNotEmpty(jimuReportAutoExportVO.getReportParams())) {
            Iterator<JimuReportAutoExportVO.C0013a> it = jimuReportAutoExportVO.getReportParams().iterator();
            while (it.hasNext()) {
                JimuReportAutoExportVO.C0013a next = it.next();
                String id = next.getId();
                Map<String, String> params = next.getParams();
                if (null != params && !params.isEmpty()) {
                    String m11a = buildQueryString(params);
                    if (StringUtils.isNotEmpty(m11a)) {
                        id = id + JmConst.API_QUESTION_MARK + m11a;
                    }
                }
                sb.append(appendTokenToReportId(id, jimuReportAutoExportVO)).append(it.hasNext() ? "#J#" : JmConst.STRING_EMPTY);
            }
        } else {
            sb = new StringBuilder((String) jimuReportAutoExportVO.getReportIds().stream().map(str -> {
                return appendTokenToReportId(str, jimuReportAutoExportVO);
            }).collect(Collectors.joining("#J#")));
        }
        String batchNo = jimuReportAutoExportVO.getBatchNo();
        String m12b = getReportViewUrl(jimuReportAutoExportVO);
        String atoExportDownloadPath = getAtoExportDownloadPath();
        jimuReportAutoExportVO.setExportLogId(createExportLogEntry(z, batchNo, exportType, atoExportDownloadPath, sb, jimuReportAutoExportVO.getExportFrom(), jimuReportAutoExportVO.getFromId()));
        SCHEDULED_EXECUTOR.schedule(() -> {
            updateExportResult(batchNo, false, "导出超时");
        }, this.automateConfigBean.getExport().getTimeout(), TimeUnit.MINUTES);
        EXPORT_TASK_EXECUTOR.execute(() -> {
            Result<?> error;
            HashMap hashMap = new HashMap();
            hashMap.put("batch_no", batchNo);
            hashMap.put("export_type", jimuReportAutoExportVO.getExportType());
            hashMap.put("report_ids", jimuReportAutoExportVO.getReportIds());
            hashMap.put("report_params", jimuReportAutoExportVO.getReportParams4Py());
            hashMap.put("jimu_view_url", m12b);
            hashMap.put("base_download_path", atoExportDownloadPath);
            hashMap.put("token", jimuReportAutoExportVO.getToken());
            if (z) {
                error = this.pyExecHandler.m43a(this.pyExecHandler.resolveScriptPath(DEFAULT_SCRIPT_NAME), (String[]) new ArrayList(Collections.singletonList(EncryptionUtil.encodeBase64(JSONObject.toJSONString(hashMap).getBytes(StandardCharsets.UTF_8)))).toArray(new String[0]));
            } else {
                RestTemplate pluginClient = getPluginClient();
                hashMap.put("print_report", false);
                try {
                    error = (Result) pluginClient.postForEntity(this.automateConfigBean.getExport().getPluginDomain() + PLUGIN_EXPORT_ENDPOINT, hashMap, Result.class, new Object[0]).getBody();
                } catch (RestClientException e) {
                    error = Result.error(e.getMessage());
                }
            }
            boolean z2 = null != error && error.isSuccess();
            updateExportResult(batchNo, z2, null != error ? error.getMessage() : JmConst.STRING_EMPTY);
            if (z2) {
                String str2 = null;
                try {
                    str2 = uploadExportFile(jimuReportAutoExportVO);
                } catch (Exception e2) {
                }
                if (OkConvertUtils.isNotEmpty(str2)) {
                    jimuReportAutoExportVO.setFileSyncedPath(str2);
                }
                notifyExportSuccess(jimuReportAutoExportVO);
                return;
            }
            notifyExportFailure(jimuReportAutoExportVO, null != error ? error.getMessage() : JmConst.STRING_EMPTY);
        });
    }

    /**
     * 将导出的文件上传到指定服务器
     * @param jimuReportAutoExportVO 自动导出配置实体
     * @return 文件上传后的地址
     */
    private String uploadExportFile(JimuReportAutoExportVO jimuReportAutoExportVO) {
        String m154a;
        String fileSyncPath = jimuReportAutoExportVO.getFileSyncPath();
        if (OkConvertUtils.isEmpty(fileSyncPath)) {
            log.warn("取消上传导出文件:未开启上传");
            return null;
        }
        String atoExportDownloadPath = getAtoExportDownloadPath();
        String str = atoExportDownloadPath + jimuReportAutoExportVO.getBatchNo();
        if (!new File(str).exists()) {
            log.warn("上传导出文件失败:下载目录不存在");
            return null;
        }
        String str2 = jimuReportAutoExportVO.getBatchNo() + ".zip";
        String str3 = atoExportDownloadPath + File.separator + str2;
        try {
            FileUtils.zipDirectory(str3, str);
        } catch (Exception e) {
            log.error(e.getMessage(), e);
        }
        File file = new File(str3);
        if (!file.exists()) {
            log.warn("上传导出文件失败:压缩文件不存在");
            return null;
        }
        try {
            String uploadType = this.jimuReportUploadConfig.getUploadType();
            if (CommonConstant.ALIOSS.equals(uploadType)) {
                m154a = OssBootUtil.uploadMultipartFilePath(new FileMultipartFile(file, str2, null), fileSyncPath);
            } else if (CommonConstant.MINIO.equals(uploadType)) {
                m154a = MinioUtil.uploadMultipartFileToMinio(new FileMultipartFile(file, str2, null), fileSyncPath);
            } else {
                log.warn("取消上传导出文件:uploadType是本地时不上传导出的文件");
                return null;
            }
            return m154a;
        } catch (Exception e2) {
            log.warn("上传导出文件失败:{}", e2.getMessage(), e2);
            return null;
        }
    }

    /**
     * 更新导出结果状态
     * @param str 批次号
     * @param z 导出是否成功
     * @param str2 错误消息
     */
    private void updateExportResult(String str, boolean z, String str2) {
        try {
            JimuReportExportLog jimuReportExportLog = new JimuReportExportLog();
            jimuReportExportLog.setBatchNo(str);
            jimuReportExportLog.setStatus(z ? DesformConstant.SUCCESS : "failed");
            if (!z) {
                jimuReportExportLog.setErrMsg(str2);
            }
            jimuReportExportLog.setUpdateTime(new Date());
            this.jimuReportExportLogDao.updateStatus(jimuReportExportLog);
        } catch (Throwable th) {
            log.error(th.getMessage(), th);
        }
    }

    /**
     * 新增一条导出日志记录并返回导出日志ID
     */
    private String createExportLogEntry(boolean z, String str, String str2, String str3, StringBuilder sb, String str4, String str5) {
        JimuReportExportLog jimuReportExportLog = new JimuReportExportLog();
        jimuReportExportLog.setId(SnowflakeIdWorker.generateId().toString());
        jimuReportExportLog.setBatchNo(str);
        jimuReportExportLog.setExportType(str2);
        jimuReportExportLog.setExportFrom(str4);
        jimuReportExportLog.setFromId(str5);
        jimuReportExportLog.setExportChannel(z ? "script" : "plugin");
        jimuReportExportLog.setDownloadPath(str3 + File.separator + str + File.separator);
        jimuReportExportLog.setCreateTime(new Date());
        jimuReportExportLog.setReportId(sb.toString());
        jimuReportExportLog.setStatus("doing");
        try {
            this.jimuReportExportLogDao.insert(jimuReportExportLog);
            return jimuReportExportLog.getId();
        } catch (Throwable th) {
            log.error(th.getMessage(), th);
            throw th;
        }
    }

    private RestTemplate getPluginClient() {
        String pluginDomain = this.automateConfigBean.getExport().getPluginDomain();
        if (!PLUGIN_CLIENT_MAP.containsKey(pluginDomain)) {
            HttpComponentsClientHttpRequestFactory httpComponentsClientHttpRequestFactory = new HttpComponentsClientHttpRequestFactory();
            httpComponentsClientHttpRequestFactory.setConnectTimeout(60000);
            httpComponentsClientHttpRequestFactory.setReadTimeout(600000);
            RestTemplate restTemplate = new RestTemplate(httpComponentsClientHttpRequestFactory);
            restTemplate.getMessageConverters().add(new FormHttpMessageConverter());
            restTemplate.getMessageConverters().set(1, new StringHttpMessageConverter(StandardCharsets.UTF_8));
            PLUGIN_CLIENT_MAP.put(pluginDomain, restTemplate);
        }
        return PLUGIN_CLIENT_MAP.get(pluginDomain);
    }

    /**
     * 为报表ID追加 token 参数
     * @param str 原报表ID
     * @param jimuReportAutoExportVO 导出配置实体
     * @return 追加 token 后的报表ID
     */
    private String appendTokenToReportId(String str, JimuReportAutoExportVO jimuReportAutoExportVO) {
        if (StringUtils.isEmpty(str)) {
            return JmConst.STRING_EMPTY;
        }
        String token = jimuReportAutoExportVO.getToken();
        if (OkConvertUtils.isNotEmpty(token)) {
            String str2 = "token=" + token;
            if (str.contains(JmConst.API_QUESTION_MARK)) {
                str = str + JmConst.ALSO + str2;
            } else {
                str = str + JmConst.API_QUESTION_MARK + str2;
            }
        }
        return str;
    }

    /**
     * 将 Map 参数转换为请求字符串
     * @param map 参数 Map
     * @return 拼接后的字符串
     */
    private String buildQueryString(Map<String, String> map) {
        StringBuilder sb = new StringBuilder();
        map.forEach((str, str2) -> {
            if (OkConvertUtils.isNotEmpty(str2)) {
                sb.append(str).append("=").append(str2).append(JmConst.COMMA);
            }
        });
        if (OkConvertUtils.isNotEmpty(sb.toString())) {
            return sb.substring(0, sb.length() - 1);
        }
        return JmConst.STRING_EMPTY;
    }

    /**
     * 获取导出文件的存储路径
     * @return 导出文件路径
     */
    public String getAtoExportDownloadPath() {
        String downloadPath = this.automateConfigBean.getExport().getDownloadPath();
        if (OkConvertUtils.isEmpty(downloadPath)) {
            downloadPath = System.getProperty("user.dir") + BASE_EXPORT_DIRECTORY;
        } else if (!downloadPath.endsWith(File.separator) && !downloadPath.endsWith(ExpConstant.BACKSLASH)) {
            downloadPath = downloadPath + File.separator;
        }
        FileUtils.createDirectories(new File(downloadPath));
        return downloadPath;
    }

    /**
     * 获取报表查看URL
     * @param jimuReportAutoExportVO 导出配置实体
     * @return 报表查看URL
     */
    private String getReportViewUrl(JimuReportAutoExportVO jimuReportAutoExportVO) {
        String str;
        if (OkConvertUtils.isNotEmpty(this.automateConfigBean.getExport().getJimuViewPath())) {
            return this.automateConfigBean.getExport().getJimuViewPath();
        }
        String domain = jimuReportAutoExportVO.getDomain();
        if (null == domain || domain.isEmpty()) {
            str = "http://127.0.0.1:" + JimuSpringContextUtils.getApplicationContext().getEnvironment().getProperty("server.port") + "/";
        } else {
            str = domain + (!domain.endsWith("/") ? "/" : JmConst.STRING_EMPTY);
        }
        return str + "jmreport/view/";
    }

    /**
     * 导出完成时，发送成功通知
     * @param jimuReportAutoExportVO 导出配置实体
     */
    /* renamed from: c */
    private void notifyExportSuccess(JimuReportAutoExportVO jimuReportAutoExportVO) {
        String batchNo = jimuReportAutoExportVO.getBatchNo();
        ExpressUtil.getDatetimeFormat();
        String m98b = DateUtils.formatDateWithPattern(DateUtils.parseDate(batchNo.substring(0, batchNo.length() - 6), DateUtils.getDateFormatter("yyyyMMddHHmmss")), DateUtils.YYYY_MM_DD_HH_MM);
        String str = "自动导出报表成功";
        String str2 = JmConst.STRING_EMPTY;
        if (OkConvertUtils.isNotEmpty(jimuReportAutoExportVO.getExportFrom()) && "job".equalsIgnoreCase(jimuReportAutoExportVO.getExportFrom())) {
            str2 = jimuReportAutoExportVO.getFromName();
            str = "[" + jimuReportAutoExportVO.getFromName() + "]定时导出报表成功";
        }
        StringBuilder sb = new StringBuilder(String.format("您于%s提交的自动报表导出任务%s已成功完成。<br>", m98b, str2));
        String str3 = JmConst.STRING_EMPTY;
        String domain = jimuReportAutoExportVO.getDomain();
        if (OkConvertUtils.isNotEmpty(domain)) {
            if (!domain.endsWith("/")) {
                domain = domain + "/";
            }
            str3 = domain + "jmreport/auto/export/download/" + batchNo + "/" + generateDownloadToken(jimuReportAutoExportVO.getExportLogId(), batchNo);
        }
        if (OkConvertUtils.isNotEmpty(str3)) {
            sb.append(String.format("请点击以下链接下载报表文件：<br><a href='%s'>%s</a>", str3, str3));
        }
        if (OkConvertUtils.isNotEmpty(jimuReportAutoExportVO.getFileSyncedPath())) {
            sb.append(String.format("导出的报表已经上传至您配置的文件服务器,文件地址：<a href='%s'>%s</a><br>", jimuReportAutoExportVO.getFileSyncedPath(), jimuReportAutoExportVO.getFileSyncedPath()));
        }
        this.mailHandler.sendMail(jimuReportAutoExportVO.getReceiverEmail(), str + m98b, sb.toString());
    }

    /**
     * 生成下载令牌
     * @param str 导出日志ID
     * @param str2 批次号
     * @return 下载令牌
     */
    /* renamed from: a */
    public static String generateDownloadToken(String str, String str2) {
        if (OkConvertUtils.isEmpty(str) || OkConvertUtils.isEmpty(str2)) {
            throw new JimuReportException("下载令牌生成失败");
        }
        try {
            return Base64.getUrlEncoder().encodeToString(EncryptionUtil.md5HashString(str + str2.substring(str2.length() - 6)));
        } catch (Exception e) {
            throw new JimuReportException(e);
        }
    }

    /**
     * 导出失败时，发送失败通知
     * @param jimuReportAutoExportVO 导出配置实体
     * @param str 错误消息
     */
    private void notifyExportFailure(JimuReportAutoExportVO jimuReportAutoExportVO, String str) {
        String batchNo = jimuReportAutoExportVO.getBatchNo();
        ExpressUtil.getDatetimeFormat();
        String m98b = DateUtils.formatDateWithPattern(DateUtils.parseDate(batchNo.substring(0, batchNo.length() - 6), DateUtils.getDateFormatter("yyyyMMddHHmmss")), DateUtils.YYYY_MM_DD_HH_MM);
        String str2 = "自动导出报表失败";
        String str3 = JmConst.STRING_EMPTY;
        if (OkConvertUtils.isNotEmpty(jimuReportAutoExportVO.getExportFrom()) && "job".equalsIgnoreCase(jimuReportAutoExportVO.getExportFrom())) {
            str3 = jimuReportAutoExportVO.getFromName();
            str2 = "[" + jimuReportAutoExportVO.getFromName() + "]定时导出报表失败";
        }
        if (OkConvertUtils.isNotEmpty(str)) {
            str = "因" + str + "原因";
        }
        this.mailHandler.sendMail(jimuReportAutoExportVO.getReceiverEmail(), str2 + m98b, String.format("很抱歉，您于%s提交的报表导出任务%s执行失败，失败原因%s。", m98b, str3, str));
    }

    /**
     * 定时任务：每小时检查并清理过期的导出目录
     */
    @Scheduled(cron = "* * 0/1 * * ?")
    /* renamed from: a */
    public void cleanupExpiredExports() {
        int expired = this.automateConfigBean.getExport().getExpired();
        if (expired <= 0) {
            return;
        }
        File file = new File(getAtoExportDownloadPath());
        if (!file.exists() || file.isFile()) {
            return;
        }
        Date date = new Date();
        File[] listFiles = file.listFiles((file2, str) -> {
            return str.length() > 6 && isExpired(str.substring(0, str.length() - 5), date, expired);
        });
        if (null == listFiles || listFiles.length <= 0) {
            return;
        }
        ArrayList arrayList = new ArrayList();
        for (File file3 : listFiles) {
            if (file3.exists() && file3.isDirectory()) {
                arrayList.add(file3.getAbsolutePath());
            }
        }
        Iterator it = arrayList.iterator();
        while (it.hasNext()) {
            FileUtils.isBlankOrDeleteFile((String) it.next());
        }
    }

    /**
     * 判断是否已过期
     * @param str 路径名
     * @param date 当前时间
     * @param i 过期天数
     * @return 是否已过期
     */
    /* renamed from: a */
    private static boolean isExpired(String str, Date date, int i) {
        try {
            return DateUtils.getDateDifference(DateUtils.DiffType.DAY, date, new Date(Long.parseLong(str))) > ((long) i);
        } catch (NumberFormatException e) {
            return false;
        }
    }

    /* compiled from: AutoAsyncTasks.java */
    /* renamed from: org.jeecg.modules.jmreport.automate.a.a$a */
    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/a/a$a.class */
    private static class FileMultipartFile implements MultipartFile {

        /* renamed from: a */
        private final File sourceFile;

        /* renamed from: b */
        private final String formFieldName;

        /* renamed from: c */
        private final String mimeType;

        public FileMultipartFile(File file, String str, String str2) {
            this.sourceFile = file;
            this.formFieldName = str;
            this.mimeType = str2;
        }

        public String getName() {
            return this.formFieldName;
        }

        public String getOriginalFilename() {
            return this.sourceFile.getName();
        }

        public String getContentType() {
            return this.mimeType;
        }

        public boolean isEmpty() {
            return this.sourceFile.length() == 0;
        }

        public long getSize() {
            return this.sourceFile.length();
        }

        public byte[] getBytes() throws IOException {
            FileInputStream fileInputStream = new FileInputStream(this.sourceFile);
            Throwable th = null;
            try {
                byte[] m23a = readStreamAsBytes(fileInputStream);
                if (fileInputStream != null) {
                    if (0 != 0) {
                        try {
                            fileInputStream.close();
                        } catch (Throwable th2) {
                            th.addSuppressed(th2);
                        }
                    } else {
                        fileInputStream.close();
                    }
                }
                return m23a;
            } catch (Throwable th3) {
                if (fileInputStream != null) {
                    if (0 != 0) {
                        try {
                            fileInputStream.close();
                        } catch (Throwable th4) {
                            th.addSuppressed(th4);
                        }
                    } else {
                        fileInputStream.close();
                    }
                }
                throw th3;
            }
        }

        /**
         * 获取文件的输入流
         */
        public InputStream getInputStream() throws IOException {
            return Files.newInputStream(this.sourceFile.toPath(), new OpenOption[0]);
        }

        /**
         * 将文件内容传输到指定目标文件
         */
        public void transferTo(File dest) throws IOException {
            InputStream inputStream = getInputStream();
            Throwable th = null;
            try {
                OutputStream newOutputStream = Files.newOutputStream(dest.toPath(), new OpenOption[0]);
                Throwable th2 = null;
                try {
                    try {
                        byte[] bArr = new byte[1024];
                        while (true) {
                            int read = inputStream.read(bArr);
                            if (read == -1) {
                                break;
                            } else {
                                newOutputStream.write(bArr, 0, read);
                            }
                        }
                        if (newOutputStream != null) {
                            if (0 != 0) {
                                try {
                                    newOutputStream.close();
                                } catch (Throwable th3) {
                                    th2.addSuppressed(th3);
                                }
                            } else {
                                newOutputStream.close();
                            }
                        }
                        if (inputStream != null) {
                            if (0 != 0) {
                                try {
                                    inputStream.close();
                                    return;
                                } catch (Throwable th4) {
                                    th.addSuppressed(th4);
                                    return;
                                }
                            }
                            inputStream.close();
                        }
                    } catch (Throwable th5) {
                        if (newOutputStream != null) {
                            if (th2 != null) {
                                try {
                                    newOutputStream.close();
                                } catch (Throwable th6) {
                                    th2.addSuppressed(th6);
                                }
                            } else {
                                newOutputStream.close();
                            }
                        }
                        throw th5;
                    }
                } catch (Throwable th7) {
                    th2 = th7;
                    throw th7;
                }
            } catch (Throwable th8) {
                if (inputStream != null) {
                    if (0 != 0) {
                        try {
                            inputStream.close();
                        } catch (Throwable th9) {
                            th.addSuppressed(th9);
                        }
                    } else {
                        inputStream.close();
                    }
                }
                throw th8;
            }
        }

        /**
         * 从输入流读取字节数组
         */
        /* renamed from: a */
        private byte[] readStreamAsBytes(InputStream inputStream) throws IOException {
            ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
            byte[] bArr = new byte[1024];
            while (true) {
                int read = inputStream.read(bArr, 0, bArr.length);
                if (read != -1) {
                    byteArrayOutputStream.write(bArr, 0, read);
                } else {
                    return byteArrayOutputStream.toByteArray();
                }
            }
        }
    }
}
