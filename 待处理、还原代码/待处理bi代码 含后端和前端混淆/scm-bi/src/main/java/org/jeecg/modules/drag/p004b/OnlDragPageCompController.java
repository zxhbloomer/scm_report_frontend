package org.jeecg.modules.drag.p004b;

import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.entity.OnlDragComp;
import org.jeecg.modules.drag.entity.OnlDragPageComp;
import org.jeecg.modules.drag.service.IOnlDragPageCompService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/* compiled from: OnlDragPageCompController.java */
@RequestMapping({"/drag/page/comp"})
@RestController("onlDragPageCompController")
/* renamed from: org.jeecg.modules.drag.b.j */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/j.class */
public class OnlDragPageCompController {

    /* renamed from: a */
    private static final Logger f227a = LoggerFactory.getLogger(OnlDragPageCompController.class);

    /* renamed from: b */
    private final IOnlDragPageCompService f228b;

    public OnlDragPageCompController(IOnlDragPageCompService iOnlDragPageCompService) {
        this.f228b = iOnlDragPageCompService;
    }

    @PostMapping({"/add"})
    /* renamed from: a */
    public Result<OnlDragPageComp> m106a(@RequestBody OnlDragPageComp onlDragPageComp) {
        Result<OnlDragPageComp> result = new Result<>();
        try {
            this.f228b.addOnlPageComp(onlDragPageComp);
            result.setResult(onlDragPageComp);
            result.success("添加成功！");
        } catch (Exception e) {
            result.error500("操作失败");
        }
        return result;
    }

    @PostMapping({"/edit"})
    /* renamed from: b */
    public Result<OnlDragComp> m107b(@RequestBody OnlDragPageComp onlDragPageComp) {
        Result<OnlDragComp> result = new Result<>();
        if (this.f228b.getById(onlDragPageComp.getId()) == null) {
            result.error500("未找到对应实体");
        } else {
            this.f228b.updateById(onlDragPageComp);
            result.success("修改成功!");
        }
        return result;
    }

    @RequestMapping(value = {"/delete"}, method = {RequestMethod.DELETE})
    /* renamed from: a */
    public Result<?> m108a(@RequestParam(name = "id", required = true) String str) {
        OnlDragPageComp byId = this.f228b.getById(str);
        if (byId != null) {
            this.f228b.deleteOnlPageComp(byId);
        }
        return Result.m161OK("删除组件成功");
    }

    @RequestMapping(value = {"/deleteById"}, method = {RequestMethod.DELETE})
    /* renamed from: b */
    public Result<?> m109b(@RequestParam(name = "id", required = true) String str) {
        if (this.f228b.getById(str) != null) {
            this.f228b.deleteById(str);
        }
        return Result.m161OK("删除图表成功");
    }

    @GetMapping({"/queryById"})
    /* renamed from: c */
    public Result<?> m110c(@RequestParam(name = "id", required = true) String str) {
        return Result.m162OK(this.f228b.getById(str));
    }

    @GetMapping({"/copyById"})
    /* renamed from: d */
    public Result<?> m111d(@RequestParam(name = "id", required = true) String str) {
        return Result.m162OK(this.f228b.copyById(str));
    }

    @GetMapping({"/createDefChart"})
    /* renamed from: a */
    public Result<?> m112a(@RequestParam(name = "name", required = true) String str, @RequestParam(name = "code", required = true) String str2, HttpServletRequest httpServletRequest) {
        return Result.m162OK(this.f228b.createDefChart(str, str2));
    }
}
