package org.jeecg.modules.jmreport.automate.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.authz.annotation.Logical;
import org.jeecg.authz.annotation.RequiresRoles;
import org.jeecg.modules.jmreport.automate.model.JimuReportAutoExportVO;
import org.jeecg.modules.jmreport.automate.service.IJimuReportAutoService;
import org.jeecg.modules.jmreport.common.annotation.JimuNoLoginRequired;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportExportLogDao;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportExportJob;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.util.Objects;

/* compiled from: JimuReportAutoController.java */
@RequestMapping({"/jmreport/auto"})
@RestController("jimuReportAutoController")
/* renamed from: org.jeecg.modules.jmreport.automate.b.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/b/a.class */
public class JimuReportAutoController {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportAutoController.class);

    @Autowired
    IJimuReportAutoService jimuReportAutoService;

    @Autowired
    JimuReportExportLogDao jimuReportExportLogDao;


    /**
     * 提供导出报表的 HTTP 接口（通过脚本方式）。
     * 仅允许具有 admin 或 lowdeveloper 角色的用户访问。
     * @param jimuReportAutoExportVO 报表导出请求参数
     * @return 导出的结果信息
     */
    @RequestMapping(value = {"/export"}, method = {RequestMethod.POST})
    @RequiresRoles(value = {"admin", "lowdeveloper"}, logical = Logical.OR)
    /* renamed from: a */
    public Result<?> exportReportsViaScript(@RequestBody JimuReportAutoExportVO jimuReportAutoExportVO) {
        jimuReportAutoExportVO.setDomain(buildFullRequestUrl(getRequest()));
        jimuReportAutoExportVO.setExportFrom("api");
        return this.jimuReportAutoService.autoExport(jimuReportAutoExportVO, true);
    }

    /**
     * 提供导出报表的 HTTP 接口（通过插件方式）。
     * 仅允许具有 admin 或 lowdeveloper 角色的用户访问。
     * @param jimuReportAutoExportVO 报表导出请求参数
     * @return 导出的结果信息
     */
    @RequestMapping(value = {"/export/plugin"}, method = {RequestMethod.POST})
    @RequiresRoles(value = {"admin", "lowdeveloper"}, logical = Logical.OR)
    /* renamed from: b */
    public Result<?> exportReportsViaPlugin(@RequestBody JimuReportAutoExportVO jimuReportAutoExportVO) {
        jimuReportAutoExportVO.setDomain(buildFullRequestUrl(getRequest()));
        jimuReportAutoExportVO.setExportFrom("api");
        return this.jimuReportAutoService.autoExport(jimuReportAutoExportVO, false);
    }

    /**
     * 查询导出日志列表，支持分页。
     * @param num 当前页码
     * @param num2 每页大小
     * @param str 批次号
     * @param str2 来源 ID
     * @return 导出日志分页信息
     */
    @GetMapping({"/export/logs/query"})
    /* renamed from: a */
    public Result<?> listExportLogs(@RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, @RequestParam(name = "batchNo", required = false) String str, @RequestParam(name = "fromId", required = false) String str2) {
        return this.jimuReportAutoService.queryExportLogs(num, num2, str, str2);
    }

    @DeleteMapping({"/export/logs"})
    /* renamed from: a */
    public Result<?> removeExportLog(HttpServletRequest httpServletRequest, @RequestParam(name = "id", required = true) String str) {
        return this.jimuReportAutoService.deleteExportLog(str);
    }

    @GetMapping({"/export/download/{batchNo}"})
    /* renamed from: a */
    public Result<?> downloadReport(@PathVariable("batchNo") String str) {
        return this.jimuReportAutoService.download(str, null);
    }

    @GetMapping({"/export/download/{batchNo}/{signature}"})
    @JimuNoLoginRequired
    /* renamed from: a */
    public Result<?> downloadReportSigned(@PathVariable("batchNo") String str, @PathVariable("signature") String str2) {
        return this.jimuReportAutoService.download(str, str2);
    }

    @RequiresRoles(value = {"admin", "lowdeveloper"}, logical = Logical.OR)
    @GetMapping({"/export/job/query"})
    /* renamed from: a */
    public Result<?> listExportJobs(@RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, @RequestParam(name = "name", required = false) String str) {
        return this.jimuReportAutoService.queryExportJob(num, num2, str);
    }

    @PostMapping({"/export/job/save"})
    @RequiresRoles(value = {"admin", "lowdeveloper"}, logical = Logical.OR)
    /* renamed from: a */
    public Result<?> saveExportJob(@RequestBody JimuReportExportJob jimuReportExportJob) {
        return this.jimuReportAutoService.saveExportJob(jimuReportExportJob);
    }

    @RequiresRoles(value = {"admin", "lowdeveloper"}, logical = Logical.OR)
    @GetMapping({"/export/job/get"})
    /* renamed from: b */
    public Result<?> getExportJobDetail(@RequestParam("id") String str) {
        return this.jimuReportAutoService.getExportJobDetail(str);
    }

    @DeleteMapping({"/export/job/delete"})
    @RequiresRoles(value = {"admin", "lowdeveloper"}, logical = Logical.OR)
    /* renamed from: c */
    public Result<?> deleteExportJob(@RequestParam(name = "id") String str) {
        Result<?> deleteExportJob = this.jimuReportAutoService.deleteExportJob(str);
        deleteExportJob.setSuccess(true);
        deleteExportJob.setMessage("删除成功！");
        return deleteExportJob;
    }

    @PostMapping({"/export/job/status/update"})
    @RequiresRoles(value = {"admin", "lowdeveloper"}, logical = Logical.OR)
    /* renamed from: b */
    public Result<?> updateExportJobStatus(@RequestBody JimuReportExportJob jimuReportExportJob) {
        return this.jimuReportAutoService.updateExportJobStatus(jimuReportExportJob);
    }

    @PostMapping({"/export/job/run/{jobId}"})
    @RequiresRoles(value = {"admin", "lowdeveloper"}, logical = Logical.OR)
    /* renamed from: d */
    public Result<?> runExportJobNow(@PathVariable("jobId") String str) {
        return this.jimuReportAutoService.runNow(str);
    }

    /* renamed from: a */
    private static String buildFullRequestUrl(HttpServletRequest httpServletRequest) {
        String scheme = httpServletRequest.getScheme();
        String serverName = httpServletRequest.getServerName();
        int serverPort = httpServletRequest.getServerPort();
        String contextPath = httpServletRequest.getContextPath();
        StringBuilder sb = new StringBuilder();
        sb.append(scheme).append("://").append(serverName);
        if (serverPort != 80 && serverPort != 443) {
            sb.append(":").append(serverPort);
        }
        sb.append(contextPath);
        return sb.toString();
    }

    private static HttpServletRequest getRequest() {
//        return RequestContextHolder.getRequestAttributes().getRequest();
        return ((ServletRequestAttributes) Objects.requireNonNull(RequestContextHolder.getRequestAttributes())).getRequest();
    }
}
