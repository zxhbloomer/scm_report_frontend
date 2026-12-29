package org.jeecg.modules.jmreport.desreport.p010a;

import com.alibaba.fastjson2.JSONObject;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportShare;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.model.JmReportShareVo;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/* compiled from: JimuReportShareController.java */
@RequestMapping({"/jmreport/share"})
@RestController("jimuReportShareController")
/* renamed from: org.jeecg.modules.jmreport.desreport.a.h */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/a/h.class */
public class JimuReportShareController {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportShareController.class);

    @Autowired
    private IJimuReportShareService jurisdictionService;

    @GetMapping({"/queryJurisdiction"})
    /* renamed from: a */
    public Result<JimuReportShare> queryJurisdictionById(@RequestParam(name = "reportId") String str) {
        Result<JimuReportShare> result = new Result<>();
        JimuReportShare selectJurisdiction = this.jurisdictionService.selectJurisdiction(str);
        if (null != selectJurisdiction) {
            selectJurisdiction = this.jurisdictionService.compareToDate(selectJurisdiction);
        }
        result.setSuccess(true);
        result.setResult(selectJurisdiction);
        return result;
    }

    @PostMapping({"/addAndEdit"})
    /* renamed from: a */
    public Result<?> addOrEditJurisdiction(@RequestBody JimuReportShare jimuReportShare) {
        try {
            return Result.OK(this.jurisdictionService.addAndEdit(jimuReportShare));
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return Result.error("保存失败！");
        }
    }

    @GetMapping({"/verification"})
    /* renamed from: a */
    public Result<String> verifyPassword(@RequestParam(name = "reportId") String str, @RequestParam(name = "lock", required = false) String str2) {
        return Result.OK(this.jurisdictionService.passwordVerification(str, str2));
    }

    @GetMapping({"/getSharePageList"})
    /* renamed from: a */
    public Result<JmPage<JmReportShareVo>> getSharePageList(@RequestParam(name = "reportName", required = false) String str, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        Result<JmPage<JmReportShareVo>> result = new Result<>();
        JmPage<JmReportShareVo> sharePageList = this.jurisdictionService.getSharePageList(num, num2, str, httpServletRequest);
        result.setSuccess(true);
        result.setResult(sharePageList);
        return result;
    }

    @PostMapping({"/batchCancelShareByIds"})
    /* renamed from: a */
    public Result<String> batchCancelShareByIds(@RequestBody JSONObject jSONObject) {
        Result<String> result = new Result<>();
        if (jSONObject.containsKey("ids")) {
            this.jurisdictionService.batchCancelShareByIds(jSONObject.getString("ids"));
        }
        result.setSuccess(true);
        result.setMessage("批量取消成功!");
        return result;
    }
}
