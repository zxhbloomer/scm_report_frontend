package org.jeecg.modules.drag.p004b;

import java.text.MessageFormat;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.SynchronousQueue;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.entity.OnlDragPage;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.service.IOnlDragDataSourceService;
import org.jeecg.modules.drag.service.IOnlDragPageService;
import org.jeecg.modules.drag.util.CommonUtil;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.jeecg.modules.drag.util.TokenUtils;
import org.jeecg.modules.jmreport.common.annotation.JimuNoLoginRequired;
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

/* compiled from: OnlDragPageController.java */
@RequestMapping({"/drag/page"})
@RestController("onlDragPageController")
/* renamed from: org.jeecg.modules.drag.b.k */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/k.class */
public class OnlDragPageController {

    /* renamed from: c */
    private final IOnlDragPageService iOnlDragPageService;

    @Autowired
    @Lazy
    private JmReportTokenClient onlDragTokenClient;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired
    private IOnlDragDataSourceService onlDragDataSourceService;

    /* renamed from: d */
    private Map<String, Integer> f232d;

    /* renamed from: b */
    private static final Logger f229b = LoggerFactory.getLogger(OnlDragPageController.class);

    /* renamed from: a */
    public static ExecutorService f231a = new ThreadPoolExecutor(0, Integer.MAX_VALUE, 60, TimeUnit.SECONDS, new SynchronousQueue());

    public OnlDragPageController(IOnlDragPageService iOnlDragPageService, JmReportTokenClient jmReportTokenClient, JmReportBaseConfig jmReportBaseConfig, IOnlDragDataSourceService iOnlDragDataSourceService, Map<String, Integer> map) {
        this.f232d = new HashMap();
        this.iOnlDragPageService = iOnlDragPageService;
        this.onlDragTokenClient = jmReportTokenClient;
        this.jmBaseConfig = jmReportBaseConfig;
        this.onlDragDataSourceService = iOnlDragDataSourceService;
        this.f232d = map;
    }

    @RequestMapping(value = {"/list"}, method = {RequestMethod.GET})
    /* renamed from: a */
    public Result<DragPage<OnlDragPage>> m113a(OnlDragPage onlDragPage, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        Result<DragPage<OnlDragPage>> result = new Result<>();
        String username = this.onlDragTokenClient.getUsername(httpServletRequest);
        String izTemplate = onlDragPage.getIzTemplate();
        String m531c = TokenUtils.getUserRoleFromRequest(httpServletRequest);
        if (CommonConstant.CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            if (!"1".equals(izTemplate)) {
                onlDragPage.setCreateBy(username);
            }
        } else if (CommonConstant.TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            int m443b = OkConvertUtils.parseIntOrZero(TokenUtils.getUserIdFromRequest(httpServletRequest));
            if (!"1".equals(izTemplate)) {
                onlDragPage.setTenantId(Integer.valueOf(m443b));
            }
        }
        if (OkConvertUtils.isNotEmptyObject((Object) onlDragPage.getName())) {
            onlDragPage.setName(CommonUtil.m237b(onlDragPage.getName()));
        }
        if (OkConvertUtils.isNotEmptyObject((Object) m531c)) {
            onlDragPage.setLowAppId(m531c);
        }
        onlDragPage.setDelFlag(Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(onlDragPage.getDelFlag(), CommonConstant.f13h.intValue())));
        result.setResult(this.iOnlDragPageService.pageList(onlDragPage, num, num2));
        return result;
    }

    @RequestMapping(value = {"/queryTemplateList"}, method = {RequestMethod.GET})
    @JimuNoLoginRequired
    /* renamed from: b */
    public Result<DragPage<OnlDragPage>> m114b(OnlDragPage onlDragPage, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        Result<DragPage<OnlDragPage>> result = new Result<>();
        if (OkConvertUtils.isNotEmptyObject((Object) onlDragPage.getName())) {
            onlDragPage.setName(CommonUtil.m237b(onlDragPage.getName()));
        }
        onlDragPage.setIzTemplate("1");
        onlDragPage.setDelFlag(CommonConstant.f13h);
        result.setResult(this.iOnlDragPageService.pageList(onlDragPage, num, num2));
        return result;
    }

    @PostMapping({"/add"})
    /* renamed from: a */
    public Result<OnlDragPage> m115a(@RequestBody OnlDragPage onlDragPage, HttpServletRequest httpServletRequest) {
        Result<OnlDragPage> result = new Result<>();
        try {
            result = m126a(httpServletRequest, result, onlDragPage);
        } catch (Exception e) {
            result.error500("操作失败");
        }
        if (!result.isSuccess()) {
            return result;
        }
        String m531c = TokenUtils.getUserRoleFromRequest(httpServletRequest);
        String m530b = TokenUtils.getUserIdFromRequest(httpServletRequest);
        if (OkConvertUtils.isNotEmptyObject((Object) m531c)) {
            onlDragPage.setLowAppId(m531c);
        }
        if (OkConvertUtils.isNotEmptyObject((Object) m530b)) {
            onlDragPage.setTenantId(CommonUtil.m253a(m530b, (Integer) 0));
        }
        onlDragPage.setDelFlag(CommonConstant.f13h);
        onlDragPage.setUpdateCount(1);
        this.iOnlDragPageService.addOnlPage(onlDragPage);
        result.setResult(onlDragPage);
        result.success("添加成功！");
        return result;
    }

    @PostMapping({"/edit"})
    /* renamed from: b */
    public Result<OnlDragPage> m116b(@RequestBody OnlDragPage onlDragPage, HttpServletRequest httpServletRequest) {
        Result<OnlDragPage> result = new Result<>();
        OnlDragPage byId = this.iOnlDragPageService.getById(onlDragPage.getId());
        Result<OnlDragPage> m126a = m126a(httpServletRequest, result, byId);
        if (!m126a.isSuccess()) {
            return m126a;
        }
        if (byId == null) {
            m126a.error500("未找到对应实体");
        } else {
            onlDragPage.setLowAppId(byId.getLowAppId());
            this.iOnlDragPageService.editOnlPageById(onlDragPage);
            if (onlDragPage.getUpdateCount() != null) {
                onlDragPage.setUpdateCount(Integer.valueOf(onlDragPage.getUpdateCount().intValue() + 1));
            }
            m126a.setResult(onlDragPage);
            m126a.success("修改成功!");
        }
        return m126a;
    }

    @PostMapping({"/saveCompToPage"})
    /* renamed from: c */
    public Result<OnlDragPage> m117c(@RequestBody OnlDragPage onlDragPage, HttpServletRequest httpServletRequest) {
        Result<OnlDragPage> result = new Result<>();
        OnlDragPage byId = this.iOnlDragPageService.getById(onlDragPage.getId());
        Result<OnlDragPage> m126a = m126a(httpServletRequest, result, onlDragPage);
        if (!m126a.isSuccess()) {
            return m126a;
        }
        if (byId == null) {
            m126a.error500("未找到对应实体");
        } else {
            onlDragPage.setLowAppId(byId.getLowAppId());
            this.iOnlDragPageService.saveCompToPage(onlDragPage);
            m126a.setResult(onlDragPage);
            m126a.success("操作成功!");
        }
        return m126a;
    }

    @RequestMapping(value = {"/delete"}, method = {RequestMethod.DELETE})
    /* renamed from: a */
    public Result<?> m118a(@RequestParam(name = "id", required = true) String str) {
        this.iOnlDragPageService.removeOne(str);
        return Result.m161OK("删除成功");
    }

    @RequestMapping(value = {"/recoveryDelete"}, method = {RequestMethod.POST})
    /* renamed from: b */
    public Result<?> m119b(@RequestParam(name = "id", required = true) String str) {
        this.iOnlDragPageService.recoveryDelete(str);
        return Result.m161OK("还原成功");
    }

    @RequestMapping(value = {"/physicalDelete"}, method = {RequestMethod.DELETE})
    /* renamed from: c */
    public Result<?> m120c(@RequestParam(name = "id", required = true) String str) {
        this.iOnlDragPageService.deleteOne(str);
        return Result.m161OK("彻底删除成功");
    }

    @RequestMapping(value = {"/clearRecovery"}, method = {RequestMethod.POST})
    /* renamed from: a */
    public Result<?> m121a(HttpServletRequest httpServletRequest) {
        String username = this.onlDragTokenClient.getUsername(httpServletRequest);
        String parameter = httpServletRequest.getParameter("pageType");
        OnlDragPage onlDragPage = new OnlDragPage();
        if (CommonConstant.CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragPage.setCreateBy(username);
        } else if (CommonConstant.TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragPage.setTenantId(Integer.valueOf(OkConvertUtils.parseIntOrZero(TokenUtils.getUserIdFromRequest(httpServletRequest))));
        }
        onlDragPage.setDelFlag(CommonConstant.f12g);
        if (OkConvertUtils.isNotEmptyObject((Object) parameter)) {
            onlDragPage.setStyle(parameter);
        }
        this.iOnlDragPageService.clearRecovery(onlDragPage);
        return Result.m161OK("清空回收站成功");
    }

    @RequestMapping(value = {"/queryById"}, method = {RequestMethod.GET})
    @JimuNoLoginRequired
    /* renamed from: d */
    public Result<OnlDragPage> m122d(@RequestParam(name = "id", required = true) String str) {
        Result<OnlDragPage> result = new Result<>();
        OnlDragPage oneOnlPage = this.iOnlDragPageService.getOneOnlPage(str);
        if (oneOnlPage != null) {
        }
        result.setResult(oneOnlPage);
        result.setSuccess(true);
        return result;
    }

    @RequestMapping(value = {"/queryPageById"}, method = {RequestMethod.GET})
    /* renamed from: a */
    public Result<OnlDragPage> m123a(@RequestParam(name = "id", required = true) String str, HttpServletRequest httpServletRequest) {
        Result<OnlDragPage> result = new Result<>();
        OnlDragPage pageById = this.iOnlDragPageService.getPageById(str);
        if (pageById == null) {
            result.error500("未找到对应实体");
        } else {
            result.setResult(pageById);
            result.setSuccess(true);
        }
        return result;
    }

    @RequestMapping(value = {"/copyPage"}, method = {RequestMethod.GET})
    /* renamed from: b */
    public Result<OnlDragPage> m124b(@RequestParam(name = "id", required = true) String str, HttpServletRequest httpServletRequest) {
        Result<OnlDragPage> result = new Result<>();
        OnlDragPage byId = this.iOnlDragPageService.getById(str);
        if (byId == null) {
            result.error500("未找到对应实体");
        } else {
            int m443b = OkConvertUtils.parseIntOrZero(TokenUtils.getUserIdFromRequest(httpServletRequest));
            String m531c = TokenUtils.getUserRoleFromRequest(httpServletRequest);
            String username = this.onlDragTokenClient.getUsername(httpServletRequest);
            byId.setTenantId(Integer.valueOf(m443b));
            byId.setLowAppId(m531c);
            byId.setCreateBy(username);
            result.setResult(this.iOnlDragPageService.copyPage(byId));
            result.setSuccess(true);
        }
        return result;
    }

    @RequestMapping(value = {"/getShareInfo"}, method = {RequestMethod.GET})
    /* renamed from: a */
    public Result<Map> m125a(@RequestParam(name = "id", required = true) String str, @RequestParam(name = "type", required = true) String str2) {
        Result<Map> result = new Result<>();
        result.setResult(this.iOnlDragPageService.getShareInfo(str, str2));
        result.setSuccess(true);
        return result;
    }

    @RequestMapping(value = {"/getCount"}, method = {RequestMethod.GET})
    public Result<Map> getCount() {
        Result<Map> result = new Result<>();
        Map<String, Integer> count = this.iOnlDragPageService.getCount();
        count.put("tableNum", Integer.valueOf(this.onlDragDataSourceService.getTableNum()));
        result.setResult(count);
        result.setSuccess(true);
        return result;
    }

    /* renamed from: a */
    private Result<OnlDragPage> m126a(HttpServletRequest httpServletRequest, Result<OnlDragPage> result, OnlDragPage onlDragPage) {
        if (CommonUtil.m244b(httpServletRequest)) {
            if (this.onlDragDataSourceService.getTableNum() >= 1000) {
                result.setMessage(MessageFormat.format("保存失败，免费版最多支持{0}个数据库表!", 1000));
                result.setSuccess(false);
                return result;
            }
            Map<String, Integer> count = this.iOnlDragPageService.getCount();
            if (OnlDragConstant.f168ax.equals(onlDragPage.getStyle())) {
                if (count.get("bigScreenNum").intValue() >= 1000) {
                    result.setMessage(MessageFormat.format("保存失败，免费版最多创建{0}个大屏!", 1000));
                    result.setSuccess(false);
                    return result;
                }
            } else if (count.get("pageNum").intValue() >= 5000) {
                result.setMessage(MessageFormat.format("保存失败，免费版最多创建{0}个仪表盘!", Integer.valueOf(OnlDragConstant.f108p)));
                result.setSuccess(false);
                return result;
            }
        }
        return result;
    }

    @RequestMapping(value = {"/addVisitsNumber"}, method = {RequestMethod.GET})
    @JimuNoLoginRequired
    /* renamed from: e */
    public Result<?> m127e(@RequestParam(name = "id", required = true) String str) {
        int intValue = this.f232d.getOrDefault(str, 0).intValue() + 1;
        this.f232d.put(str, Integer.valueOf(intValue));
        if (intValue % 10 == 0) {
            f231a.execute(() -> {
                this.iOnlDragPageService.updateVisitsNum(str, Integer.valueOf(intValue));
            });
            this.f232d.remove(str);
        }
        return Result.m158ok("仪表盘访问次数+1次");
    }
}
