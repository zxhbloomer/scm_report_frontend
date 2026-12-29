package org.jeecg.modules.drag.p004b;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.text.MessageFormat;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.authz.annotation.RequiresPermissions;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.config.dynamicdb.OnlDragDataSourceCachePool;
import org.jeecg.modules.drag.entity.OnlDragDataSource;
import org.jeecg.modules.drag.p003a.SymbolConstant;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.p014vo.DynamicDataSourceVo;
import org.jeecg.modules.drag.service.IOnlDragDataSourceService;
import org.jeecg.modules.drag.service.IOnlDragExternalService;
import org.jeecg.modules.drag.util.CommonUtil;
import org.jeecg.modules.drag.util.DragLocalCache;
import org.jeecg.modules.drag.util.DragRedisUtil;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.jeecg.modules.drag.util.p012a.DragSqlUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/* compiled from: OnlDragDataSourceController.java */
@RequestMapping({"/drag/onlDragDataSource"})
@RestController("onlDragDataSourceController")
/* renamed from: org.jeecg.modules.drag.b.f */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/f.class */
public class OnlDragDataSourceController {

    /* renamed from: a */
    private static final Logger f222a = LoggerFactory.getLogger(OnlDragDataSourceController.class);

    @Autowired
    private IOnlDragDataSourceService onlDragDataSourceService;

    @Autowired
    private DragLocalCache localCache;

    @Autowired
    private DragRedisUtil redisUtil;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired
    @Lazy
    private JmReportTokenClient dragTokenClient;

    @Autowired
    @Lazy
    private IOnlDragExternalService onlDragExternalService;

    @GetMapping({"/list"})
    /* renamed from: a */
    public Result<?> m65a(OnlDragDataSource onlDragDataSource, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        String username = this.dragTokenClient.getUsername(httpServletRequest);
        if (CommonConstant.CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragDataSource.setCreateBy(username);
        } else if (CommonConstant.TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragDataSource.setTenantId(OkConvertUtils.trimOrDefault(this.dragTokenClient.getTenantId()));
        }
        if (OkConvertUtils.isNotEmptyObject((Object) onlDragDataSource.getName())) {
            onlDragDataSource.setName(CommonUtil.m237b(onlDragDataSource.getName()));
        }
        return Result.m162OK(this.onlDragDataSourceService.pageList(onlDragDataSource, num, num2));
    }

    @PostMapping({"/add"})
    /* renamed from: a */
    public Result<?> m66a(@RequestBody OnlDragDataSource onlDragDataSource, HttpServletRequest httpServletRequest) {
        String username = this.dragTokenClient.getUsername(httpServletRequest);
        if (this.onlDragDataSourceService.count(onlDragDataSource).intValue() >= 100) {
//            return Result.error(MessageFormat.format(new String(Base64.getDecoder().decode("5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5Yib5bu6ezB95p2h5pWw5o2u5rqQ6L+e5o6l77yM6K+35Y2H57qn5ZWG5Lia54mI77yB")), 100));
//            return Result.error(MessageFormat.format("保存失败，免费版最多创建{0}条数据源连接，请升级商业版！", 100));
        }
        if (StringUtils.isNotBlank(username)) {
            onlDragDataSource.setCreateBy(username);
        }
        this.onlDragDataSourceService.save(onlDragDataSource);
        return Result.m163OK("添加成功！", onlDragDataSource.getId());
    }

    @RequestMapping(value = {"/edit"}, method = {RequestMethod.PUT, RequestMethod.POST})
    /* renamed from: b */
    public Result<?> m67b(@RequestBody OnlDragDataSource onlDragDataSource, HttpServletRequest httpServletRequest) {
        String username = this.dragTokenClient.getUsername(httpServletRequest);
        this.onlDragDataSourceService.updateById(onlDragDataSource);
        String id = onlDragDataSource.getId();
        try {
            this.redisUtil.deleteKeys(String.format(OnlDragConstant.DRAG_ERROR_DBCONN_S, id));
            OnlDragDataSourceCachePool.removeDataSource(id);
        } catch (Exception e) {
            f222a.warn("仪表盘-数据源-清理数据源缓存失败" + e.getMessage());
        }
        this.onlDragExternalService.addLog("修改数据库连接ID:" + id + " ,连接名字: " + onlDragDataSource.getName() + "，操作人： " + username, 2, 2);
        return Result.m163OK("编辑成功!", id);
    }

    @DeleteMapping({"/delete"})
    /* renamed from: a */
    public Result<?> m68a(@RequestParam(name = "id", required = true) String str) {
        this.onlDragDataSourceService.removeById(str);
        try {
            this.redisUtil.deleteKeys(String.format(OnlDragConstant.DRAG_ERROR_DBCONN_S, str));
        } catch (Exception e) {
            f222a.warn("仪表盘-数据源-清理数据源缓存失败" + e.getMessage());
        }
        OnlDragDataSourceCachePool.removeDataSource(str);
        return Result.m161OK("删除成功!");
    }

    @DeleteMapping({"/deleteBatch"})
    /* renamed from: b */
    public Result<?> m69b(@RequestParam(name = "ids", required = true) String str) {
        this.onlDragDataSourceService.removeByIds(Arrays.asList(str.split(SymbolConstant.f192d)));
        return Result.m161OK("批量删除成功！");
    }

    @GetMapping({"/queryById"})
    /* renamed from: c */
    public Result<?> m70c(@RequestParam(name = "id", required = true) String str) {
        return Result.m162OK(this.onlDragDataSourceService.getById(str));
    }

    @GetMapping({"/queryByReportId"})
    /* renamed from: d */
    public Result<?> m71d(@RequestParam(name = "reportId", required = true) String str) {
        return Result.m162OK(this.onlDragDataSourceService.getByReportId(str));
    }

    @GetMapping({"/getOptions"})
    /* renamed from: c */
    public Result<?> m72c(OnlDragDataSource onlDragDataSource, HttpServletRequest httpServletRequest) {
        String username = this.dragTokenClient.getUsername(httpServletRequest);
        if (CommonConstant.CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragDataSource.setCreateBy(username);
        }
        List<OnlDragDataSource> all = this.onlDragDataSourceService.getAll(onlDragDataSource);
        JSONArray jSONArray = new JSONArray(all.size());
        for (OnlDragDataSource onlDragDataSource2 : all) {
            JSONObject jSONObject = new JSONObject(3);
            jSONObject.put("value", onlDragDataSource2.getId());
            jSONObject.put("label", onlDragDataSource2.getName());
            jSONObject.put("text", onlDragDataSource2.getName());
            jSONArray.add(jSONObject);
        }
        return Result.m159ok(jSONArray);
    }

    @PostMapping({"/testConnection"})
    @RequiresPermissions({"drag:datasource:testConnection"})
    /* renamed from: a */
    public Result m73a(@RequestBody DynamicDataSourceVo dynamicDataSourceVo) {
        Connection connection = null;
        String dynamicDataSourceVo2 = dynamicDataSourceVo.toString();
        Object m380a = this.localCache.m380a(dynamicDataSourceVo2);
        if (OkConvertUtils.isNotEmptyObject(m380a)) {
            int intValue = OkConvertUtils.parseObjectToInteger(m380a).intValue();
            if (intValue >= 3) {
                return Result.error("数据源已连接错误3次以上,请检查配置信息！");
            }
            if (intValue == 0) {
                return Result.m163OK("数据库连接成功", true);
            }
        } else {
            this.localCache.m379a(dynamicDataSourceVo2, 0, 3600000L);
        }
        try {
            try {
                try {
                    Class.forName(dynamicDataSourceVo.getDbDriver());
                    DriverManager.setLoginTimeout(60);
                    Connection connection2 = DriverManager.getConnection(DragSqlUtils.m291g(dynamicDataSourceVo.getDbUrl()), dynamicDataSourceVo.getDbUsername(), dynamicDataSourceVo.getDbPassword());
                    if (connection2 != null) {
                        Result m163OK = Result.m163OK("数据库连接成功", true);
                        if (connection2 != null) {
                            try {
                                if (!connection2.isClosed()) {
                                    connection2.close();
                                }
                            } catch (SQLException e) {
                                f222a.error(e.toString(), e);
                            }
                        }
                        return m163OK;
                    }
                    this.localCache.m378a(dynamicDataSourceVo2, 1);
                    Result m163OK2 = Result.m163OK("数据库连接失败：错误未知", true);
                    if (connection2 != null) {
                        try {
                            if (!connection2.isClosed()) {
                                connection2.close();
                            }
                        } catch (SQLException e2) {
                            f222a.error(e2.toString(), e2);
                        }
                    }
                    return m163OK2;
                } catch (ClassNotFoundException e3) {
                    f222a.error(e3.toString(), e3);
                    this.localCache.m378a(dynamicDataSourceVo2, 1);
                    Result error = Result.error("数据库连接失败：驱动类不存在");
                    if (0 != 0) {
                        try {
                            if (!connection.isClosed()) {
                                connection.close();
                            }
                        } catch (SQLException e4) {
                            f222a.error(e4.toString(), e4);
                            return error;
                        }
                    }
                    return error;
                }
            } catch (Exception e5) {
                f222a.error(e5.toString(), e5);
                this.localCache.m378a(dynamicDataSourceVo2, 1);
                Result error2 = Result.error("数据库连接失败：" + e5.getMessage());
                if (0 != 0) {
                    try {
                        if (!connection.isClosed()) {
                            connection.close();
                        }
                    } catch (SQLException e6) {
                        f222a.error(e6.toString(), e6);
                        return error2;
                    }
                }
                return error2;
            }
        } catch (Throwable th) {
            if (0 != 0) {
                try {
                    if (!connection.isClosed()) {
                        connection.close();
                    }
                } catch (SQLException e7) {
                    f222a.error(e7.toString(), e7);
                    throw th;
                }
            }
            throw th;
        }
    }
}
