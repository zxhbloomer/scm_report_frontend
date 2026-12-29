package org.jeecg.modules.jmreport.form.p025a;

import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.api.vo.DeptOptionsVO;
import org.jeecg.modules.jmreport.api.vo.OptionsResult;
import org.jeecg.modules.jmreport.api.vo.RoleOptionsVO;
import org.jeecg.modules.jmreport.api.vo.UserOptionsVO;
import org.jeecg.modules.jmreport.common.annotation.JimuNoLoginRequired;
import org.jeecg.modules.jmreport.common.p009vo.JmDictModel;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.form.service.IJimuFormApiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/* compiled from: JimuFormApiController.java */
@RequestMapping({"/jmreport/form"})
@RestController("jimuFormApiController")
/* renamed from: org.jeecg.modules.jmreport.form.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/form/a/a.class */
public class JimuFormApiController {

    @Autowired
    private IJimuFormApiService jmFormService;

    @GetMapping({"/getDictList"})
    @JimuNoLoginRequired
    /* renamed from: a */
    public Result<List<JmDictModel>> m1413a(@RequestParam("dictCode") String str, @RequestParam(value = "searchText", required = false) String str2, @RequestParam(value = "pageNo", required = false) Integer num, @RequestParam(value = "pageSize", required = false) Integer num2, @RequestParam("queryAll") Boolean bool) {
        return Result.OK(this.jmFormService.getDictList(str, str2, num, num2, bool));
    }

    @GetMapping({"/getTableDictList"})
    /* renamed from: b */
    public Result<List<Map<String, Object>>> m1414b(@RequestParam("dictCode") String str, @RequestParam(value = "searchSql", required = false) String str2, @RequestParam(value = "pageNo", required = false) Integer num, @RequestParam(value = "pageSize", required = false) Integer num2, @RequestParam("queryAll") Boolean bool) throws Exception {
        return Result.OK(this.jmFormService.getTableDictList(str, str2, num, num2, bool));
    }

    @GetMapping({"/getUserList"})
    /* renamed from: a */
    public Result<OptionsResult<UserOptionsVO>> m1415a(@RequestParam(value = "username", required = false) String str, @RequestParam(value = "realname", required = false) String str2, @RequestParam(value = "pageNo", required = false) Integer num, @RequestParam(value = "pageSize", required = false) Integer num2, @RequestParam(value = "apiUrl", required = false) String str3, @RequestParam(value = "ids", required = false) String str4, @RequestParam("queryAll") Boolean bool) {
        return Result.OK(this.jmFormService.getUserList(str, str2, num, num2, str3, str4, bool));
    }

    @GetMapping({"/getRoleList"})
    /* renamed from: a */
    public Result<OptionsResult<RoleOptionsVO>> m1416a(@RequestParam(value = "roleName", required = false) String str, @RequestParam(value = "pageNo", required = false) Integer num, @RequestParam(value = "pageSize", required = false) Integer num2, @RequestParam(value = "apiUrl", required = false) String str2, @RequestParam(value = "ids", required = false) String str3, @RequestParam("queryAll") Boolean bool) {
        return Result.OK(this.jmFormService.getRoleList(str, num, num2, str2, str3, bool));
    }

    @GetMapping({"/getDepartmentList"})
    /* renamed from: a */
    public Result<OptionsResult<DeptOptionsVO>> m1417a(@RequestParam(value = "departName", required = false) String str, @RequestParam(value = "parentId", required = false) String str2, @RequestParam(value = "apiUrl", required = false) String str3, @RequestParam(value = "ids", required = false) String str4) {
        return Result.OK(this.jmFormService.getDepartmentList(str, str2, str3, str4));
    }

    @GetMapping({"/getPopupList"})
    /* renamed from: a */
    public Result<Map<String, Object>> m1418a(@RequestParam(value = "pageNo", required = false) Integer num, @RequestParam(value = "pageSize", required = false) Integer num2, @RequestParam("apiUrl") String str, @RequestParam(value = "ids", required = false) String str2, @RequestParam("queryAll") Boolean bool) {
        return Result.OK(this.jmFormService.getPopupList(num, num2, str, str2, bool));
    }
}
