package org.jeecg.modules.jmreport.desreport.p010a;

import org.jeecg.modules.jmreport.common.annotation.JimuNoLoginRequired;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportLink;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportLinkService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/* compiled from: JimuReportLinkController.java */
@RequestMapping({"/jmreport/link"})
@RestController("jimuReportLinkController")
/* renamed from: org.jeecg.modules.jmreport.desreport.a.f */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/a/f.class */
public class JimuReportLinkController {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportLinkController.class);

    @Autowired
    private IJimuReportLinkService reportLinkService;

    @PostMapping({"/saveAndEdit"})
    /* renamed from: a */
    public Result<String> saveAndEditLink(@RequestBody JimuReportLink jimuReportLink) {
        Result<String> result = new Result<>();
        String saveAndEdit = this.reportLinkService.saveAndEdit(jimuReportLink);
        result.setSuccess(true);
        result.setResult(saveAndEdit);
        return result;
    }

    @PostMapping({"/delete"})
    /* renamed from: b */
    public Result<?> deleteLink(@RequestBody JimuReportLink jimuReportLink) {
        this.reportLinkService.removeById(jimuReportLink.getId());
        return Result.OK("删除成功!");
    }

    @GetMapping({"/queryByIds"})
    @JimuNoLoginRequired
    /* renamed from: a */
    public Result<?> queryLinksByIds(@RequestParam(name = "ids", required = true) String str) {
        return Result.OK(this.reportLinkService.queryByIds(str));
    }

    @GetMapping({"/getLinkData"})
    /* renamed from: a */
    public Result<?> getLinkData(@RequestParam(name = "linkType") String str, @RequestParam(name = "reportId") String str2) {
        return Result.OK(this.reportLinkService.getLinkData(str, str2));
    }
}
