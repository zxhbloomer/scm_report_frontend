package org.jeecg.modules.drag.p004b;

import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.entity.OnlDragShare;
import org.jeecg.modules.drag.service.IOnlDragShareService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

/* compiled from: OnlDragShareController.java */
//@Api(tags = {"onl_drag_share"})
@RequestMapping({"/drag/onlDragShare"})
@RestController("onlDragShareController")
/* renamed from: org.jeecg.modules.drag.b.l */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/l.class */
public class OnlDragShareController {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(OnlDragShareController.class);

    @Autowired
    private IOnlDragShareService onlDragShareService;

    @PostMapping({"/add"})
    /* renamed from: a */
    public Result<Object> m129a(@RequestBody OnlDragShare onlDragShare) {
        this.onlDragShareService.save(onlDragShare);
        return Result.m159ok(onlDragShare);
    }

    @RequestMapping(value = {"/edit"}, method = {RequestMethod.PUT, RequestMethod.POST})
    /* renamed from: b */
    public Result<Object> m130b(@RequestBody OnlDragShare onlDragShare) {
        this.onlDragShareService.updateByPageId(onlDragShare);
        return Result.m159ok(onlDragShare);
    }

    @DeleteMapping({"/delete"})
    /* renamed from: a */
    public Result<String> m131a(@RequestParam(name = "id", required = true) String str) {
        this.onlDragShareService.removeById(str);
        return Result.m161OK("删除成功!");
    }

    @GetMapping({"/getByPageId"})
    /* renamed from: b */
    public Result<OnlDragShare> m132b(@RequestParam(name = "id", required = true) String str) {
        return Result.m162OK(this.onlDragShareService.getByPageId(str));
    }
}
