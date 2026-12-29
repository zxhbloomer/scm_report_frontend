package org.jeecg.modules.drag.service.p011a;

import cn.hutool.core.text.StrFormatter;
import cn.hutool.core.util.ObjectUtil;
import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.sql.SQLSyntaxErrorException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import com.alibaba.fastjson2.JSONWriter;
import org.apache.commons.lang3.ObjectUtils;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.config.dynamicdb.OnlDragDynamicDbUtil;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.dao.JimuDragMapDao;
import org.jeecg.modules.drag.dao.OnlDragDataSourceDao;
import org.jeecg.modules.drag.dao.OnlDragDatasetHeadDao;
import org.jeecg.modules.drag.dao.OnlDragDatasetItemDao;
import org.jeecg.modules.drag.dao.OnlDragDatasetParamDao;
import org.jeecg.modules.drag.dao.OnlDragPageCompDao;
import org.jeecg.modules.drag.entity.JimuDragMap;
import org.jeecg.modules.drag.entity.OnlDragDataSource;
import org.jeecg.modules.drag.entity.OnlDragDatasetHead;
import org.jeecg.modules.drag.entity.OnlDragDatasetItem;
import org.jeecg.modules.drag.entity.OnlDragDatasetParam;
import org.jeecg.modules.drag.exception.OnlDragException;
import org.jeecg.modules.drag.p003a.SymbolConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.p004b.DragIndexController;
import org.jeecg.modules.drag.p014vo.DragDictModel;
import org.jeecg.modules.drag.p014vo.OnlDragDatasetHeadPage;
import org.jeecg.modules.drag.p014vo.OnlDragDatasetVo;
import org.jeecg.modules.drag.p014vo.OnlDragLoginUserVo;
import org.jeecg.modules.drag.service.IOnlDragDatasetHeadService;
import org.jeecg.modules.drag.service.IOnlDragExternalService;
import org.jeecg.modules.drag.service.IOnlDragMongodbService;
import org.jeecg.modules.drag.service.IOnlDragSqlService;
import org.jeecg.modules.drag.util.CommonUtil;
import org.jeecg.modules.drag.util.DragRedisUtil;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.jeecg.modules.drag.util.RestTemplateUtils;
import org.jeecg.modules.drag.util.SqlInjectionUtil;
import org.jeecg.modules.drag.util.DataSetUtil;
import org.jeecg.modules.drag.util.p012a.DragSqlUtils;
import org.jeecg.modules.drag.util.p012a.OnlDragQueryUtils;
import org.jeecg.modules.drag.util.p012a.SqlFiledResolutionUtils;
import org.jeecg.modules.drag.util.p013b.FreeMarkerUtils;
import org.jeecg.modules.jmreport.common.p009vo.JmDictModel;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbService;
import org.jeecg.modules.jmreport.desreport.service.IJmreportNoSqlService;
import org.jeecgframework.minidao.util.MiniDaoUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.jdbc.UncategorizedSQLException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.CollectionUtils;
import org.springframework.web.client.ResourceAccessException;

/* compiled from: OnlDragDatasetHeadServiceImpl.java */
@Service("onlDragDatasetHeadServiceImpl")
/* renamed from: org.jeecg.modules.drag.service.a.d */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/a/d.class */
public class OnlDragDatasetHeadServiceImpl implements IOnlDragDatasetHeadService {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(OnlDragDatasetHeadServiceImpl.class);

    @Autowired
    private OnlDragDatasetHeadDao onlDragDatasetHeadDao;

    @Autowired
    private OnlDragDatasetItemDao onlDragDatasetItemDao;

    @Autowired
    private OnlDragDatasetParamDao onlDragDatasetParamDao;

    @Autowired
    private OnlDragDataSourceDao onlDragDatasourceDao;

    @Autowired
    private OnlDragDynamicDbUtil onlDragDynamicDbUtil;

    @Autowired
    @Lazy
    private IOnlDragExternalService onlDragExternalService;

    @Autowired
    @Lazy
    private IOnlDragMongodbService onlDragMongodbService;

    @Autowired
    private IOnlDragSqlService onlDragSqlService;

    @Autowired
    private OnlDragPageCompDao onlDragPageCompDao;

    @Autowired
    private JimuDragMapDao jimuDragMapDao;

    @Autowired
    @Lazy
    private JmReportTokenClient dragTokenClient;

    @Autowired
    @Lazy
    private DragRedisUtil redisUtil;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired
    @Lazy
    private IJimuReportDictService reportDictService;

    @Autowired
    @Lazy
    private IJmreportNoSqlService jmNoSqlService;

    @Autowired
    @Lazy
    private IJmReportDbService jmDbService;

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    @Transactional(rollbackFor = {Exception.class})
    public Result saveDataSetGroup(OnlDragDatasetHead onlDragDatasetHead) {
        if (this.onlDragDatasetHeadDao.insert(onlDragDatasetHead) > 0) {
            return Result.m163OK("添加成功！", onlDragDatasetHead);
        }
        return Result.error("添加失败！");
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    @Transactional(rollbackFor = {Exception.class})
    public Result updateDataSetGroup(OnlDragDatasetHead onlDragDatasetHead) {
        if (this.onlDragDatasetHeadDao.update(onlDragDatasetHead) > 0) {
            return Result.m163OK("更新成功！", onlDragDatasetHead);
        }
        return Result.error("更新失败！");
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    @Transactional(rollbackFor = {Exception.class})
    public Result saveDragDatasetHead(OnlDragDatasetHead onlDragDatasetHead, List<OnlDragDatasetItem> onlDragDatasetItemList, List<OnlDragDatasetParam> onlDragDatasetParamList) {
        boolean z = false;
        if (this.onlDragDatasetHeadDao.insert(onlDragDatasetHead) > 0) {
            z = m184a(onlDragDatasetHead.getId(), onlDragDatasetItemList, onlDragDatasetParamList);
        }
        if (z) {
            return Result.m163OK("添加成功！", onlDragDatasetHead);
        }
        return Result.error("添加失败！");
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    @Transactional(rollbackFor = {Exception.class})
    public Result updateDragDatasetHead(OnlDragDatasetHead onlDragDatasetHead, List<OnlDragDatasetItem> onlDragDatasetItemList, List<OnlDragDatasetParam> onlDragDatasetParamList) {
        boolean z = false;
        if (this.onlDragDatasetHeadDao.update(onlDragDatasetHead) > 0) {
            this.onlDragDatasetItemDao.deleteByMainId(onlDragDatasetHead.getId());
            this.onlDragDatasetParamDao.deleteByMainId(onlDragDatasetHead.getId());
            z = m184a(onlDragDatasetHead.getId(), onlDragDatasetItemList, onlDragDatasetParamList);
        }
        if (z) {
            return Result.m163OK("更新成功！", onlDragDatasetHead);
        }
        return Result.error("更新失败！");
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    @Transactional(rollbackFor = {Exception.class})
    public Result delDragDataSetHeadGroup(String id) {
        if (m186a(id)) {
            return Result.error("删除失败,该分组下已有数据集");
        }
        if (this.onlDragDatasetHeadDao.deleteById(id) > 0) {
            return Result.m158ok("删除成功");
        }
        return Result.error("删除失败");
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    @Transactional(rollbackFor = {Exception.class})
    public Result delDragDataSetHead(String id) {
        OnlDragDatasetHead onlDragDatasetHead = this.onlDragDatasetHeadDao.get(id);
        if (OnlDragConstant.SINGLE_FILE.equalsIgnoreCase(onlDragDatasetHead.getDataType()) && OkConvertUtils.isNotEmptyObject(this.jmDbService)) {
            String content = onlDragDatasetHead.getContent();
            String dbSource = onlDragDatasetHead.getDbSource();
            if (OkConvertUtils.isNotEmptyObject((Object) content)) {
                JSONArray parseArray = JSONArray.parseArray(content);
                for (int i = 0; i < parseArray.size(); i++) {
                    this.jmDbService.deleteFilesDsFile(dbSource, JSONObject.parseObject(parseArray.get(i).toString()).getString("fileName"));
                }
            }
        }
        if (this.onlDragDatasetHeadDao.deleteById(id) > 0) {
            this.onlDragDatasetItemDao.deleteByMainId(id);
            this.onlDragDatasetParamDao.deleteByMainId(id);
            return Result.m158ok("删除成功");
        }
        return Result.error("删除失败");
    }

    /* renamed from: a */
    private boolean m184a(String str, List<OnlDragDatasetItem> list, List<OnlDragDatasetParam> list2) {
        boolean z = false;
        try {
            Optional.ofNullable(list).ifPresent(list3 -> {
                list3.forEach(onlDragDatasetItem -> {
                    onlDragDatasetItem.setHeadId(str);
                    onlDragDatasetItem.setId(null);
                    this.onlDragDatasetItemDao.insert(onlDragDatasetItem);
                });
            });
            Optional.ofNullable(list2).ifPresent(list4 -> {
                list4.forEach(onlDragDatasetParam -> {
                    onlDragDatasetParam.setHeadId(str);
                    onlDragDatasetParam.setId(null);
                    this.onlDragDatasetParamDao.insert(onlDragDatasetParam);
                });
            });
            z = true;
        } catch (Exception e) {
            log.error(e.toString());
        }
        return z;
    }

    /* renamed from: a */
    private boolean m185a(OnlDragDatasetHead onlDragDatasetHead, Boolean bool, Boolean bool2) {
        return this.onlDragDatasetHeadDao.count(onlDragDatasetHead, bool, bool2) > 0;
    }

    /* renamed from: a */
    private boolean m186a(String str) {
        return this.onlDragDatasetHeadDao.countParent(str) > 0;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public DragPage<OnlDragDatasetHead> pageList(OnlDragDatasetHead onlDragDatasetHead, Integer pageNo, Integer pageSize) {
        return new DragPage<>(this.onlDragDatasetHeadDao.getAll(onlDragDatasetHead, pageNo.intValue(), pageSize.intValue()));
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public OnlDragDatasetHeadPage queryById(String id) {
        OnlDragDatasetHeadPage onlDragDatasetHeadPage = new OnlDragDatasetHeadPage();
        OnlDragDatasetHead onlDragDatasetHead = this.onlDragDatasetHeadDao.get(id);
        if (onlDragDatasetHead != null) {
            BeanUtils.copyProperties(onlDragDatasetHead, onlDragDatasetHeadPage);
            onlDragDatasetHeadPage.setDatasetItemList(this.onlDragDatasetItemDao.selectByMainId(id));
            onlDragDatasetHeadPage.setDatasetParamList(this.onlDragDatasetParamDao.selectByMainId(id));
        }
        return onlDragDatasetHeadPage;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public OnlDragDatasetHead getById(String id) {
        return this.onlDragDatasetHeadDao.get(id);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public List<OnlDragDatasetHead> getlist(OnlDragDatasetHead onlDragDatasetHead) {
        return this.onlDragDatasetHeadDao.getAll(onlDragDatasetHead);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public List<OnlDragDatasetHead> queryToplist(OnlDragDatasetHead onlDragDatasetHead) {
        return this.onlDragDatasetHeadDao.queryToplist(onlDragDatasetHead);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> getChartData(String dbId, String querySql) {
        log.debug("========拖拽sql查询 进入getChartData==========dbId:{},querySql:{}", dbId, querySql);
        HashMap hashMap = new HashMap(5);
        log.debug("拖拽查询 querySql=>\r\n" + querySql);
        List<Map<String, Object>> m171a = this.onlDragDynamicDbUtil.queryForList(dbId, querySql, new Object[0]);
        if (m171a != null && m171a.size() > 1000) {
            m171a.clear();
            throw new OnlDragException("线上环境，SQL结果集不允许超出1000条限制！");
        }
        log.debug("拖拽查询 pageList size =>\r\n" + m171a.size());
        hashMap.put(OnlDragConstant.DATA, m171a);
        return hashMap;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> parseSql(String sql, String dbId, Object paramArray) {
        String sql2;
        List<Map<String, Object>> m171a;
        HashMap hashMap = new HashMap(5);
        if (OkConvertUtils.isNotEmptyObject(paramArray)) {
            sql2 = DataSetUtil.m213a(sql, (Map<String, Object>) null, JSONArray.parseArray(paramArray.toString()));
        } else {
            sql2 = DataSetUtil.m213a(sql, (Map<String, Object>) null, (JSONArray) null);
        }
        try {
            if (this.jmBaseConfig.getFirewall() != null ? this.jmBaseConfig.getFirewall().getDataSourceSafe().booleanValue() : false) {
                if (Pattern.compile("^SELECT *\\s*\\*").matcher(sql2.toUpperCase()).find()) {
                    throw new OnlDragException(1001, "安全模式下不支持select * 开头的SQL语句解析！");
                }
                m171a = SqlFiledResolutionUtils.m300a(sql2);
            } else {
                OnlDragDataSource onlDragDataSource = this.onlDragDatasourceDao.get(dbId);
                if (onlDragDataSource == null) {
                    throw new OnlDragException("数据源不存在");
                }
                m171a = this.onlDragDynamicDbUtil.queryForList(dbId, MiniDaoUtil.createPageSql(onlDragDataSource.getDbUrl(), sql2, 1, 1), new Object[0]);
            }
            if (m171a != null && !m171a.isEmpty()) {
                ArrayList arrayList = new ArrayList();
                Iterator<Map.Entry<String, Object>> it = m171a.get(0).entrySet().iterator();
                while (it.hasNext()) {
                    String key = it.next().getKey();
                    LinkedHashMap linkedHashMap = new LinkedHashMap();
                    linkedHashMap.put("fieldName", key);
                    linkedHashMap.put("fieldTxt", key);
                    linkedHashMap.put("fieldType", "String");
                    arrayList.add(linkedHashMap);
                }
                hashMap.put("fieldList", arrayList);
                hashMap.put("paramList", DataSetUtil.m217b(sql2));
            }
            return hashMap;
        } catch (Exception e) {
            if (e instanceof SQLSyntaxErrorException) {
                throw new OnlDragException(e.getMessage());
            }
            if ((e instanceof UncategorizedSQLException) || e.getMessage().contains(OnlDragConstant.BAD_SQL_GRAMMAR)) {
                throw new OnlDragException("SQL语法错误！请查看后台日志");
            }
            throw new OnlDragException(e.getMessage());
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public List<Map<String, Object>> queryFieldByApi(String api, String method, Object paramArray, String token) {
        JSONArray jSONArray;
        if (OkConvertUtils.isNotEmptyObject(paramArray)) {
            api = DataSetUtil.m219a(JSON.parseArray(String.valueOf(paramArray)), api);
        }
        Map userInfo = this.dragTokenClient.getUserInfo(token);
        if (OkConvertUtils.isNotEmptyObject((Object) api)) {
            api = DataSetUtil.m227d(DataSetUtil.handleApiUrl(api, userInfo, OkConvertUtils.trimOrDefault(this.jmBaseConfig.getApiBasePath(), OnlDragConstant.f114v)));
        }
        if (api.contains("token")) {
            for (String str : api.substring(api.indexOf("token"), api.length()).split(SymbolConstant.f204p)) {
                String[] split = str.split(OnlDragQueryUtils.f346l);
                if (split.length > 1 && split[0].equals("token")) {
                    split[1] = split[1].replace("'", OnlDragConstant.f114v).replace("'", OnlDragConstant.f114v);
                    split[1] = split[1].replaceAll("\"", OnlDragConstant.f114v);
                    if (OkConvertUtils.isNotEmptyObject((Object) split[1])) {
                        token = split[1];
                    }
                }
            }
        }
        Object m192a = m192a(api, method, token);
        ArrayList arrayList = new ArrayList();
        if (ObjectUtil.isNotEmpty(m192a)) {
//            String jSONString = JSON.toJSONString(m192a, new SerializerFeature[]{SerializerFeature.WriteMapNullValue});
            String jSONString = JSON.toJSONString(m192a, JSONWriter.Feature.WriteMapNullValue);
            LinkedHashMap linkedHashMap = new LinkedHashMap();
            if ((m192a instanceof JSONArray) && (jSONArray = (JSONArray) JSON.parse(jSONString)) != null && !jSONArray.isEmpty()) {
                for (Map.Entry entry : jSONArray.getJSONObject(0).entrySet()) {
                    linkedHashMap.put(entry.getKey(), entry.getValue());
                }
                arrayList.add(linkedHashMap);
            }
        }
        return DataSetUtil.m223a(arrayList);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> getSqlData(OnlDragDatasetHeadPage dataset, Object params, String token) {
        try {
            SqlInjectionUtil.m516b(dataset.getQuerySql());
            OnlDragDataSource onlDragDataSource = this.onlDragDatasourceDao.get(dataset.getDbSource());
            if (onlDragDataSource == null) {
                throw new OnlDragException("数据源不存在");
            }
            Map m193a = m193a(dataset, dataset.getQuerySql(), params);
            String m187b = m187b(dataset, m193a, token);
            try {
                Integer num = null;
                if (!CollectionUtils.isEmpty(m193a) && m193a.containsKey("pageNo")) {
                    Integer valueOf = Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(m193a.get("pageNo"), 1));
                    Integer valueOf2 = Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(m193a.get("pageSize"), 10));
                    String m288e = DragSqlUtils.m288e(m187b);
                    if (DragSqlUtils.m285c(onlDragDataSource.getDbUrl()) && !m288e.toUpperCase().contains(OnlDragConstant.f176aF)) {
                        m288e = MiniDaoUtil.removeOrderBy(m288e);
                    }
                    Map map = (Map) this.onlDragDynamicDbUtil.queryForObject(onlDragDataSource.getId(), m288e, new Map[0]);
                    if (!CollectionUtils.isEmpty(map) && map.containsKey("total")) {
                        num = Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(map.get("total"), 0));
                    }
                    m187b = MiniDaoUtil.createPageSql(onlDragDataSource.getDbUrl(), m187b, valueOf.intValue(), valueOf2.intValue());
                }
                Map<String, Object> chartData = getChartData(onlDragDataSource.getId(), m187b);
                chartData.put("total", num);
                m191b(dataset, chartData);
                return chartData;
            } catch (Exception e) {
                log.error(e.getMessage(), e);
                throw new OnlDragException("SQL执行失败！=> " + e.getMessage());
            }
        } catch (OnlDragException e2) {
            throw new OnlDragException(e2.getMessage());
        }
    }

    /* renamed from: b */
    private String m187b(OnlDragDatasetHeadPage onlDragDatasetHeadPage, Map<String, Object> map, String str) {
        String m194a = m194a(onlDragDatasetHeadPage, map, str);
        SqlInjectionUtil.m516b(m194a);
        return m194a;
    }

    /* renamed from: a */
    private String m188a(String str, String str2) {
        if (StringUtils.isNotBlank(str2)) {
            str = "select * from (" + str + ") jimu_onl_drag_temp  where " + str2;
        }
        return str;
    }

    /* renamed from: a */
    private String m189a(OnlDragDatasetHeadPage onlDragDatasetHeadPage, Map<String, Object> map) {
        String str = null;
        if (!CollectionUtils.isEmpty(map)) {
            str = DragSqlUtils.m292a(map, onlDragDatasetHeadPage.getDatasetParamList(), new StringBuffer());
        }
        return str;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> getApiData(OnlDragDatasetHeadPage dataset, Object params, String token) {
        String m220b;
        HashMap hashMap = new HashMap(5);
        try {
            String querySql = dataset.getQuerySql();
            Map userInfo = this.dragTokenClient.getUserInfo(token);
            if (OkConvertUtils.isNotEmptyObject((Object) querySql)) {
                querySql = DataSetUtil.m227d(DataSetUtil.handleApiUrl(querySql, userInfo, OkConvertUtils.trimOrDefault(this.jmBaseConfig.getApiBasePath(), OnlDragConstant.f114v)));
            }
            Map m193a = m193a(dataset, querySql, params);
            String replace = FreeMarkerUtils.m310a(DataSetUtil.m228b(querySql, (Map<String, Object>) m193a), (Map<String, Object>) m193a).replace("'", OnlDragConstant.f114v);
            String apiMethod = dataset.getApiMethod();
            if (org.apache.commons.lang.StringUtils.isBlank(apiMethod) || OnlDragConstant.GET.equals(apiMethod)) {
                m220b = DataSetUtil.m220b(replace, token);
            } else {
                m220b = DataSetUtil.m222a(replace, token, (JSONObject) null);
            }
            if (OkConvertUtils.isNotEmptyObject((Object) m220b)) {
                JSONArray jSONArray = null;
                if (CommonUtil.m252e(m220b)) {
                    JSONObject jSONObject = (JSONObject) JSON.parse(m220b);
                    if (jSONObject.containsKey("result")) {
                        String string = jSONObject.getString("result");
                        if (CommonUtil.m252e(string)) {
                            JSONObject jSONObject2 = jSONObject.getJSONObject("result");
                            if (jSONObject2.containsKey("records")) {
                                jSONArray = jSONObject2.getJSONArray("records");
                            }
                        } else if (CommonUtil.m251d(string)) {
                            jSONArray = (JSONArray) JSON.parse(string);
                        }
                    } else if (jSONObject.containsKey(OnlDragConstant.DATA)) {
                        String string2 = jSONObject.getString(OnlDragConstant.DATA);
                        if (CommonUtil.m251d(string2)) {
                            jSONArray = (JSONArray) JSON.parse(string2);
                        }
                    }
                } else if (CommonUtil.m251d(m220b)) {
                    jSONArray = JSONArray.parseArray(m220b);
                }
                hashMap.put(OnlDragConstant.DATA, jSONArray);
            }
            m191b(dataset, hashMap);
            return hashMap;
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            throw new OnlDragException("json解析失败 ");
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> getMapDataByCode(String code, String name) {
        HashMap hashMap = new HashMap(5);
        Object obj = OnlDragConstant.f114v;
        if (Arrays.asList("1101", "1201", "3101", "5001").contains(code)) {
            code = code.substring(0, code.length() - 1) + "0";
        }
        if (code.length() < 6) {
            code = StringUtils.rightPad(code, 6, "0");
        }
        if (code.lastIndexOf("00") != -1) {
            obj = "_full";
        }
        Object m395c = this.redisUtil.getValue(OnlDragConstant.URL + code);
        if (ObjectUtil.isEmpty(m395c)) {
            m395c = this.onlDragDatasetHeadDao.getMapDataByCode(code);
        }
        if (ObjectUtil.isEmpty(m395c)) {
            m395c = RestTemplateUtils.m469a(StrFormatter.format(OnlDragConstant.URL, new Object[]{code, obj}), String.class).getBody();
            if (ObjectUtil.isNotEmpty(m395c)) {
                this.redisUtil.setValue(OnlDragConstant.URL + code, m395c);
                JimuDragMap jimuDragMap = new JimuDragMap();
                jimuDragMap.setLabel(name);
                jimuDragMap.setName(code);
                jimuDragMap.setData(m395c.toString());
                jimuDragMap.setDelFlag("0");
                this.jimuDragMapDao.insert(jimuDragMap);
            }
        }
        hashMap.put("mapData", m395c);
        return hashMap;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> getJsonData(OnlDragDatasetHeadPage dataset) {
        HashMap hashMap = new HashMap(5);
        try {
            hashMap.put(OnlDragConstant.DATA, (JSONArray) JSON.parse(dataset.getQuerySql()));
            m191b(dataset, hashMap);
            return hashMap;
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            throw new OnlDragException("json解析失败 ");
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> getTotalData(String tableName, String compName, JSONObject condition, JSONObject config, OnlDragLoginUserVo onlDragLoginUserVo, Boolean isView) throws Exception {
        Map<String, Object> querySqlData;
//        if (InterfaceC0007d.f150af.equalsIgnoreCase(config.getString("formType"))) {
//            querySqlData = this.onlDragMongodbService.queryMongodbData(tableName, compName, condition, config, onlDragLoginUserVo);
//        } else {
            querySqlData = this.onlDragSqlService.querySqlData(tableName, compName, condition, config, isView);
//        }
        return querySqlData;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> getTableTotalData(String tableName, String compName, JSONObject condition, JSONObject config, OnlDragLoginUserVo onlDragLoginUserVo, Boolean isView) {
        Map<String, Object> tableTotalData;
//        if (InterfaceC0007d.f150af.equalsIgnoreCase(config.getString("formType"))) {
//            tableTotalData = this.onlDragMongodbService.queryMongodbData(tableName, InterfaceC0007d.f148ad, condition, config, onlDragLoginUserVo);
//        } else {
            tableTotalData = this.onlDragSqlService.getTableTotalData(tableName, condition, config, isView);
//        }
        JSONObject jSONObject = condition.getJSONObject("sorts");
        if (OkConvertUtils.isNotEmptyObject(jSONObject)) {
            tableTotalData.put("rawData", CommonUtil.m249a((List<Map<String, Object>>) tableTotalData.get("rawData"), config, jSONObject));
        }
        return tableTotalData;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Integer count(OnlDragDatasetHead onlDragDatasetHead) {
        return Integer.valueOf(this.onlDragDatasetHeadDao.count(onlDragDatasetHead, false, false));
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> parseFileSql(OnlDragDatasetVo datasetVo) {
        String m213a;
        HashMap hashMap = new HashMap(5);
        List list = null;
        String sql = datasetVo.getSql();
        OnlDragDataSource byReportId = this.onlDragDatasourceDao.getByReportId(datasetVo.getDbCode());
        if (byReportId == null) {
            throw new OnlDragException("数据源不存在");
        }
        String paramArray = datasetVo.getParamArray();
        if (OkConvertUtils.isNotEmptyObject((Object) paramArray)) {
            m213a = DataSetUtil.m213a(sql, (Map<String, Object>) null, JSONArray.parseArray(paramArray));
        } else {
            m213a = DataSetUtil.m213a(sql, (Map<String, Object>) null, (JSONArray) null);
        }
        try {
            if (OkConvertUtils.isNotEmptyObject(this.jmNoSqlService)) {
                list = this.jmNoSqlService.findListByCalcite(byReportId.getId(), m213a, new HashMap());
            }
            if (list != null && !list.isEmpty()) {
                ArrayList arrayList = new ArrayList();
                Iterator it = ((Map) list.get(0)).entrySet().iterator();
                while (it.hasNext()) {
                    String str = (String) ((Map.Entry) it.next()).getKey();
                    LinkedHashMap linkedHashMap = new LinkedHashMap();
                    linkedHashMap.put("fieldName", str);
                    linkedHashMap.put("fieldTxt", str);
                    linkedHashMap.put("fieldType", "String");
                    arrayList.add(linkedHashMap);
                }
                hashMap.put("fieldList", arrayList);
                hashMap.put("paramList", DataSetUtil.m217b(m213a));
            }
            return hashMap;
        } catch (Exception e) {
            if (e instanceof SQLSyntaxErrorException) {
                throw new OnlDragException(e.getMessage());
            }
            if ((e instanceof UncategorizedSQLException) || e.getMessage().contains(OnlDragConstant.BAD_SQL_GRAMMAR)) {
                throw new OnlDragException("SQL语法错误！请查看后台日志");
            }
            throw new OnlDragException(e.getMessage());
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> getFileData(OnlDragDatasetHeadPage dataset, Object params, String token) {
        OnlDragDataSource byReportId = this.onlDragDatasourceDao.getByReportId(dataset.getDbSource());
        if (byReportId == null) {
            throw new OnlDragException("数据源不存在");
        }
        Map<String, Object> m193a = m193a(dataset, dataset.getQuerySql(), params);
        String m187b = m187b(dataset, m193a, token);
        Object obj = null;
        if (!CollectionUtils.isEmpty(m193a) && m193a.containsKey("pageNo")) {
            Integer valueOf = Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(m193a.get("pageNo"), 1));
            Integer valueOf2 = Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(m193a.get("pageSize"), 10));
            Map map = (Map) this.jmNoSqlService.findOneByCalcite(byReportId.getId(), DragSqlUtils.m288e(m187b), new HashMap());
            if (!CollectionUtils.isEmpty(map) && map.containsKey("total")) {
                obj = Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(map.get("total"), 0));
            }
            m187b = MiniDaoUtil.createPageSql(byReportId.getDbUrl(), m187b, valueOf.intValue(), valueOf2.intValue());
        }
        Map<String, Object> hashMap = new HashMap<>();
        try {
            if (OkConvertUtils.isNotEmptyObject(this.jmNoSqlService)) {
                List findListByCalcite = this.jmNoSqlService.findListByCalcite(byReportId.getId(), m187b, new HashMap());
                if (findListByCalcite != null && findListByCalcite.size() > 1000) {
                    findListByCalcite.clear();
                    throw new OnlDragException("线上环境，SQL结果集不允许超出1000条限制！");
                }
                log.debug("拖拽查询 pageList size =>\r\n" + findListByCalcite.size());
                hashMap.put(OnlDragConstant.DATA, findListByCalcite);
                hashMap.put("total", obj);
            }
            m191b(dataset, hashMap);
            return hashMap;
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            throw new OnlDragException("SQL执行失败！=> " + e.getMessage());
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public List<OnlDragDatasetHead> getByDbId(String dbId) {
        return this.onlDragDatasetHeadDao.getByDbId(dbId);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public OnlDragDatasetHead getDbSetByCodeAndDb(String code, String dbSource) {
        return this.onlDragDatasetHeadDao.getDbSetByFileName(code, dbSource);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, List<DragDictModel>> getManyDictItems(List<String> dictCodes) {
//        Map manyDictItems = this.reportDictService.getManyDictItems(dictCodes);
//        Map<String, List<DragDictModel>> manyDictItems2 = this.onlDragExternalService.getManyDictItems(dictCodes, null);
//        if (C0057h.m437c(manyDictItems2) && C0057h.m438d(manyDictItems)) {
//            manyDictItems2 = new HashMap();
//            for (Map.Entry entry : manyDictItems.entrySet()) {
//                manyDictItems2.put((String) entry.getKey(), (List) ((List) entry.getValue()).stream().map(this::m190a).collect(Collectors.toList()));
//            }
//        } else {
//            f311a.warn("积木字典和用户字典存在冲突，以用户自定义的字典优先dictCodes：{}", dictCodes);
//        }
//        return manyDictItems2;
        // 假设 reportDictService.getManyDictItems 返回 Map<String, List<JmDictModel>>
        Map<String, List<JmDictModel>> manyDictItems = this.reportDictService.getManyDictItems(dictCodes);
        Map<String, List<DragDictModel>> manyDictItems2 = this.onlDragExternalService.getManyDictItems(dictCodes, null);
        if (OkConvertUtils.isEmptyObject(manyDictItems2) && OkConvertUtils.isNotEmptyObject(manyDictItems)) {
            manyDictItems2 = new HashMap<>();
            for (Map.Entry<String, List<JmDictModel>> entry : manyDictItems.entrySet()) {
                manyDictItems2.put(entry.getKey(), entry.getValue()
                        .stream().map(this::m190a)
                        .collect(Collectors.toList()));
            }
        } else {
            log.warn("积木字典和用户字典存在冲突，以用户自定义的字典优先dictCodes：{}", dictCodes);
        }
        return manyDictItems2;

    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> getTotalDataByCompId(JSONObject paramJson, OnlDragLoginUserVo onlDragLoginUserVo) throws Exception {
        Map<String, Object> map = null;
        String string = paramJson.getString(DragIndexController.COMP_NAME);
        String string2 = paramJson.getString("compId");
        JSONObject jSONObject = (JSONObject) JSON.toJSON(paramJson.get("condition"));
        String config = this.onlDragPageCompDao.get(string2).getConfig();
        if (OkConvertUtils.isNotEmptyObject((Object) config) && CommonUtil.m252e(config)) {
            JSONObject parseObject = JSONObject.parseObject(config);
            String string3 = parseObject.getString("tableName");
            JSONObject m293a = DragSqlUtils.m293a(parseObject, paramJson);
            map = OnlDragConstant.f148ad.equals(string) ? getTableTotalData(string3, string, jSONObject, m293a, onlDragLoginUserVo, true) : getTotalData(string3, string, jSONObject, m293a, onlDragLoginUserVo, true);
        }
        return map;
    }

    /* renamed from: a */
    private DragDictModel m190a(JmDictModel jmDictModel) {
        return new DragDictModel(jmDictModel.getText(), jmDictModel.getValue());
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetHeadService
    public Map<String, Object> getRawTableData(String tableName, JSONObject config, JSONArray condition) {
        Map<String, Object> rawTableData;
        if (config.getString("formType").equalsIgnoreCase(OnlDragConstant.DESIGN)) {
            rawTableData = this.onlDragMongodbService.getRawTableData(tableName, config, condition);
        } else {
            rawTableData = this.onlDragSqlService.getRawTableData(tableName, config, condition);
        }
        return rawTableData;
    }

    /* renamed from: b */
    private Map<String, Object> m191b(OnlDragDatasetHeadPage onlDragDatasetHeadPage, Map<String, Object> map) {
        List<DragDictModel> dictItems;
        HashMap hashMap = new HashMap(5);
        List list = (List) onlDragDatasetHeadPage.getDatasetItemList().stream().filter(onlDragDatasetItem -> {
            return StringUtils.isNotBlank(onlDragDatasetItem.getDictCode());
        }).collect(Collectors.toList());
        for (int i = 0; i < list.size(); i++) {
            OnlDragDatasetItem onlDragDatasetItem2 = (OnlDragDatasetItem) list.get(i);
            String dictTable = onlDragDatasetItem2.getDictTable();
            String dictCode = onlDragDatasetItem2.getDictCode();
            String dictText = onlDragDatasetItem2.getDictText();
            if (StringUtils.isNotBlank(dictTable) && StringUtils.isNotBlank(dictText)) {
                dictItems = this.onlDragExternalService.getTableDictItems(dictTable, dictText, dictCode);
            } else {
                List queryDictItemsByCode = this.reportDictService.queryDictItemsByCode(dictCode);
                dictItems = this.onlDragExternalService.getDictItems(dictCode);
                if (OkConvertUtils.isEmptyObject(dictItems) && OkConvertUtils.isNotEmptyObject(queryDictItemsByCode)) {
                    dictItems = new ArrayList();
                    for (int i2 = 0; i2 < queryDictItemsByCode.size(); i2++) {
                        DragDictModel dragDictModel = new DragDictModel();
                        BeanUtils.copyProperties(queryDictItemsByCode.get(i2), dragDictModel);
                        dictItems.add(dragDictModel);
                    }
                } else {
                    log.warn("积木字典和用户字典存在冲突，以用户自定义的字典优先dictCode：{}", dictCode);
                }
            }
            if (hashMap.get(dictCode) == null) {
                hashMap.put(onlDragDatasetItem2.getFieldName(), dictItems);
            }
        }
        map.put("dictOptions", hashMap);
        return hashMap;
    }

    /* renamed from: a */
    public Object m192a(String str, String str2, String str3) {
        String m222a;
        String m227d = DataSetUtil.m227d(DataSetUtil.handleApiUrl(str, this.dragTokenClient.getUserInfo(str3), OnlDragConstant.f114v));
        if (m227d.contains("'")) {
            m227d = m227d.replace("'", OnlDragConstant.f114v);
        }
        try {
            if (OnlDragConstant.GET.equals(str2)) {
                m222a = DataSetUtil.m220b(m227d, str3);
            } else {
                m222a = DataSetUtil.m222a(m227d, str3, DataSetUtil.m218c(m227d));
            }
            JSONArray jSONArray = null;
            if (ObjectUtils.isNotEmpty(m222a)) {
                if (CommonUtil.m252e(m222a)) {
                    JSONObject jSONObject = (JSONObject) JSON.parse(m222a);
                    if (jSONObject.containsKey("result")) {
                        String string = jSONObject.getString("result");
                        if (CommonUtil.m252e(string)) {
                            JSONObject jSONObject2 = jSONObject.getJSONObject("result");
                            if (jSONObject2.containsKey("records")) {
                                jSONArray = jSONObject2.getJSONArray("records");
                            }
                        } else if (CommonUtil.m251d(string)) {
                            jSONArray = (JSONArray) JSON.parse(string);
                        }
                    } else if (jSONObject.containsKey(OnlDragConstant.DATA)) {
                        String string2 = jSONObject.getString(OnlDragConstant.DATA);
                        if (CommonUtil.m251d(string2)) {
                            jSONArray = (JSONArray) JSON.parse(string2);
                        }
                    }
                } else if (CommonUtil.m251d(m222a)) {
                    jSONArray = (JSONArray) JSON.parse(m222a);
                }
            }
            return jSONArray;
        } catch (ResourceAccessException e) {
            log.warn("连接超时:" + e.getMessage());
            throw new OnlDragException("api连接超时，请重试！");
        } catch (Exception e2) {
            e2.printStackTrace();
            return null;
        }
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v22, types: [java.util.Map] */
    /* renamed from: a */
    public Map m193a(OnlDragDatasetHeadPage onlDragDatasetHeadPage, String str, Object obj) {
        HashMap hashMap = new HashMap(5);
        for (OnlDragDatasetParam onlDragDatasetParam : this.onlDragDatasetParamDao.selectByMainId(onlDragDatasetHeadPage.getId())) {
            if (str.indexOf(onlDragDatasetParam.getParamName()) > 0) {
                hashMap.put(onlDragDatasetParam.getParamName(), onlDragDatasetParam.getParamValue());
            }
        }
        Map map = (Map) JSONObject.parseObject(JSON.toJSONString(obj), Map.class);
        if (map != null && map.size() > 0) {
//            hashMap = (Map) Stream.concat(hashMap.entrySet().stream(), map.entrySet().stream()).collect(Collectors.toMap((v0) -> {
//                return v0.getKey();
//            }, (v0) -> {
//                return v0.getValue();
//            }, (obj2, obj3) -> {
//                return org.apache.commons.lang.StringUtils.isNotBlank(obj3.toString()) ? obj3 : obj2;
//            }));
            hashMap = (HashMap) Stream.concat(hashMap.entrySet().stream(), map.entrySet().stream())
                    .collect(Collectors.toMap(
                            entry -> ((Map.Entry<String, Object>) entry).getKey(),
                            entry -> ((Map.Entry<String, Object>) entry).getValue(),
                            (oldVal, newVal) -> StringUtils.isNotBlank(newVal.toString()) ? newVal : oldVal
                    ));

        }
        return hashMap;
    }

    /* renamed from: a */
    public String m194a(OnlDragDatasetHeadPage onlDragDatasetHeadPage, Map map, String str) {
        String m215a = DataSetUtil.m215a(DataSetUtil.m229e(onlDragDatasetHeadPage.getQuerySql()), (Map<String, Object>) this.dragTokenClient.getUserInfo(str));
        HashMap hashMap = new HashMap(5);
        for (Object obj : map.keySet()) {
            String obj2 = map.get(obj).toString();
            if (OkConvertUtils.isEmptyObject((Object) obj2)) {
                obj2 = OnlDragConstant.f114v;
            }
            hashMap.put(obj.toString(), DataSetUtil.m230c(obj2, null));
        }
        return FreeMarkerUtils.m310a(m215a, hashMap);
    }
}
