package org.jeecg.modules.jmreport.desreport.service.p023a;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.sql.SQLSyntaxErrorException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import com.alibaba.fastjson2.JSONWriter;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.commons.io.FilenameUtils;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.DesformConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.AssertUtils;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.EncryptionUtil;
import org.jeecg.modules.jmreport.common.util.FileUtils;
import org.jeecg.modules.jmreport.common.util.RandomUtil;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.config.oss.JmReportUploadConfig;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDataSourceDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbParamDao;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDataSource;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDb;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbField;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbParam;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.jeecg.modules.jmreport.desreport.handlers.JimuFileUploadHandler;
import org.jeecg.modules.jmreport.desreport.model.FilesDsTable;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.render.handler.convert.ApiDataConvertAdapter;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbFieldService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbParamService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService;
import org.jeecg.modules.jmreport.desreport.service.IJmreportNoSqlService;
import org.jeecg.modules.jmreport.desreport.util.FileTypeFilter;
import org.jeecg.modules.jmreport.desreport.util.JmPageUtil;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.jeecg.modules.jmreport.desreport.util.PatternConst;
import org.jeecg.modules.jmreport.desreport.util.RestTemplateUtils;
import org.jeecg.modules.jmreport.desreport.util.SqlFiledResolutionUtils;
import org.jeecg.modules.jmreport.dyndb.JmreportDynamicDbUtil;
import org.jeecg.modules.jmreport.dyndb.JmreportDataSourceCachePool;
import org.jeecg.modules.jmreport.dyndb.p024vo.JmreportDynamicDataSourceVo;
import org.jeecg.modules.jmreport.dyndb.util.JmreportSqlUtils;
import org.jeecgframework.minidao.pojo.MiniDaoPage;
import org.jeecgframework.minidao.util.MiniDaoUtil;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Lazy;
import org.springframework.jdbc.UncategorizedSQLException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.multipart.MultipartFile;

/* compiled from: JmReportDbServiceImpl.java */
@Service("jmReportDbServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.k */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/k.class */
public class JmReportDbServiceImpl implements IJmReportDbService {

    /* renamed from: a */
    private static final Logger f636a = LoggerFactory.getLogger(JmReportDbServiceImpl.class);

    @Autowired
    private IJmReportDbParamService jmReportParamService;

    @Autowired
    private IJmReportDbFieldService reportDbFieldService;

    @Autowired
    private IJmReportDbSourceService jmReportDbSourceService;

    @Autowired
    private JmreportDynamicDbUtil jmreportDynamicDbUtil;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private JimuReportDbDao reportDbDao;

    @Autowired
    private JimuReportDbParamDao dbParamDao;

    @Autowired
    private IJimuReportService jimuReportService;

    @Autowired(required = false)
    @Lazy
    private IJmreportNoSqlService jmreportNoSqlService;

    @Autowired
    private JimuReportDataSourceDao jimuReportDataSourceDao;

    @Value("${jeecg.jmreport.apiBasePath:}")
    private String apiBasePath;

    @Autowired
    private JmReportBaseConfig reportBaseConfig;

    @Autowired
    JimuFileUploadHandler jimuFileUploadHandler;

    @Autowired
    private JmReportUploadConfig jmReportUploadConfig;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    @Transactional(rollbackFor = {Exception.class})
    public JmReportDb saveDb(JmReportDb reportDb) throws Exception {
        if (String.valueOf(1).equals(reportDb.getIsPage())) {
            this.reportDbDao.selectList(reportDb.getJimuReportId()).forEach(jmReportDb -> {
                jmReportDb.setIsPage("0");
                if (OkConvertUtils.isEmpty(jmReportDb.getDbSource())) {
                    jmReportDb.setDbSource(JmConst.STRING_EMPTY);
                }
                m1059a(jmReportDb);
            });
        }
        if ("0".equals(reportDb.getDbType()) || JmConst.REPORT_DB_FILES.equals(reportDb.getDbType())) {
            String dbSource = reportDb.getDbSource();
            if (OkConvertUtils.isNotEmpty(dbSource)) {
                JmReportDataSource byId = this.jmReportDbSourceService.getById(dbSource);
                if (byId != null) {
                    reportDb.setDbSourceType(MiniDaoUtil.getDbType(byId.getDbUrl()));
                }
                if (OkConvertUtils.isEmpty(reportDb.getDbSourceType())) {
                    reportDb.setDbSourceType(this.jmReportDbSourceService.getByDbKey(dbSource).getDbType());
                }
            } else {
                reportDb.setDbSourceType(CommonUtils.getDatabaseType());
                reportDb.setDbSource(JmConst.STRING_EMPTY);
            }
        }
        m1059a(reportDb);
        if (OkConvertUtils.isNotEmpty(reportDb.getJimuSharedSourceId())) {
            JmReportDb jmReportDb2 = this.reportDbDao.get(reportDb.getJimuSharedSourceId());
            String dbCode = jmReportDb2.getDbCode();
            BeanUtils.copyProperties(jmReportDb2, reportDb);
            reportDb.setDbCode(dbCode);
            return reportDb;
        }
        String id = reportDb.getId();
        this.reportDbFieldService.deleteByReportId(id);
        List<JmReportDbField> fieldList = reportDb.getFieldList();
        if (JmReportUtil.isListNotEmpty(fieldList)) {
            Iterator<JmReportDbField> it = fieldList.iterator();
            while (it.hasNext()) {
                it.next().setJimuReportDbId(id);
            }
            this.reportDbFieldService.saveOrUpdateBatch(fieldList);
        }
        this.jmReportParamService.deleteByReportId(id);
        List<JmReportDbParam> paramList = reportDb.getParamList();
        if (JmReportUtil.isListNotEmpty(paramList)) {
            for (JmReportDbParam jmReportDbParam : paramList) {
                jmReportDbParam.setJimuReportHeadId(id);
                if (jmReportDbParam.getSearchFlag() == null) {
                    jmReportDbParam.setSearchFlag(0);
                }
            }
            this.jmReportParamService.saveOrUpdateBatch(paramList);
        }
        return reportDb;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public List<List<Map>> fieldTree(String reportId) {
        JmReportDb jmReportDb;
        ArrayList arrayList = new ArrayList();
        new JmReportDb();
        List<JmReportDb> selectList = this.reportDbDao.selectList(reportId);
        if (JmReportUtil.isListNotEmpty(selectList)) {
            for (JmReportDb jmReportDb2 : selectList) {
                String dbCode = jmReportDb2.getDbCode();
                if ("4".equals(jmReportDb2.getDbType()) && OkConvertUtils.isNotEmpty(jmReportDb2.getJimuSharedSourceId()) && null != (jmReportDb = this.reportDbDao.get(jmReportDb2.getJimuSharedSourceId()))) {
                    BeanUtils.copyProperties(jmReportDb, jmReportDb2);
                    jmReportDb2.setDbCode(dbCode);
                    jmReportDb2.setIzSharedSource(1);
                }
                ArrayList arrayList2 = new ArrayList();
                HashMap hashMap = new HashMap(5);
                hashMap.put("dbId", jmReportDb2.getId());
                hashMap.put("expand", true);
                hashMap.put("title", jmReportDb2.getDbChName());
                hashMap.put(DesformConstant.CODE, jmReportDb2.getDbCode());
                hashMap.put("type", jmReportDb2.getDbType());
                hashMap.put("isList", jmReportDb2.getIsList());
                hashMap.put("izSharedSource", jmReportDb2.getIzSharedSource());
                List<JmReportDbField> byDbId = this.reportDbFieldService.getByDbId(jmReportDb2.getId());
                ArrayList arrayList3 = new ArrayList();
                if (JmReportUtil.isListNotEmpty(byDbId)) {
                    for (JmReportDbField jmReportDbField : byDbId) {
                        HashMap hashMap2 = new HashMap(5);
                        hashMap2.put("expand", true);
                        if (jmReportDbField.getFieldName().equals(jmReportDbField.getFieldText())) {
                            hashMap2.put("title", jmReportDbField.getFieldName());
                            hashMap2.put(JmConst.FIELD_TEXT, jmReportDbField.getFieldName());
                        } else {
                            hashMap2.put("title", jmReportDbField.getFieldName());
                            hashMap2.put(JmConst.FIELD_TEXT, jmReportDbField.getFieldText());
                        }
                        arrayList3.add(hashMap2);
                    }
                }
                hashMap.put(DesformConstant.CHILDREN, arrayList3);
                arrayList2.add(hashMap);
                arrayList.add(arrayList2);
            }
        }
        return arrayList;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public boolean queryIsPage(String reportId, String dbCode) {
        boolean z = false;
        if (this.reportDbDao.getCountByReportId(reportId, dbCode) > 0) {
            z = true;
        }
        return z;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Map<String, Object> executeSelectApi(String api, String method, String token, String apiConvert, String paramArray) {
        Object parse;
        HashMap hashMap = new HashMap(5);
        if (OkConvertUtils.isNotEmpty(paramArray)) {
            api = m1058a((Object) paramArray, api);
        }
        if (api.contains("token")) {
            for (String str : api.substring(api.indexOf("token"), api.length()).split(JmConst.ALSO)) {
                String[] split = str.split("=");
                if (split.length > 1 && split[0].equals("token")) {
                    split[1] = split[1].replace("'", JmConst.STRING_EMPTY).replace("'", JmConst.STRING_EMPTY);
                    split[1] = split[1].replaceAll("\"", JmConst.STRING_EMPTY);
                    if (OkConvertUtils.isNotEmpty(split[1])) {
                        token = split[1];
                    }
                }
            }
        }
        JSONObject m1056a = m1056a(api, method, token);
        ArrayList arrayList = new ArrayList();
        if (m1056a != null && !JmConst.STRING_EMPTY.equals(m1056a)) {
            String str2 = new String();
            if (OkConvertUtils.isEmpty(apiConvert)) {
                Object obj = m1056a.get(JmConst.JSON_DATA);
                if (null != obj) {
                    str2 = JSON.toJSONString(obj, JSONWriter.Feature.WriteMapNullValue);
                }
                parse = JSON.parse(str2);
            } else {
                Object bean = JimuSpringContextUtils.getBean(apiConvert);
                if (bean != null && (bean instanceof ApiDataConvertAdapter)) {
                    str2 = String.valueOf(((ApiDataConvertAdapter) bean).getData(RegexMatches.m810e(JSON.toJSONString(m1056a, JSONWriter.Feature.WriteMapNullValue))));
                    parse = JSONObject.parse(str2);
                } else {
                    throw new JimuReportException("api转换器不识别!");
                }
            }
            LinkedHashMap linkedHashMap = new LinkedHashMap(5);
            if (parse instanceof JSONObject) {
                JSONObject parseObject = JSON.parseObject(str2);
                for (String str3 : parseObject.keySet()) {
                    linkedHashMap.put(str3, parseObject.get(str3));
                }
                arrayList.add(linkedHashMap);
            } else if (parse instanceof JSONArray) {
                JSONArray jSONArray = (JSONArray) JSONArray.parse(str2);
                if (jSONArray.size() > 0) {
                    JSONObject jSONObject = jSONArray.getJSONObject(0);
                    for (String str4 : jSONObject.keySet()) {
                        linkedHashMap.put(str4, jSONObject.get(str4));
                    }
                    arrayList.add(linkedHashMap);
                }
            }
        }
        hashMap.put(JmConst.JSON_RECORDS, arrayList);
        return hashMap;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Map loadDbData(String dbId, String reportId) {
        JmReportDb dbCodeByReportDbIdAndShareSourceId;
        HashMap hashMap = new HashMap(5);
        JmReportDb jmReportDb = this.reportDbDao.get(dbId);
        if (jmReportDb == null) {
            return hashMap;
        }
        if (JmConst.IS_SHARED_SOURCE.equals(jmReportDb.getIzSharedSource()) && null != (dbCodeByReportDbIdAndShareSourceId = this.reportDbDao.getDbCodeByReportDbIdAndShareSourceId(reportId, dbId))) {
            jmReportDb.setId(dbCodeByReportDbIdAndShareSourceId.getId());
            jmReportDb.setDbCode(dbCodeByReportDbIdAndShareSourceId.getDbCode());
            jmReportDb.setIsPage(dbCodeByReportDbIdAndShareSourceId.getIsPage());
            jmReportDb.setJimuSharedSourceId(dbCodeByReportDbIdAndShareSourceId.getJimuSharedSourceId());
        }
        List<JmReportDbField> byDbId = this.reportDbFieldService.getByDbId(dbId);
        List<JmReportDbParam> list = this.jmReportParamService.list(dbId);
        hashMap.put("dbId", jmReportDb.getId());
        hashMap.put("reportDb", jmReportDb);
        hashMap.put("fieldList", byDbId);
        hashMap.put("paramList", list);
        return hashMap;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public List<JmReportDataSource> initDataSource(String createBy, String tenantId) {
        return this.jmReportDbSourceService.querySourceList(createBy, tenantId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public void saveDbSource(JmReportDataSource sysDataSource) {
        this.jmReportDbSourceService.saveOrUpdate(sysDataSource);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public boolean querySourceCode(JmReportDataSource sysDataSource) {
        boolean z = false;
        if (OkConvertUtils.isNotEmpty(sysDataSource.getId())) {
            JmReportDataSource selectById = this.jmReportDbSourceService.selectById(sysDataSource.getId());
            if (selectById.getCode() != null) {
                if (!selectById.getCode().equals(sysDataSource.getCode())) {
                    if (this.jmReportDbSourceService.excelQueryCode(sysDataSource.getCode()).intValue() == 0) {
                        z = true;
                    }
                } else {
                    z = true;
                }
            } else if (this.jmReportDbSourceService.excelQueryCode(sysDataSource.getCode()).intValue() == 0) {
                z = true;
            }
        } else if (this.jmReportDbSourceService.excelQueryCode(sysDataSource.getCode()).intValue() == 0) {
            z = true;
        }
        return z;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public void delDataSource(JmReportDataSource sysDataSource) {
        this.jmReportDbSourceService.removeById(sysDataSource.getId());
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public List<Map<String, Object>> qurestechSql(JmReportDb jmReportDb, JSONObject paramObject) throws Exception {
        if (jmReportDb == null) {
            return null;
        }
        jmReportDb.getDbDynSql();
        List<JmReportDbParam> list = this.dbParamDao.list(jmReportDb.getId());
        JSONObject jSONObject = new JSONObject();
        for (JmReportDbParam jmReportDbParam : list) {
            if (OkConvertUtils.isNotEmpty(jmReportDbParam.getParamValue())) {
                jSONObject.put(jmReportDbParam.getParamName(), jmReportDbParam.getParamValue());
            }
        }
        JSONObject jSONObject2 = JmReportUtil.m1197a(jmReportDb, paramObject).get(JmConst.SHARED_QUERY_PARAM);
        jSONObject.putAll(paramObject);
        HashMap hashMap = new HashMap();
        String dbSource = jmReportDb.getDbSource();
        String str = CommonConstant.JDBC;
        if (OkConvertUtils.isEmpty(dbSource)) {
            str = CommonConstant.MINIDAO;
        }
        String dbSql = this.jimuReportService.getDbSql(jmReportDb, jSONObject, jSONObject2, new ArrayList(), JmConst.STRING_EMPTY, hashMap, str);
        String m1178f = JmReportUtil.wrapSqlCall(dbSql);
        if (OkConvertUtils.isNotEmpty(m1178f)) {
            return this.jmreportDynamicDbUtil.m1357c(dbSource, m1178f, (Map<String, Object>) hashMap);
        }
        if (this.jmReportDbSourceService.isNoSql(dbSource)) {
            return this.jmreportNoSqlService.findList(dbSql, dbSource);
        }
        if (OkConvertUtils.isEmpty(jmReportDb.getDbSource())) {
            return this.reportDbDao.selectListBySql(dbSql, hashMap);
        }
        return this.jmreportDynamicDbUtil.m1351b(jmReportDb.getDbSource(), dbSql, (Map<String, Object>) hashMap);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public List<Map> parseData(Map<String, Object> map, String api) {
        ArrayList arrayList = new ArrayList();
        ArrayList arrayList2 = (ArrayList) map.get(JmConst.JSON_RECORDS);
        JSONObject jSONObject = null;
        if (OkConvertUtils.isNotEmpty(api)) {
            jSONObject = m1060a(api);
        }
        if (arrayList2 != null && arrayList2.size() >= 1) {
            Integer num = 1;
            Iterator it = ((LinkedHashMap) arrayList2.get(0)).entrySet().iterator();
            while (it.hasNext()) {
                String str = (String) ((Map.Entry) it.next()).getKey();
                LinkedHashMap linkedHashMap = new LinkedHashMap();
                linkedHashMap.put(JmConst.FIELD_NAME, str);
                if (null != jSONObject && jSONObject.containsKey(str)) {
                    linkedHashMap.put(JmConst.FIELD_TEXT, jSONObject.get(str));
                } else {
                    linkedHashMap.put(JmConst.FIELD_TEXT, str);
                }
                linkedHashMap.put(JmConst.WIDGET_TYPE, JmConst.WIDGET_TYPE_STRING);
                linkedHashMap.put("isShow", true);
                Integer num2 = num;
                num = Integer.valueOf(num.intValue() + 1);
                linkedHashMap.put(JmConst.ORDER_NUM, num2);
                arrayList.add(linkedHashMap);
            }
        }
        return arrayList;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public List<Map<String, Object>> loadDataSourceTable(String dbKey) throws Exception {
        List<Map<String, Object>> list = null;
        JmreportDynamicDataSourceVo cacheDynamicDataSourceModel = JmreportDataSourceCachePool.getCacheDynamicDataSourceModel(dbKey);
        String dbType = MiniDaoUtil.getDbType(cacheDynamicDataSourceModel.getDbUrl());
        String m1410f = JmreportSqlUtils.m1410f(cacheDynamicDataSourceModel.getDbUrl());
        if (OkConvertUtils.isNotEmpty(m1410f) && OkConvertUtils.isNotEmpty(dbType)) {
            if (dbType.toLowerCase().contains("clickhouse") || cacheDynamicDataSourceModel.getDbUrl().toLowerCase().contains("taos")) {
                list = this.jmreportDynamicDbUtil.m1360d(dbKey, m1410f, new HashMap(5));
            } else {
                list = this.jmreportDynamicDbUtil.m1351b(dbKey, m1410f, (Map<String, Object>) new HashMap(5));
            }
            if (JmreportSqlUtils.m1404b(dbType) || dbType.toLowerCase().contains("oscar") || dbType.toLowerCase().contains("hsqldb") || dbType.toLowerCase().contains("db2") || dbType.toLowerCase().contains("h2") || dbType.toLowerCase().contains("derby") || dbType.toLowerCase().contains("clickhouse")) {
                for (Map<String, Object> map : list) {
                    map.put("name", OkConvertUtils.isNotEmpty(map.get("NAME")) ? map.get("NAME") : map.get("name"));
                }
            } else if (cacheDynamicDataSourceModel.getDbUrl().toLowerCase().contains("taos")) {
                for (Map<String, Object> map2 : list) {
                    if (map2.containsKey("table_name")) {
                        map2.put("name", new String((byte[]) map2.get("table_name"), StandardCharsets.UTF_8));
                    }
                }
            } else if (JmreportSqlUtils.m1403a(dbType)) {
                for (Map<String, Object> map3 : list) {
                    map3.put("name", map3.get("Name"));
                }
            }
        }
        return list;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public List<Map<String, Object>> loadDsTableFields(String dbKey, String tableName) throws Exception {
        List<Map<String, Object>> list = null;
        JmreportDynamicDataSourceVo cacheDynamicDataSourceModel = JmreportDataSourceCachePool.getCacheDynamicDataSourceModel(dbKey);
        String dbType = MiniDaoUtil.getDbType(cacheDynamicDataSourceModel.getDbUrl());
        String m1411g = JmreportSqlUtils.m1411g(cacheDynamicDataSourceModel.getDbUrl());
        if (OkConvertUtils.isNotEmpty(m1411g) && OkConvertUtils.isNotEmpty(dbType)) {
            HashMap hashMap = new HashMap(5);
            hashMap.put("tableName", tableName);
            hashMap.put("schema", this.jmreportDynamicDbUtil.m1359b(dbKey));
            list = this.jmreportDynamicDbUtil.m1351b(dbKey, m1411g, (Map<String, Object>) hashMap);
            if (OkConvertUtils.isNotEmpty(list)) {
                list = (List) list.stream().map(map -> {
                    HashMap hashMap2 = new HashMap(5);
                    map.forEach((str, obj) -> {
                        hashMap2.put(str.toUpperCase(), obj);
                    });
                    return hashMap2;
                }).collect(Collectors.toList());
            }
        }
        return list;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Map<String, Object> loadTableData(String dbKey, String tableName, Integer pageNo, Integer pageSize, String sql, String paramArray) throws Exception {
        String sql2;
        List<Map<String, Object>> findList;
        HashMap hashMap = new HashMap(5);
        String token = this.jimuTokenClient.getToken();
        Map<String, Object> map = null;
        if (OkConvertUtils.isNotEmpty(token)) {
            map = this.jimuTokenClient.getUserInfo(token);
        }
        HashMap hashMap2 = new HashMap();
        String str = CommonConstant.JDBC;
        if (OkConvertUtils.isEmpty(dbKey)) {
            str = CommonConstant.MINIDAO;
        }
        boolean isNoSql = this.jmReportDbSourceService.isNoSql(dbKey);
        if (OkConvertUtils.isNotEmpty(paramArray)) {
            sql2 = JmReportUtil.processSqlWithParams(sql, map, JSONArray.parseArray(paramArray), hashMap2, str, Boolean.valueOf(isNoSql));
        } else {
            sql2 = JmReportUtil.processSqlWithParams(sql, map, null, hashMap2, str, Boolean.valueOf(isNoSql));
        }
        String m1178f = JmReportUtil.wrapSqlCall(sql2);
        if (OkConvertUtils.isNotEmpty(m1178f)) {
            hashMap.put(JmConst.JSON_RECORDS, JmReportUtil.convertListMap(this.jmreportDynamicDbUtil.m1357c(dbKey, m1178f, (Map<String, Object>) hashMap2)));
        } else if (this.jmReportDbSourceService.isNoSql(dbKey)) {
            if (RegexMatches.m817i(sql2)) {
                findList = this.jmreportNoSqlService.findListByCalcite(dbKey, MiniDaoUtil.createPageSql("jdbc:mysql:", sql2, pageNo.intValue(), pageSize.intValue()), hashMap2);
            } else {
                findList = this.jmreportNoSqlService.findList(sql2, dbKey);
            }
            hashMap.put(JmConst.JSON_RECORDS, JmReportUtil.convertListMap(findList));
        } else if (this.jmReportDbSourceService.isFileDataSource(dbKey)) {
            hashMap.put(JmConst.JSON_RECORDS, JmReportUtil.convertListMap(this.jmreportNoSqlService.findListByCalcite(dbKey, MiniDaoUtil.createPageSql("jdbc:mysql:", sql2, pageNo.intValue(), pageSize.intValue()), hashMap2)));
        } else if (OkConvertUtils.isNotEmpty(dbKey)) {
            hashMap.put(JmConst.JSON_RECORDS, JmReportUtil.convertListMap(this.jmreportDynamicDbUtil.m1351b(dbKey, MiniDaoUtil.createPageSql(JmreportDataSourceCachePool.getCacheDynamicDataSourceModel(dbKey).getDbUrl(), sql2, pageNo.intValue(), pageSize.intValue()), (Map<String, Object>) hashMap2)));
        } else {
            MiniDaoPage<Map<String, Object>> selectPageBySql = this.reportDbDao.selectPageBySql(sql2, pageNo.intValue(), pageSize.intValue(), hashMap2);
            hashMap.put(JmConst.JSON_TOTAL, Integer.valueOf(selectPageBySql.getTotal()));
            hashMap.put(JmConst.JSON_RECORDS, JmReportUtil.convertListMap((List<Map<String, Object>>) selectPageBySql.getResults()));
        }
        return hashMap;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    @Transactional(rollbackFor = {Exception.class})
    public void delDbData(String dbId) {
        JmReportDb byId = getById(dbId);
        this.reportDbDao.deleteById(dbId);
        this.reportDbFieldService.deleteByReportId(dbId);
        this.jmReportParamService.deleteByReportId(dbId);
        if (JmConst.REPORT_DB_SLG_FILES.equals(byId.getDbType())) {
            deleteFilesDsFile(byId.getJimuReportId(), byId.getDbTableName());
        }
    }

    /* renamed from: a */
    private JSONObject m1056a(String str, String str2, String str3) {
        String m1163a;
        String m1193j = JmReportUtil.getFullUrl(JmReportUtil.replaceDomainUrl(str, this.jimuTokenClient.getUserInfo(str3), this.apiBasePath));
        if (m1193j.contains("'")) {
            m1193j = m1193j.replace("'", JmConst.STRING_EMPTY);
        }
        new String();
        try {
            if ("0".equals(str2)) {
                m1163a = JmReportUtil.getApiResponse(m1193j, str3);
            } else {
                m1163a = JmReportUtil.postJsonResponse(m1193j, str3, JmReportUtil.parseUrlParams(m1193j));
            }
            return JSONObject.parseObject(m1163a);
        } catch (JimuReportException e) {
            throw e;
        } catch (ResourceAccessException e2) {
            f636a.warn("连接超时:" + e2.getMessage(), e2);
            throw new JimuReportException("api连接超时，请重试！");
        } catch (Exception e3) {
            e3.printStackTrace();
            return null;
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Map<String, Object> parseReportSql(String sql, String dbKey, Object paramArray, String type, String[] roles) throws Exception {
        String sql2;
        List<Map<String, Object>> m1319a;
        HashMap hashMap = new HashMap(5);
        new ArrayList();
        String token = this.jimuTokenClient.getToken();
        Map<String, Object> map = null;
        if (OkConvertUtils.isNotEmpty(token)) {
            map = this.jimuTokenClient.getUserInfo(token);
        }
        HashMap hashMap2 = new HashMap();
        String str = CommonConstant.JDBC;
        if (OkConvertUtils.isEmpty(dbKey)) {
            str = CommonConstant.MINIDAO;
        }
        boolean isNoSql = this.jmReportDbSourceService.isNoSql(dbKey);
        if (OkConvertUtils.isNotEmpty(paramArray)) {
            sql2 = JmReportUtil.processSqlWithParams(sql, map, JSONArray.parseArray(paramArray.toString()), hashMap2, str, Boolean.valueOf(isNoSql));
        } else {
            sql2 = JmReportUtil.processSqlWithParams(sql, map, null, hashMap2, str, Boolean.valueOf(isNoSql));
        }
        List<String> m1156b = JmReportUtil.extractDollarPlaceholders(sql2);
        String m1178f = JmReportUtil.wrapSqlCall(sql2);
        if (OkConvertUtils.isNotEmpty(m1178f)) {
            m1319a = this.jmreportDynamicDbUtil.m1357c(dbKey, m1178f, (Map<String, Object>) hashMap2);
            if (OkConvertUtils.isEmpty(m1319a)) {
                throw new JimuReportException(1001, "数据为空");
            }
        } else if (this.jmReportDbSourceService.isNoSql(dbKey)) {
            if (RegexMatches.m817i(sql2)) {
                m1319a = this.jmreportNoSqlService.findListByCalcite(dbKey, MiniDaoUtil.createPageSql("jdbc:mysql:", sql2, 1, 1), hashMap2);
            } else {
                try {
                    m1319a = this.jmreportNoSqlService.findList(sql2, dbKey);
                } catch (Exception e) {
                    throw new JimuReportException(1001, e.getMessage());
                }
            }
        } else if (this.jmReportDbSourceService.isFileDataSource(dbKey)) {
            try {
                m1319a = this.jmreportNoSqlService.findListByCalcite(dbKey, MiniDaoUtil.createPageSql("jdbc:mysql:", sql2, 1, 1), hashMap2);
            } catch (Exception e2) {
                m1057a(e2.getCause(), e2);
                try {
                    m1319a = SqlFiledResolutionUtils.m1319a(sql2);
                } catch (Exception e3) {
                    f636a.warn(e3.getMessage());
                    throw new JimuReportException("解析失败");
                }
            }
            if (OkConvertUtils.isEmpty(m1319a)) {
                m1319a = SqlFiledResolutionUtils.m1319a(sql2);
            }
        } else {
            boolean booleanValue = this.reportBaseConfig.getFirewall() != null ? this.reportBaseConfig.getFirewall().getDataSourceSafe().booleanValue() : false;
            boolean m251a = CommonUtils.hasCommonElements(roles, JmConst.ALLOW_DEV_SQL_ROLES);
            boolean booleanValue2 = this.reportBaseConfig.getEnableQueryAll().booleanValue();
            if (booleanValue2 && OkConvertUtils.isEmpty(dbKey)) {
                booleanValue2 = false;
            }
            if (booleanValue && !m251a && !booleanValue2) {
                if (PatternConst.f676i.matcher(sql2.toUpperCase()).find()) {
                    throw new JimuReportException(1001, "安全模式下不支持select * 开头的SQL语句解析！");
                }
                m1319a = SqlFiledResolutionUtils.m1319a(sql2);
            } else {
                try {
                    if (OkConvertUtils.isEmpty(dbKey)) {
                        try {
                            m1319a = this.reportDbDao.selectPageBySql(sql2, 1, 1, hashMap2).getResults();
                        } catch (Exception e4) {
                            m1057a(e4.getCause(), e4);
                            m1319a = SqlFiledResolutionUtils.m1319a(sql2);
                        }
                        if (OkConvertUtils.isEmpty(m1319a)) {
                            m1319a = SqlFiledResolutionUtils.m1319a(sql2);
                        }
                    } else {
                        try {
                            try {
                                m1319a = this.jmreportDynamicDbUtil.m1351b(dbKey, MiniDaoUtil.createPageSql(JmreportDataSourceCachePool.getCacheDynamicDataSourceModel(dbKey).getDbUrl(), sql2, 1, 1), (Map<String, Object>) hashMap2);
                            } catch (Exception e5) {
                                if (e5 instanceof JimuReportException) {
                                    throw new JimuReportException(1001, "解析失败：" + e5.getMessage());
                                }
                                if ("0".equals(type)) {
                                    f636a.warn(e5.getMessage());
                                    hashMap.put(JmConst.STR_MESSAGE, "解析失败");
                                    return hashMap;
                                }
                                if (e5.getMessage().contains(JmConst.BAD_SQL_GRAMMAR)) {
                                    throw new JimuReportException("SQL语法错误！");
                                }
                                throw new JimuReportException(e5);
                            }
                        } catch (Exception e6) {
                            m1057a(e6.getCause(), e6);
                            try {
                                m1319a = SqlFiledResolutionUtils.m1319a(sql2);
                            } catch (Exception e7) {
                                f636a.warn(e7.getMessage());
                                throw new JimuReportException("解析失败");
                            }
                        }
                        if (OkConvertUtils.isEmpty(m1319a)) {
                            m1319a = SqlFiledResolutionUtils.m1319a(sql2);
                        }
                    }
                } catch (Exception e8) {
                    if (e8 instanceof JimuReportException) {
                        throw new JimuReportException(1001, "解析失败：" + e8.getMessage());
                    }
                    Throwable cause = e8.getCause();
                    if ("0".equals(type)) {
                        f636a.warn(e8.getMessage());
                        hashMap.put(JmConst.STR_MESSAGE, "解析失败");
                        return hashMap;
                    }
                    if (cause instanceof SQLSyntaxErrorException) {
                        throw new JimuReportException(e8.getMessage());
                    }
                    if (e8 instanceof UncategorizedSQLException) {
                        throw new JimuReportException("SQL语法错误！");
                    }
                    throw new JimuReportException(e8);
                }
            }
        }
        if (m1319a != null && m1319a.size() > 0) {
            ArrayList arrayList = new ArrayList();
            int i = 1;
            Iterator<Map.Entry<String, Object>> it = m1319a.get(0).entrySet().iterator();
            while (it.hasNext()) {
                String lowerCase = it.next().getKey().toLowerCase();
                LinkedHashMap linkedHashMap = new LinkedHashMap();
                linkedHashMap.put(JmConst.FIELD_NAME, lowerCase);
                linkedHashMap.put(JmConst.FIELD_TEXT, lowerCase);
                linkedHashMap.put(JmConst.WIDGET_TYPE, JmConst.WIDGET_TYPE_STRING);
                int i2 = i;
                i++;
                linkedHashMap.put(JmConst.ORDER_NUM, Integer.valueOf(i2));
                arrayList.add(linkedHashMap);
            }
            hashMap.put("fieldList", arrayList);
            hashMap.put("paramList", m1156b);
        }
        return hashMap;
    }

    /* renamed from: a */
    private static void m1057a(Throwable th, Exception exc) {
        if (th instanceof SQLSyntaxErrorException) {
            throw new JimuReportException(exc.getMessage());
        }
        if ((exc instanceof UncategorizedSQLException) || exc.getMessage().contains(JmConst.BAD_SQL_GRAMMAR)) {
            throw new JimuReportException("SQL语法错误！");
        }
        throw new JimuReportException(exc.getMessage());
    }

    /* renamed from: a */
    private String m1058a(Object obj, String str) {
        JSONArray parseArray = JSONArray.parseArray(String.valueOf(obj));
        new HashMap(5);
        for (int i = 0; i < parseArray.size(); i++) {
            JSONObject jSONObject = parseArray.getJSONObject(i);
            Object obj2 = jSONObject.get(JmConst.PARAM_NAME);
            Object obj3 = jSONObject.get(JmConst.PARAM_VALUE);
            if (OkConvertUtils.isNotEmpty(obj2) && OkConvertUtils.isNotEmpty(obj3)) {
                str = str.replace(ExpConstant.DOLLAR_PLACEHOLDER + obj2 + "}", String.valueOf(obj3)).replace("'${" + obj2 + "}'", String.valueOf(obj3));
            }
            if (OkConvertUtils.isNotEmpty(obj2) && OkConvertUtils.isNotEmpty(obj3)) {
                str = str.replace(String.valueOf(obj3), ExpressUtil.evaluateExpression(String.valueOf(obj3), (Map<String, Object>) null));
            }
        }
        return str;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Result addDataSource(JmReportDataSource dataSource, HttpServletRequest request) {
        this.jimuTokenClient.getUsername(request);
        dataSource.setDbPassword(EncryptionUtil.encryptPassword(dataSource.getDbPassword()));
        dataSource.setConnectTimes(0);
        saveDbSource(dataSource);
        JmreportDataSourceCachePool.m1338b(dataSource.getId());
        return Result.OK("操作成功！", true);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public List<Map<String, Object>> queryTableName(String key, String tableName) throws Exception {
        ArrayList arrayList = new ArrayList();
        List<Map<String, Object>> loadDataSourceTable = loadDataSourceTable(key);
        if (OkConvertUtils.isEmpty(tableName)) {
            return loadDataSourceTable;
        }
        Pattern compile = Pattern.compile(tableName.toLowerCase());
        for (Map<String, Object> map : loadDataSourceTable) {
            Map<String, Object> hashMap = new HashMap(5);
            if (compile.matcher(String.valueOf(map.get("name")).toLowerCase()).find()) {
                hashMap = map;
                hashMap.put("name", map.get("name"));
            }
            if (hashMap.size() > 0 && null != hashMap) {
                arrayList.add(hashMap);
            }
        }
        return arrayList;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public void updateById(JmReportDb reportDb) {
        this.reportDbDao.update(reportDb);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public JmReportDb getById(String apiSelectId) {
        return this.reportDbDao.get(apiSelectId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public int getCount(String reportId, String code) {
        return this.reportDbDao.getCount(reportId, code);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public List<JmReportDb> getListReportDb(String reportId) {
        return this.reportDbDao.selectList(reportId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public JmPage<JmReportDataSource> getDataSourceByPages(String userName, Integer pageNo, Integer pageSize) {
        JmReportDataSource jmReportDataSource = new JmReportDataSource();
        jmReportDataSource.setCreateBy(userName);
        jmReportDataSource.setWithoutDbType(JmConst.DATA_SOURCE_DB_TYPE_FILES);
        if (JmConst.SAAS_MODE_TENANT.equals(this.reportBaseConfig.getSaasMode())) {
            jmReportDataSource.setTenantId(OkConvertUtils.getString(this.jimuTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT));
        }
//        return C0120g.m1144a(this.jimuReportDataSourceDao.getAll(jmReportDataSource, pageNo.intValue(), pageSize.intValue()));
        return (JmPage<JmReportDataSource>) JmPageUtil.convertToJmPage(this.jimuReportDataSourceDao.getAll(jmReportDataSource, pageNo.intValue(), pageSize.intValue()));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Integer getDbCount() {
        return this.reportDbDao.getDbCount();
    }

    /* renamed from: a */
    public void m1059a(JmReportDb jmReportDb) {
        if (OkConvertUtils.isNotEmpty(jmReportDb.getId())) {
            if (OkConvertUtils.isNotEmpty(jmReportDb.getJimuSharedSourceId())) {
                JmReportDb jmReportDb2 = new JmReportDb();
                jmReportDb2.setIsPage(jmReportDb.getIsPage());
                jmReportDb2.setId(jmReportDb.getId());
                this.reportDbDao.update(jmReportDb2);
                return;
            }
            this.reportDbDao.update(jmReportDb);
            return;
        }
        jmReportDb.setId(String.valueOf(SnowflakeIdWorker.generateId()));
        this.reportDbDao.insert(jmReportDb);
    }

    /* renamed from: a */
    private JSONObject m1060a(String str) {
        Object obj;
        if (!DesformConstant.PATTERN_COMPLIE.matcher(str).find()) {
            return null;
        }
        JSONObject jSONObject = new JSONObject();
        String substring = str.substring(0, str.indexOf("/desform/api/data/"));
        String replace = str.replace(substring, JmConst.STRING_EMPTY).replace("/desform/api/data/", JmConst.STRING_EMPTY).replace("/queryById", JmConst.STRING_EMPTY);
        if (OkConvertUtils.isNotEmpty(replace)) {
            String str2 = substring + DesformConstant.DESFORM_API_FIELDS + replace + DesformConstant.SUB_TABLE + true;
            HashMap hashMap = new HashMap();
            hashMap.put("X-Access-Token", this.jimuTokenClient.getToken());
            String str3 = (String) RestTemplateUtils.m1278a(str2, (Map<String, String>) hashMap, String.class, new Object[0]).getBody();
            if (OkConvertUtils.isNotEmpty(str3)) {
                JSONObject parseObject = JSONObject.parseObject(str3);
                if (200 == parseObject.getInteger(DesformConstant.CODE).intValue() && null != (obj = parseObject.getJSONObject(DesformConstant.RESULT).get(DesformConstant.FIELDS))) {
                    JSONArray parseArray = JSONArray.parseArray(obj.toString());
                    for (int i = 0; i < parseArray.size(); i++) {
                        jSONObject.put(parseArray.getJSONObject(i).getString(DesformConstant.MODEL), parseArray.getJSONObject(i).getString("name"));
                    }
                }
            }
        }
        return jSONObject;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public JmPage<JmReportDb> getJmReportSharedDbPageList(Integer pageNo, Integer pageSize, String name) {
        if (OkConvertUtils.isNotEmpty(name)) {
            name = "%" + name + "%";
        }
//        return C0120g.m1144a(this.reportDbDao.getJmReportSharedDbPageList(name, pageNo, pageSize));
        return (JmPage<JmReportDb>) JmPageUtil.convertToJmPage(this.reportDbDao.getJmReportSharedDbPageList(name, pageNo, pageSize));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public void linkJmReportShareDb(JmReportDb jmReportDb) {
        String jimuReportId = jmReportDb.getJimuReportId();
        String jimuSharedSourceId = jmReportDb.getJimuSharedSourceId();
        if (this.reportDbDao.getCountByReportIdAndDbId(jimuReportId, jimuSharedSourceId).longValue() > 0) {
            throw new JimuReportException("已存在共享数据集！");
        }
        JmReportDb dbDataByShareReportId = this.reportDbDao.getDbDataByShareReportId(jimuSharedSourceId);
        if (null == dbDataByShareReportId) {
            throw new JimuReportException("未找到共享数据集！");
        }
        String dbCode = dbDataByShareReportId.getDbCode();
        if (this.reportDbDao.getCount(jimuReportId, dbCode) > 0) {
            dbCode = dbCode + RandomUtil.getInstance().generateRandomStringWithType(4, 1);
        }
        JmReportDb jmReportDb2 = new JmReportDb();
        BeanUtils.copyProperties(dbDataByShareReportId, jmReportDb2);
        jmReportDb2.setId(SnowflakeIdWorker.generateId().toString());
        jmReportDb2.setDbCode(dbCode);
        jmReportDb2.setJimuReportId(jmReportDb.getJimuReportId());
        jmReportDb2.setDbType("4");
        jmReportDb2.setJimuSharedSourceId(jimuSharedSourceId);
        this.reportDbDao.insert(jmReportDb2);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public void unlinkDbByReportIdAndDbId(JmReportDb jmReportDb) {
        String jimuReportId = jmReportDb.getJimuReportId();
        String jimuSharedSourceId = jmReportDb.getJimuSharedSourceId();
        if (OkConvertUtils.isNotEmpty(jimuReportId) && OkConvertUtils.isNotEmpty(jimuSharedSourceId)) {
            this.reportDbDao.unlinkDbByReportIdAndDbId(jimuReportId, jimuSharedSourceId);
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    @Transactional(rollbackFor = {Exception.class})
    public void delShareDbByDbId(JmReportDb jmReportDb) {
        String id = jmReportDb.getId();
        if (this.reportDbDao.getCountByReportShareSourceId(id).longValue() > 0) {
            throw new JimuReportException("该共享数据集下存在报表引用，无法删除！");
        }
        this.reportDbDao.deleteById(id);
        this.reportDbFieldService.deleteByReportId(id);
        this.jmReportParamService.deleteByReportId(id);
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v87, types: [java.util.List] */
    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Result<?> addFilesDsTable(String reportId, MultipartFile multipartFile, boolean isSingle) {
        String str;
        String str2;
        Result<JmReportDataSource> result = new Result<>();
        File file = null;
        try {
        } catch (Exception e) {
            if (null != file) {
                FileUtils.deleteRecursively(file);
            }
            result.setSuccess(false);
            result.setMessage(JmConst.STRING_EMPTY);
            f636a.error(e.getMessage(), e);
            if (e instanceof JimuReportException) {
                throw ((JimuReportException) e);
            }
        }
        if (OkConvertUtils.isEmpty(multipartFile)) {
            return Result.error("请上传文件");
        }
        try {
            FileTypeFilter.validateFileType(multipartFile);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
        if (OkConvertUtils.isEmpty(reportId)) {
            reportId = "shared";
        }
        String str3 = "filesDataSet" + File.separator + reportId;
        String m645a = this.jimuFileUploadHandler.uploadFile(multipartFile, str3, JimuFileUploadHandler.NamesakeStrategy.RENAME_COUNT);
        file = new File(this.jmReportUploadConfig.getPath().getUpload() + File.separator + m645a);
        ArrayList arrayList = new ArrayList();
        String name = FilenameUtils.getName(m645a);
        String extension = FilenameUtils.getExtension(m645a);
        String baseName = FilenameUtils.getBaseName(m645a);
        if ("xls".equals(extension) || "xlsx".equals(extension)) {
            Workbook create = null;
            try {
                create = WorkbookFactory.create(file);
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
            Throwable th = null;
            for (int i = 0; i < create.getNumberOfSheets(); i++) {
                try {
                    try {
                        Sheet sheetAt = create.getSheetAt(i);
                        if (!OkConvertUtils.isEmpty(sheetAt)) {
                            String sheetName = sheetAt.getSheetName();
                            if (baseName.contains(CommonConstant.UNDERSCORE)) {
                                String[] split = baseName.split(CommonConstant.UNDERSCORE);
                                str = sheetName + CommonConstant.UNDERSCORE + split[split.length - 1];
                            } else {
                                str = sheetName + CommonConstant.UNDERSCORE + baseName;
                            }
                            arrayList.add(m1061a(str + "_excel", name));
                        }
                    } finally {
                    }
                } finally {
                }
            }
            if (create != null) {
                if (0 != 0) {
                    try {
                        create.close();
                    } catch (Throwable th2) {
                        th.addSuppressed(th2);
                    }
                } else {
                    try {
                        create.close();
                    } catch (IOException e) {
                        throw new RuntimeException(e);
                    }
                }
            }
        } else {
            if ("json".equals(extension)) {
                str2 = baseName + "_json";
            } else {
                str2 = baseName + "_csv";
            }
            arrayList.add(m1061a(str2, name));
        }
        JmReportDataSource fileDataSource = this.jimuReportDataSourceDao.getFileDataSource(reportId);
        ArrayList arrayList2 = new ArrayList();
        if (null == fileDataSource) {
            fileDataSource = new JmReportDataSource();
        } else if (OkConvertUtils.isNotEmpty(fileDataSource.getDbUrl())) {
            arrayList2 = (ArrayList) JSONArray.parseArray(fileDataSource.getDbUrl(), FilesDsTable.class);
        }
        arrayList2.addAll(arrayList);
        fileDataSource.setReportId(reportId);
        fileDataSource.setDbType(JmConst.DATA_SOURCE_DB_TYPE_FILES);
        fileDataSource.setName(reportId + "文件数据源");
        fileDataSource.setDbDriver(str3);
        fileDataSource.setDbUrl(JSONObject.toJSONString(arrayList2));
        saveDbSource(fileDataSource);
        if (OkConvertUtils.isNotEmpty(fileDataSource.getId())) {
            JmreportDataSourceCachePool.m1338b(fileDataSource.getId());
        }
        if (isSingle) {
            fileDataSource.setDbUrl(JSONObject.toJSONString(arrayList));
        }
        result.setMessage(m645a);
        result.setSuccess(true);
        result.setResult(fileDataSource);
        return result;
    }

    /* renamed from: a */
    private static FilesDsTable m1061a(String str, String str2) {
        FilesDsTable filesDsTable = new FilesDsTable();
        filesDsTable.setName("jmf." + str);
        filesDsTable.setFileName(str2);
        return filesDsTable;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Result<?> deleteFilesDsTable(String reportId, String tableName) {
        return m1062a(reportId, tableName, true);
    }

    /* renamed from: a */
    private Result<Object> m1062a(String str, String str2, boolean z) {
        if (OkConvertUtils.isEmpty(str)) {
            str = "shared";
        }
        JmReportDataSource fileDataSource = this.jimuReportDataSourceDao.getFileDataSource(str);
        String dbUrl = fileDataSource.getDbUrl();
        if (OkConvertUtils.isEmpty(dbUrl) || !dbUrl.contains(str2)) {
            return Result.OK();
        }
        List<FilesDsTable> parseArray = JSONArray.parseArray(dbUrl, FilesDsTable.class);
        List<FilesDsTable> list = (List) parseArray.stream().filter((v0) -> {
            return Objects.nonNull(v0);
        }).filter(filesDsTable -> {
            if (z) {
                return filesDsTable.getName().equals(str2);
            }
            return filesDsTable.getFileName().equals(str2);
        }).collect(Collectors.toList());
        if (OkConvertUtils.isEmpty(list)) {
            return Result.OK();
        }
        List<JmReportDb> selectList = this.reportDbDao.selectList(str);
        String str3 = JmConst.STRING_EMPTY;
        if (OkConvertUtils.isNotEmpty(selectList)) {
            str3 = (String) selectList.stream().filter((v0) -> {
                return Objects.nonNull(v0);
            }).filter(jmReportDb -> {
                return JmConst.REPORT_DB_SLG_FILES.equalsIgnoreCase(jmReportDb.getDbType()) || JmConst.REPORT_DB_FILES.equalsIgnoreCase(jmReportDb.getDbType());
            }).map((v0) -> {
                return v0.getDbDynSql();
            }).collect(Collectors.joining());
        }
        HashMap hashMap = new HashMap();
        for (FilesDsTable filesDsTable2 : list) {
            if (!str3.contains(filesDsTable2.getName())) {
                parseArray.remove(filesDsTable2);
                hashMap.put(filesDsTable2.getFileName(), filesDsTable2.getName());
            }
        }
        if (OkConvertUtils.isEmpty(hashMap)) {
            return Result.error("无法删除" + (z ? "数据表" : "文件") + ",正在被数据集使用");
        }
        fileDataSource.setDbUrl(JSONObject.toJSONString(parseArray));
        this.jimuReportDataSourceDao.update(fileDataSource);
        parseArray.forEach(filesDsTable3 -> {
            if (null != filesDsTable3) {
                hashMap.remove(filesDsTable3.getFileName());
            }
        });
        if (OkConvertUtils.isNotEmpty(hashMap)) {
            String upload = this.jmReportUploadConfig.getPath().getUpload();
            if (!upload.endsWith(File.separator)) {
                upload = upload + File.separator;
            }
            String dbDriver = fileDataSource.getDbDriver();
            for (Object str4 : hashMap.keySet()) {
                File[] listFiles = new File(upload + dbDriver).listFiles((file, str5) -> {
                    return str5.equals(str4);
                });
                if (listFiles != null) {
                    for (File file2 : listFiles) {
                        FileUtils.deleteRecursively(file2);
                    }
                }
            }
        }
        return Result.OK();
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Result<?> previewFilesDsTable(String reportId, String tableName) {
        if (OkConvertUtils.isEmpty(reportId)) {
            reportId = "shared";
        }
        JmReportDataSource fileDataSource = this.jimuReportDataSourceDao.getFileDataSource(reportId);
        String dbUrl = fileDataSource.getDbUrl();
        if (OkConvertUtils.isEmpty(dbUrl) || !dbUrl.contains(tableName)) {
            return Result.OK();
        }
        Optional findFirst = JSONArray.parseArray(dbUrl, FilesDsTable.class).stream().filter(filesDsTable -> {
            return null != filesDsTable && filesDsTable.getName().equals(tableName);
        }).findFirst();
        if (!findFirst.isPresent()) {
            return Result.OK();
        }
        return Result.OK(this.jmreportNoSqlService.findListByCalcite(fileDataSource.getId(), String.format("select * from %s limit 5", ((FilesDsTable) findFirst.get()).getName()), new HashMap()));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Result<?> deleteFilesDsFile(String reportId, String fileName) {
        return m1062a(reportId, fileName, false);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Result<?> saveSingleFilesDataset(String id, String reportId, JmreportDynamicDataSourceVo dbSource, String[] roles) throws Exception {
        JmReportDb jmReportDb;
        AssertUtils.throwIfEmpty("请上传文件", dbSource);
        AssertUtils.throwIfEmpty("参数异常:报表id", reportId);
        AssertUtils.throwIfEmpty("参数异常:数据源", dbSource.getId());
        JmReportDataSource byId = this.jmReportDbSourceService.getById(dbSource.getId());
        AssertUtils.throwIfEmpty("数据源不存在", byId);
        AssertUtils.throwIfNotEqualsRegardingNull("只有文件数据源支持快速创建", JmConst.DATA_SOURCE_DB_TYPE_FILES, byId.getDbType());
        List parseArray = JSONArray.parseArray(dbSource.getDbUrl(), FilesDsTable.class);
        AssertUtils.throwIfEmpty("请确保文件格式符合要求", parseArray);
        FilesDsTable filesDsTable = (FilesDsTable) parseArray.get(0);
        if (OkConvertUtils.isNotEmpty(id)) {
            jmReportDb = this.reportDbDao.get(id);
            AssertUtils.throwIfEmpty("数据集不存在", jmReportDb);
        } else {
            jmReportDb = new JmReportDb();
        }
        String format = String.format("select * from %s", filesDsTable.getName());
        List list = (List) parseReportSql(format, dbSource.getId(), null, "0", roles).get("fieldList");
        AssertUtils.throwIfEmpty("解析失败,请检查文件格式符合要求", list);
        String baseName = FilenameUtils.getBaseName(filesDsTable.getFileName());
        String str = baseName;
        if (baseName.length() > 4) {
            str = baseName.substring(0, 4);
        }
        do {
            str = str + RandomUtil.getInstance().generateRandomString(4);
        } while (getCount(reportId, str) != 0);
        jmReportDb.setDbChName(baseName);
        jmReportDb.setDbCode(str);
        jmReportDb.setDbDynSql(format);
        jmReportDb.setDbSource(dbSource.getId());
        jmReportDb.setDbTableName(filesDsTable.getFileName());
        jmReportDb.setFieldList(OkConvertUtils.createFromListMap(list, JmReportDbField.class));
        jmReportDb.setDbType(JmConst.REPORT_DB_SLG_FILES);
        jmReportDb.setIsList("1");
        jmReportDb.setIsList("1");
        jmReportDb.setIzSharedSource(0);
        jmReportDb.setJimuReportId(reportId);
        saveDb(jmReportDb);
        return Result.OK();
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbService
    public Result<?> getSingleFilesDataset(String dataSetId) {
        AssertUtils.throwIfEmpty("参数异常:数据集id", dataSetId);
        JmReportDb jmReportDb = this.reportDbDao.get(dataSetId);
        JmReportDataSource byId = this.jmReportDbSourceService.getById(jmReportDb.getDbSource());
        String dbTableName = jmReportDb.getDbTableName();
        byId.setDbUrl(JSONObject.toJSONString((List) JSONArray.parseArray(byId.getDbUrl(), FilesDsTable.class).stream().filter((v0) -> {
            return Objects.nonNull(v0);
        }).filter(filesDsTable -> {
            return filesDsTable.getFileName().equalsIgnoreCase(dbTableName);
        }).collect(Collectors.toList())));
        return Result.OK(byId);
    }
}
