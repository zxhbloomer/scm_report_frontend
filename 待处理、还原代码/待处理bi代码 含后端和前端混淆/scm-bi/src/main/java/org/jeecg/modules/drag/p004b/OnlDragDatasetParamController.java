package org.jeecg.modules.drag.p004b;

import java.util.Arrays;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.entity.OnlDragDatasetParam;
import org.jeecg.modules.drag.p003a.SymbolConstant;
import org.jeecg.modules.drag.service.IOnlDragDatasetParamService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/* compiled from: OnlDragDatasetParamController.java */
@RequestMapping({"/drag/onlDragDatasetParam"})
@RestController("onlDragDatasetParamController")
/* renamed from: org.jeecg.modules.drag.b.h */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/h.class */
public class OnlDragDatasetParamController {

    /* renamed from: a */
    private static final Logger f224a = LoggerFactory.getLogger(OnlDragDatasetParamController.class);

    @Autowired
    private IOnlDragDatasetParamService onlDragDatasetParamService;

    @GetMapping({"/list"})
    /* renamed from: a */
    public Result<?> m98a(OnlDragDatasetParam onlDragDatasetParam, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        return Result.m162OK(this.onlDragDatasetParamService.pageList(onlDragDatasetParam, num, num2));
    }

    @PostMapping({"/add"})
    /* renamed from: a */
    public Result<?> m99a(@RequestBody OnlDragDatasetParam onlDragDatasetParam) {
        this.onlDragDatasetParamService.save(onlDragDatasetParam);
        return Result.m161OK("添加成功！");
    }

    @RequestMapping(value = {"/edit"}, method = {RequestMethod.PUT, RequestMethod.POST})
    /* renamed from: b */
    public Result<?> m100b(@RequestBody OnlDragDatasetParam onlDragDatasetParam) {
        this.onlDragDatasetParamService.updateById(onlDragDatasetParam);
        return Result.m161OK("编辑成功!");
    }

    @DeleteMapping({"/delete"})
    /* renamed from: a */
    public Result<?> m101a(@RequestParam(name = "id", required = true) String str) {
        this.onlDragDatasetParamService.removeById(str);
        return Result.m161OK("删除成功!");
    }

    @DeleteMapping({"/deleteBatch"})
    /* renamed from: b */
    public Result<?> m102b(@RequestParam(name = "ids", required = true) String str) {
        this.onlDragDatasetParamService.removeByIds(Arrays.asList(str.split(SymbolConstant.f192d)));
        return Result.m161OK("批量删除成功！");
    }

    @GetMapping({"/queryById"})
    /* renamed from: c */
    public Result<?> m103c(@RequestParam(name = "id", required = true) String str) {
        return Result.m162OK(this.onlDragDatasetParamService.getById(str));
    }
}
