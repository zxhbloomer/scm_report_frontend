package org.jeecg.modules.drag.p004b;

import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.authz.annotation.RequiresPermissions;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.entity.JimuDragCategory;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.p014vo.OnlDragRecycleVo;
import org.jeecg.modules.drag.p014vo.TreeModel;
import org.jeecg.modules.drag.service.IJimuDragCategoryService;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.jeecg.modules.drag.util.TokenUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;
import java.util.Map;

/* compiled from: JimuDragCategoryController.java */
//@Api(tags = {"目录"})
@RequestMapping({"/drag/category"})
@RestController("jimuDragCategoryController")
/* renamed from: org.jeecg.modules.drag.b.d */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/d.class */
public class JimuDragCategoryController {

    /* renamed from: a */
    private static final Logger f219a = LoggerFactory.getLogger(JimuDragCategoryController.class);

    @Autowired
    private IJimuDragCategoryService categoryService;

    @Autowired
    @Lazy
    private JmReportTokenClient onlDragTokenClient;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @GetMapping({"/list"})
    /* renamed from: a */
    public Result<List<TreeModel>> m45a(JimuDragCategory jimuDragCategory, HttpServletRequest httpServletRequest) {
        Result<List<TreeModel>> result = new Result<>();
        jimuDragCategory.setDelFlag(CommonConstant.f13h);
        if (OkConvertUtils.isEmptyObject((Object) jimuDragCategory.getSourceType())) {
            jimuDragCategory.setSourceType(OnlDragConstant.DRAG);
        }
        List<TreeModel> queryList = this.categoryService.queryList(jimuDragCategory);
        result.setSuccess(true);
        result.setResult(queryList);
        return result;
    }

    @GetMapping({"/queryRecycleList"})
    /* renamed from: a */
    public Result<DragPage<OnlDragRecycleVo>> m46a(OnlDragRecycleVo onlDragRecycleVo, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        Result<DragPage<OnlDragRecycleVo>> result = new Result<>();
        String username = this.onlDragTokenClient.getUsername(httpServletRequest);
        if (CommonConstant.CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragRecycleVo.setCreateBy(username);
        } else if (CommonConstant.TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragRecycleVo.setTenantId(Integer.valueOf(OkConvertUtils.parseIntOrZero(TokenUtils.getUserIdFromRequest(httpServletRequest))));
        }
        onlDragRecycleVo.setDelFlag(CommonConstant.f12g);
        DragPage<OnlDragRecycleVo> queryRecycleList = this.categoryService.queryRecycleList(onlDragRecycleVo, num, num2);
        result.setSuccess(true);
        result.setResult(queryRecycleList);
        return result;
    }

    @GetMapping({"/queryRecycleCount"})
    /* renamed from: a */
    public Result<Map<String, Integer>> m47a(OnlDragRecycleVo onlDragRecycleVo, HttpServletRequest httpServletRequest) {
        Result<Map<String, Integer>> result = new Result<>();
        String username = this.onlDragTokenClient.getUsername(httpServletRequest);
        if (CommonConstant.CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragRecycleVo.setCreateBy(username);
        } else if (CommonConstant.TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragRecycleVo.setTenantId(Integer.valueOf(OkConvertUtils.parseIntOrZero(TokenUtils.getUserIdFromRequest(httpServletRequest))));
        }
        onlDragRecycleVo.setDelFlag(CommonConstant.f12g);
        Map<String, Integer> queryRecycleCount = this.categoryService.queryRecycleCount(onlDragRecycleVo);
        result.setSuccess(true);
        result.setResult(queryRecycleCount);
        return result;
    }

    @PostMapping({"/add"})
    /* renamed from: b */
    public Result<JimuDragCategory> m48b(@RequestBody JimuDragCategory jimuDragCategory, HttpServletRequest httpServletRequest) {
        Result<JimuDragCategory> result = new Result<>();
        this.categoryService.save(jimuDragCategory);
        result.setSuccess(true);
        result.success("添加子节点成功！");
        result.setResult(jimuDragCategory);
        return result;
    }

    @PostMapping({"/edit"})
    /* renamed from: a */
    public Result<JimuDragCategory> m49a(@RequestBody JimuDragCategory jimuDragCategory) {
        Result<JimuDragCategory> result = new Result<>();
        JimuDragCategory byId = this.categoryService.getById(jimuDragCategory.getId());
        if (byId == null) {
            result.error500("未找到对应数据，更新失败");
        } else {
            jimuDragCategory.setId(byId.getId());
            jimuDragCategory.setUpdateTime(new Date());
            this.categoryService.updateById(jimuDragCategory);
            result.success("修改成功!");
        }
        result.setResult(jimuDragCategory);
        return result;
    }

    @PostMapping({"/reductionById"})
    /* renamed from: a */
    public Result<JimuDragCategory> m50a(@RequestParam(name = "id", required = true) String str) {
        Result<JimuDragCategory> result = new Result<>();
        JimuDragCategory updateDelFlag = this.categoryService.updateDelFlag(CommonConstant.f13h, str);
        result.setSuccess(true);
        result.setMessage("还原成功！");
        result.setResult(updateDelFlag);
        return result;
    }

    @GetMapping({"/getById"})
    /* renamed from: b */
    public Result<JimuDragCategory> m51b(@RequestParam("id") String str) {
        return Result.m162OK(this.categoryService.getById(str));
    }

    @GetMapping({"/queryCountById"})
    /* renamed from: c */
    public Result<Map<String, Integer>> m52c(@RequestParam("id") String str) {
        return Result.m162OK(this.categoryService.queryCountById(str));
    }

    @DeleteMapping({"/deleteById"})
    /* renamed from: d */
    public Result<JimuDragCategory> m53d(@RequestParam(name = "id") String str) {
        Result<JimuDragCategory> result = new Result<>();
        JimuDragCategory updateDelFlag = this.categoryService.updateDelFlag(CommonConstant.f12g, str);
        result.setSuccess(true);
        result.setMessage("删除成功！");
        result.setResult(updateDelFlag);
        return result;
    }

    @RequestMapping(value = {"/physicalDelete"}, method = {RequestMethod.DELETE})
    /* renamed from: e */
    public Result<?> m54e(@RequestParam(name = "id", required = true) String str) {
        this.categoryService.physicalDelete(str);
        return Result.m161OK("彻底删除成功");
    }

    @RequestMapping(value = {"/clearRecovery"}, method = {RequestMethod.POST})
    @RequiresPermissions({"onl:drag:clear:recovery"})
    /* renamed from: c */
    public Result<?> m55c(@RequestBody JimuDragCategory jimuDragCategory, HttpServletRequest httpServletRequest) {
        String username = this.onlDragTokenClient.getUsername(httpServletRequest);
        if (CommonConstant.CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            jimuDragCategory.setCreateBy(username);
        } else if (CommonConstant.TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            jimuDragCategory.setTenantId(Integer.valueOf(OkConvertUtils.parseIntOrZero(TokenUtils.getUserIdFromRequest(httpServletRequest))));
        }
        jimuDragCategory.setDelFlag(CommonConstant.f12g);
        this.categoryService.clearRecovery(jimuDragCategory);
        return Result.m161OK("清空回收站成功");
    }
}
