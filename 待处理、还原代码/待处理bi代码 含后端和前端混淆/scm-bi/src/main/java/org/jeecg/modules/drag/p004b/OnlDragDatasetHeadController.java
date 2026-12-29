package org.jeecg.modules.drag.p004b;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.authz.annotation.RequiresPermissions;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.config.sign.SignatureValidation;
import org.jeecg.modules.drag.entity.OnlDragDatasetHead;
import org.jeecg.modules.drag.exception.OnlDragException;
import org.jeecg.modules.drag.p003a.SymbolConstant;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.p014vo.*;
import org.jeecg.modules.drag.service.IOnlDragDataSourceService;
import org.jeecg.modules.drag.service.IOnlDragDatasetHeadService;
import org.jeecg.modules.drag.service.IOnlDragDatasetItemService;
import org.jeecg.modules.drag.service.IOnlDragExternalService;
import org.jeecg.modules.drag.util.*;
import org.jeecg.modules.jmreport.common.annotation.JimuNoLoginRequired;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecgframework.poi.excel.entity.ExportParams;
import org.jeecgframework.poi.excel.view.JeecgEntityExcelView;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import java.text.MessageFormat;
import java.util.*;
import java.util.stream.Collectors;

/* compiled from: OnlDragDatasetHeadController.java */
@RequestMapping({"/drag/onlDragDatasetHead"})
@RestController("onlDragDatasetHeadController")
/* renamed from: org.jeecg.modules.drag.b.g */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/g.class */
public class OnlDragDatasetHeadController {

    /* renamed from: a */
    private static final Logger f223a = LoggerFactory.getLogger(OnlDragDatasetHeadController.class);

    @Autowired
    private final IOnlDragDatasetHeadService onlDragDatasetHeadService;

    @Autowired
    private final IOnlDragDatasetItemService onlDragDatasetItemService;

    @Autowired
    private IOnlDragDataSourceService onlDragDataSourceService;

    @Autowired
    @Lazy
    private IOnlDragExternalService onlDragExternalService;

    @Autowired
    @Lazy
    private JmReportTokenClient onlDragTokenClient;

    @Autowired
    @Lazy
    private DragRedisUtil redisUtil;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    public OnlDragDatasetHeadController(IOnlDragDatasetHeadService iOnlDragDatasetHeadService, IOnlDragDatasetItemService iOnlDragDatasetItemService, IOnlDragDataSourceService iOnlDragDataSourceService, IOnlDragExternalService iOnlDragExternalService, JmReportTokenClient jmReportTokenClient, DragRedisUtil dragRedisUtil, JmReportBaseConfig jmReportBaseConfig) {
        this.onlDragDatasetHeadService = iOnlDragDatasetHeadService;
        this.onlDragDatasetItemService = iOnlDragDatasetItemService;
        this.onlDragDataSourceService = iOnlDragDataSourceService;
        this.onlDragExternalService = iOnlDragExternalService;
        this.onlDragTokenClient = jmReportTokenClient;
        this.redisUtil = dragRedisUtil;
        this.jmBaseConfig = jmReportBaseConfig;
    }

    @RequestMapping(value = {"/list"}, method = {RequestMethod.GET})
    /* renamed from: a */
    public Result<?> m74a(OnlDragDatasetHead onlDragDatasetHead, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        Result<DragPage<OnlDragDatasetHead>> result = new Result<>();
        String username = this.onlDragTokenClient.getUsername(httpServletRequest);
        if (CommonConstant.CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragDatasetHead.setCreateBy(username);
        } else if (CommonConstant.TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragDatasetHead.setTenantId(Integer.valueOf(OkConvertUtils.parseIntOrZero(TokenUtils.getUserIdFromRequest(httpServletRequest))));
        }
        if (OkConvertUtils.isNotEmptyObject((Object) onlDragDatasetHead.getName())) {
            onlDragDatasetHead.setName(CommonUtil.m237b(onlDragDatasetHead.getName()));
        }
        result.setResult(this.onlDragDatasetHeadService.pageList(onlDragDatasetHead, num, num2));
        return result;
    }

    @PostMapping({"/add"})
    /* renamed from: a */
    public Result<?> m75a(@RequestBody OnlDragDatasetHeadPage onlDragDatasetHeadPage, HttpServletRequest httpServletRequest) {
        String username = this.onlDragTokenClient.getUsername(httpServletRequest);
        OnlDragDatasetHead onlDragDatasetHead = new OnlDragDatasetHead();
        if (this.onlDragDatasetHeadService.count(onlDragDatasetHead).intValue() >= 50000) {
            return Result.error(MessageFormat.format("保存失败，免费版最多创建{0}条数据集!", Integer.valueOf(OnlDragConstant.f107o)));
        }
        String m530b = TokenUtils.getUserIdFromRequest(httpServletRequest);
        if (OkConvertUtils.isNotEmptyObject((Object) m530b)) {
            onlDragDatasetHead.setTenantId(CommonUtil.m253a(m530b, (Integer) 0));
        }
        if (StringUtils.isNotBlank(username)) {
            onlDragDatasetHead.setCreateBy(username);
        }
        SqlInjectionUtil.m516b(onlDragDatasetHead.getQuerySql());
        BeanUtils.copyProperties(onlDragDatasetHeadPage, onlDragDatasetHead);
        return this.onlDragDatasetHeadService.saveDragDatasetHead(onlDragDatasetHead, onlDragDatasetHeadPage.getDatasetItemList(), onlDragDatasetHeadPage.getDatasetParamList());
    }

    @PostMapping({"/addGroup"})
    /* renamed from: a */
    public Result<?> m76a(@RequestBody OnlDragDatasetHead onlDragDatasetHead, HttpServletRequest httpServletRequest) {
        String m530b = TokenUtils.getUserIdFromRequest(httpServletRequest);
        if (OkConvertUtils.isNotEmptyObject((Object) m530b)) {
            onlDragDatasetHead.setTenantId(CommonUtil.m253a(m530b, (Integer) 0));
        }
        return this.onlDragDatasetHeadService.saveDataSetGroup(onlDragDatasetHead);
    }

    @PostMapping({"/updateGroup"})
    /* renamed from: a */
    public Result<?> m77a(@RequestBody OnlDragDatasetHead onlDragDatasetHead) {
        return this.onlDragDatasetHeadService.updateDataSetGroup(onlDragDatasetHead);
    }

    @RequestMapping(value = {"/edit"}, method = {RequestMethod.PUT, RequestMethod.POST})
    /* renamed from: b */
    public Result<?> m78b(@RequestBody OnlDragDatasetHeadPage onlDragDatasetHeadPage, HttpServletRequest httpServletRequest) {
        OnlDragDatasetHead onlDragDatasetHead = new OnlDragDatasetHead();
        BeanUtils.copyProperties(onlDragDatasetHeadPage, onlDragDatasetHead);
        SqlInjectionUtil.m516b(onlDragDatasetHead.getQuerySql());
        String m530b = TokenUtils.getUserIdFromRequest(httpServletRequest);
        if (OkConvertUtils.isNotEmptyObject((Object) m530b)) {
            onlDragDatasetHead.setTenantId(CommonUtil.m253a(m530b, (Integer) 0));
        }
        return this.onlDragDatasetHeadService.updateDragDatasetHead(onlDragDatasetHead, onlDragDatasetHeadPage.getDatasetItemList(), onlDragDatasetHeadPage.getDatasetParamList());
    }

    @DeleteMapping({"/delDragDataSetHeadGroup"})
    /* renamed from: a */
    public Result<?> m79a(@RequestParam(name = "id", required = true) String str) {
        return this.onlDragDatasetHeadService.delDragDataSetHeadGroup(str);
    }

    @DeleteMapping({"/delete"})
    /* renamed from: b */
    public Result<?> m80b(@RequestParam(name = "id", required = true) String str) {
        return this.onlDragDatasetHeadService.delDragDataSetHead(str);
    }

    @GetMapping({"/queryById"})
    /* renamed from: c */
    public Result<?> m81c(@RequestParam(name = "id", required = true) String str) {
        return Result.m162OK(this.onlDragDatasetHeadService.getById(str));
    }

    @GetMapping({"/getDbSetByCodeAndDb"})
    /* renamed from: a */
    public Result<?> m82a(@RequestParam(name = "code", required = true) String str, @RequestParam(name = "dbSource", required = true) String str2) {
        if (OkConvertUtils.isNotEmptyObject(this.onlDragDatasetHeadService.getDbSetByCodeAndDb(str, str2))) {
            return Result.error("无法删除数据表,正在被数据集使用");
        }
        return Result.m160OK();
    }

    @GetMapping({"/queryByDbId"})
    /* renamed from: d */
    public Result<?> m83d(@RequestParam(name = "dbId", required = true) String str) {
        return Result.m162OK(this.onlDragDatasetHeadService.getByDbId(str));
    }

    @RequestMapping({"/exportXls"})
    /* renamed from: a */
    public ModelAndView m84a(HttpServletRequest httpServletRequest, OnlDragDatasetHead onlDragDatasetHead) {
        ArrayList arrayList = new ArrayList();
        for (OnlDragDatasetHead onlDragDatasetHead2 : this.onlDragDatasetHeadService.getlist(onlDragDatasetHead)) {
            OnlDragDatasetHeadPage onlDragDatasetHeadPage = new OnlDragDatasetHeadPage();
            BeanUtils.copyProperties(onlDragDatasetHead2, onlDragDatasetHeadPage);
            onlDragDatasetHeadPage.setDatasetItemList(this.onlDragDatasetItemService.selectByMainId(onlDragDatasetHead2.getId()));
            arrayList.add(onlDragDatasetHeadPage);
        }
        ModelAndView modelAndView = new ModelAndView(new JeecgEntityExcelView());
        modelAndView.addObject("fileName", "数据集主表");
        modelAndView.addObject("entity", OnlDragDatasetHeadPage.class);
        modelAndView.addObject("params", new ExportParams("数据集主表数据", "导出人", "数据集主表"));
        modelAndView.addObject(OnlDragConstant.DATA, arrayList);
        return modelAndView;
    }

    @GetMapping({"/queryAllById"})
    /* renamed from: e */
    public Result<?> m85e(@RequestParam(name = "id", required = true) String str) {
        return Result.m162OK(this.onlDragDatasetHeadService.queryById(str));
    }

    @PostMapping({"/getChartData"})
    @Deprecated
    /* renamed from: c */
    public Result<?> m86c(@RequestBody OnlDragDatasetHeadPage onlDragDatasetHeadPage, HttpServletRequest httpServletRequest) {
        f223a.debug("============sql拖拽加载表数据getChartData==========");
        OnlDragDatasetHeadPage queryById = this.onlDragDatasetHeadService.queryById(onlDragDatasetHeadPage.getId());
        SqlInjectionUtil.m516b(queryById.getQuerySql());
        DynamicDataSourceVo dynamicDbSourceById = this.onlDragDataSourceService.getDynamicDbSourceById(queryById.getDbSource());
        if (dynamicDbSourceById == null) {
            return Result.error("数据源不存在");
        }
        try {
            return Result.m162OK(this.onlDragDatasetHeadService.getChartData(dynamicDbSourceById.getId(), queryById.getQuerySql()));
        } catch (Exception e) {
            DragLogDTO dragLogDTO = new DragLogDTO();
            String format = String.format(OnlDragConstant.DRAG_ERROR_DBCONN_S, dynamicDbSourceById.getId());
            try {
                dragLogDTO.setIp(CommonUtil.m236a(dynamicDbSourceById.getDbUrl()));
                dragLogDTO.setRequestUrl(dynamicDbSourceById.getDbUrl());
                dragLogDTO.setRequestParam(queryById.getQuerySql());
                dragLogDTO.setUserid(dynamicDbSourceById.getId());
                dragLogDTO.setUsername(queryById.getCreateBy());
                dragLogDTO.setRequestType(OnlDragConstant.DRAG);
                dragLogDTO.setCostTime(Long.valueOf(OkConvertUtils.parseObjectToIntOrDefault(this.redisUtil.getValue(format), 0)));
                dragLogDTO.setLogContent(e.getMessage());
                dragLogDTO.setLogType(2);
                dragLogDTO.setOperateType(2);
                dragLogDTO.setCreateTime(new Date());
                this.onlDragExternalService.addLog(dragLogDTO);
            } catch (Exception e2) {
                f223a.error("拖拽数据源连接错误日志新增" + e2.getMessage(), e2);
            }
            f223a.error(e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }

    @PostMapping({"/queryFieldBySql"})
    @SignatureValidation
    @RequiresPermissions({"drag:analysis:sql"})
    /* renamed from: a */
    public Result<?> m87a(@RequestBody JSONObject jSONObject) {
        f223a.debug("============拖拽解析sql==========");
        String string = jSONObject.getString(OnlDragConstant.SQL);
        try {
            SqlInjectionUtil.m516b(string);
            String string2 = jSONObject.getString("dbCode");
            Object obj = jSONObject.get("paramArray");
            DynamicDataSourceVo dynamicDbSourceById = this.onlDragDataSourceService.getDynamicDbSourceById(string2);
            if (dynamicDbSourceById == null) {
                return Result.error("数据源不存在");
            }
            try {
                return Result.m163OK("解析成功", this.onlDragDatasetHeadService.parseSql(string, dynamicDbSourceById.getId(), obj));
            } catch (Exception e) {
                if (e instanceof OnlDragException) {
                    OnlDragException onlDragException = (OnlDragException) e;
                    return Result.error(onlDragException.getExceptionCode(), onlDragException.getMessage());
                }
                return Result.error(e.getMessage());
            }
        } catch (OnlDragException e2) {
            return Result.error(e2.getExceptionCode(), "SQL解析失败：" + e2.getMessage());
        }
    }

    @PostMapping({"/queryFileFieldBySql"})
    @SignatureValidation
    @RequiresPermissions({"drag:analysis:sql"})
    /* renamed from: a */
    public Result<?> m88a(@RequestBody OnlDragDatasetVo onlDragDatasetVo) {
        try {
            return Result.m163OK("解析成功", this.onlDragDatasetHeadService.parseFileSql(onlDragDatasetVo));
        } catch (OnlDragException e) {
            return Result.error(e.getExceptionCode(), e.getMessage());
        } catch (Exception e2) {
            return Result.error(e2.getMessage());
        }
    }

    @PostMapping({"/queryFieldByApi"})
    /* renamed from: a */
    public Result<?> m89a(@RequestBody JSONObject jSONObject, HttpServletRequest httpServletRequest) {
        String string = jSONObject.getString(OnlDragConstant.API);
        String string2 = jSONObject.getString("method");
        Object obj = jSONObject.get("paramArray");
        String parameter = httpServletRequest.getParameter("token");
        if (OkConvertUtils.isEmptyObject((Object) parameter)) {
            parameter = httpServletRequest.getHeader("X-Access-Token");
        }
        try {
            return Result.m163OK("API解析成功", this.onlDragDatasetHeadService.queryFieldByApi(string, string2, obj, parameter));
        } catch (Exception e) {
            return Result.error(e.getMessage());
        }
    }

    @PostMapping({"/getAllChartData"})
    @JimuNoLoginRequired
    /* renamed from: b */
    public Result<?> m90b(@RequestBody JSONObject jSONObject, HttpServletRequest httpServletRequest) {
        Map<String, Object> fileData;
        f223a.debug("============拖拽加载数据getAllChartData==========");
        String string = jSONObject.getString("id");
        Object obj = jSONObject.get("params");
        String parameter = httpServletRequest.getParameter("token");
        if (OkConvertUtils.isEmptyObject((Object) parameter)) {
            parameter = httpServletRequest.getHeader("X-Access-Token");
        }
        OnlDragDatasetHeadPage queryById = this.onlDragDatasetHeadService.queryById(string);
        String dataType = queryById.getDataType();
        try {
            if (OnlDragConstant.SQL.equals(dataType)) {
                fileData = this.onlDragDatasetHeadService.getSqlData(queryById, obj, parameter);
            } else if (OnlDragConstant.SINGLE_FILE.equals(dataType) || OnlDragConstant.FILES.equals(dataType)) {
                fileData = this.onlDragDatasetHeadService.getFileData(queryById, obj, parameter);
            } else if (OnlDragConstant.API.equals(dataType)) {
                fileData = this.onlDragDatasetHeadService.getApiData(queryById, obj, parameter);
            } else {
                fileData = this.onlDragDatasetHeadService.getJsonData(queryById);
            }
            return Result.m162OK(fileData);
        } catch (OnlDragException e) {
            return Result.error(e.getMessage());
        }
    }

    @GetMapping({"/getAllGroup"})
    /* renamed from: a */
    public Result<?> m91a(HttpServletRequest httpServletRequest) {
        String username = this.onlDragTokenClient.getUsername(httpServletRequest);
        OnlDragDatasetHead onlDragDatasetHead = new OnlDragDatasetHead();
        if (CommonConstant.CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragDatasetHead.setCreateBy(username);
        } else if (CommonConstant.TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            onlDragDatasetHead.setTenantId(Integer.valueOf(OkConvertUtils.parseIntOrZero(TokenUtils.getUserIdFromRequest(httpServletRequest))));
        }
        return Result.m162OK(this.onlDragDatasetHeadService.queryToplist(onlDragDatasetHead));
    }

    @GetMapping({"/getDictByCodes"})
    /* renamed from: f */
    public Result<?> m92f(@RequestParam(name = "codes", required = true) String str) {
        return Result.m162OK(this.onlDragDatasetHeadService.getManyDictItems((List) Arrays.stream(str.split(SymbolConstant.f192d)).collect(Collectors.toList())));
    }

    @GetMapping({"/getMapDataByCode"})
    @JimuNoLoginRequired
    /* renamed from: b */
    public Result<?> m93b(@RequestParam(name = "code", required = true) String str, @RequestParam(name = "name", required = false) String str2) {
        return Result.m162OK(this.onlDragDatasetHeadService.getMapDataByCode(str, str2));
    }

    @GetMapping({"/getLoginUser"})
    /* renamed from: b */
    public Result<?> m94b(HttpServletRequest httpServletRequest) {
        String username = this.onlDragTokenClient.getUsername(httpServletRequest);
        if (StringUtils.isNotBlank(username)) {
            String[] roles = this.onlDragTokenClient.getRoles(httpServletRequest);
            HashMap hashMap = new HashMap(3);
            hashMap.put("username", username);
            hashMap.put("roles", roles);
            return Result.m162OK(hashMap);
        }
        return Result.error(OnlDragConstant.f114v);
    }

    @PostMapping({"/getDataForDesign"})
    @SignatureValidation
    @RequiresPermissions({"drag:design:getTotalData"})
    /* renamed from: c */
    public Result<?> m95c(@RequestBody JSONObject jSONObject, HttpServletRequest httpServletRequest) {
        Map<String, Object> totalData;
        f223a.debug("============根据条件获取表数据getDataForDesign==========");
        String string = jSONObject.getString("tableName");
        String string2 = jSONObject.getString(DragIndexController.COMP_NAME);
        JSONObject jSONObject2 = (JSONObject) JSON.toJSON(jSONObject.get("condition"));
        JSONObject jSONObject3 = (JSONObject) JSON.toJSON(jSONObject.get("config"));
        OnlDragLoginUserVo onlDragLoginUserVo = new OnlDragLoginUserVo(this.onlDragTokenClient.getUserInfo(this.onlDragTokenClient.getToken()));
        try {
            if (OnlDragConstant.f148ad.equals(string2)) {
                totalData = this.onlDragDatasetHeadService.getTableTotalData(string, string2, jSONObject2, jSONObject3, onlDragLoginUserVo, false);
            } else {
                totalData = this.onlDragDatasetHeadService.getTotalData(string, string2, jSONObject2, jSONObject3, onlDragLoginUserVo, false);
            }
            return Result.m162OK(totalData);
        } catch (Exception e) {
            f223a.error(e.getMessage(), e);
            return Result.error("数据查询失败:" + e.getMessage());
        }
    }

    @PostMapping({"/getTotalData"})
    @JimuNoLoginRequired
    /* renamed from: d */
    public Result<?> m96d(@RequestBody JSONObject jSONObject, HttpServletRequest httpServletRequest) {
        OnlDragLoginUserVo onlDragLoginUserVo = new OnlDragLoginUserVo(this.onlDragTokenClient.getUserInfo(this.onlDragTokenClient.getToken()));
        try {
            String string = jSONObject.getString("compId");
            if (OkConvertUtils.isEmptyObject((Object) string)) {
                return Result.error("组件数据异常compId:" + string);
            }
            return Result.m162OK(this.onlDragDatasetHeadService.getTotalDataByCompId(jSONObject, onlDragLoginUserVo));
        } catch (Exception e) {
            f223a.error(e.getMessage(), e);
            return Result.error("数据查询失败:" + e.getMessage());
        }
    }

    @PostMapping({"/getRawTableData"})
    /* renamed from: e */
    public Result<?> m97e(@RequestBody JSONObject jSONObject, HttpServletRequest httpServletRequest) {
        f223a.debug("============TODO 根据条件获取表格数据getDataByCondition==========");
        return Result.m162OK(this.onlDragDatasetHeadService.getRawTableData(jSONObject.getString("tableName"), jSONObject.getJSONObject("config"), (JSONArray) JSON.toJSON(jSONObject.get("condition"))));
    }
}
