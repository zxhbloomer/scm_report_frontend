package org.jeecg.modules.drag.p004b;

import cn.hutool.core.lang.tree.Tree;
import java.util.Arrays;
import java.util.List;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.entity.OnlDragComp;
import org.jeecg.modules.drag.p003a.SymbolConstant;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p014vo.OnlDragCompTreeVo;
import org.jeecg.modules.drag.service.IOnlDragCompService;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/* compiled from: OnlDragCompController.java */
@RequestMapping({"/drag/comp"})
@RestController("onlDragCompController")
/* renamed from: org.jeecg.modules.drag.b.e */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/e.class */
public class OnlDragCompController {

    /* renamed from: a */
    private static final Logger f220a = LoggerFactory.getLogger(OnlDragCompController.class);

    /* renamed from: b */
    private final IOnlDragCompService f221b;

    @Autowired
    @Lazy
    private JmReportTokenClient onlDragTokenClient;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    public OnlDragCompController(IOnlDragCompService iOnlDragCompService, JmReportTokenClient jmReportTokenClient, JmReportBaseConfig jmReportBaseConfig) {
        this.f221b = iOnlDragCompService;
        this.onlDragTokenClient = jmReportTokenClient;
        this.jmBaseConfig = jmReportBaseConfig;
    }

    @RequestMapping(value = {"/page"}, method = {RequestMethod.GET})
    /* renamed from: a */
    public Result<DragPage<OnlDragComp>> m56a(OnlDragComp onlDragComp, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        Result<DragPage<OnlDragComp>> result = new Result<>();
        String username = this.onlDragTokenClient.getUsername(httpServletRequest);
        if (CommonConstant.CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragComp.setCreateBy(username);
        }
        result.setResult(this.f221b.pageList(onlDragComp, num, num2));
        return result;
    }

    @RequestMapping(value = {"/list"}, method = {RequestMethod.GET})
    /* renamed from: a */
    public Result<List<OnlDragComp>> m57a(OnlDragComp onlDragComp, HttpServletRequest httpServletRequest) {
        Result<List<OnlDragComp>> result = new Result<>();
        String username = this.onlDragTokenClient.getUsername(httpServletRequest);
        if (CommonConstant.CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragComp.setCreateBy(username);
        }
        result.setResult(this.f221b.getAll(onlDragComp));
        return result;
    }

    @RequestMapping(value = {"/treeList"}, method = {RequestMethod.GET})
    /* renamed from: a */
    public Result<List<Tree<String>>> m58a(@RequestParam("excludeComp") String str) {
//        return Result.m162OK(this.f221b.treeList(str));
        List<Tree<String>> treeList = this.f221b.treeList(str);
        return Result.m162OK(treeList);
    }

    @PostMapping({"/add"})
    /* renamed from: a */
    public Result<OnlDragComp> m59a(@RequestBody OnlDragComp onlDragComp) {
        Result<OnlDragComp> result = new Result<>();
        try {
            this.f221b.addOnlComp(onlDragComp);
            result.success("添加成功！");
        } catch (Exception e) {
            result.error500("操作失败");
        }
        return result;
    }

    @PostMapping({"/edit"})
    /* renamed from: b */
    public Result<OnlDragComp> m60b(@RequestBody OnlDragComp onlDragComp) {
        return this.f221b.updateOnlComp(onlDragComp);
    }

    @RequestMapping(value = {"/delete"}, method = {RequestMethod.DELETE})
    /* renamed from: b */
    public Result<?> m61b(@RequestParam(name = "id") String str) {
        return this.f221b.deleteOnlComp(str);
    }

    @RequestMapping(value = {"/deleteBatch"}, method = {RequestMethod.DELETE})
    /* renamed from: c */
    public Result<?> m62c(@RequestParam(name = "ids") String str) {
        this.f221b.deleteBatch(Arrays.asList(str.split(SymbolConstant.f192d)));
        return Result.m161OK("批量删除组件成功");
    }

    @RequestMapping(value = {"/queryCompTreeSync"}, method = {RequestMethod.GET})
    /* renamed from: a */
    public Result<List<OnlDragCompTreeVo>> m63a(@RequestParam(name = "pid", required = false) String str, @RequestParam(name = "ids", required = false) String str2) {
        Result<List<OnlDragCompTreeVo>> result = new Result<>();
        try {
            result.setResult(this.f221b.queryTreeListByPid(str, str2));
            result.setSuccess(true);
        } catch (Exception e) {
            f220a.error(e.getMessage(), e);
        }
        return result;
    }

    @RequestMapping(value = {"/searchByKeywords"}, method = {RequestMethod.GET})
    /* renamed from: d */
    public Result<List<OnlDragCompTreeVo>> m64d(@RequestParam(name = "keyWord", required = true) String str) {
        Result<List<OnlDragCompTreeVo>> result = new Result<>();
        List<OnlDragCompTreeVo> searchByKeyWord = this.f221b.searchByKeyWord(str);
        if (searchByKeyWord == null || searchByKeyWord.size() == 0) {
            result.setSuccess(false);
            result.setMessage("未查询匹配数据！");
            return result;
        }
        result.setResult(searchByKeyWord);
        return result;
    }
}
