package org.jeecg.modules.jmreport.desreport.service.p023a;

import com.alibaba.druid.support.json.JSONUtils;
import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import com.alibaba.fastjson2.TypeReference;
import com.google.common.cache.Cache;
import com.google.common.cache.CacheBuilder;
import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.math.BigDecimal;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.commons.lang3.StringUtils;
import org.apache.poi.hssf.usermodel.HSSFCell;
import org.apache.poi.hssf.usermodel.HSSFCellStyle;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.apache.poi.hssf.util.HSSFColor;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.DateUtil;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFColor;
import org.apache.poi.xssf.usermodel.XSSFFont;
import org.jeecg.modules.jmreport.api.data.IDataSetFactory;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.JmDesignerConstant;
import org.jeecg.modules.jmreport.common.constant.JmExtJsonConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.DesformConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.JmDictModel;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.EncryptionUtil;
import org.jeecg.modules.jmreport.common.util.ExcelUtil;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.common.util.SqlInjectionUtil;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportCategoryDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDataSourceDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbFieldDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbParamDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportLinkDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportShareDao;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportCategory;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportDict;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportDictItem;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportLink;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDataSource;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDb;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbField;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbParam;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.jeecg.modules.jmreport.desreport.model.JmExpBacker;
import org.jeecg.modules.jmreport.desreport.model.JmExpression;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.model.MergedResult;
import org.jeecg.modules.jmreport.desreport.model.QueryVO;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.handler.BaseRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.handler.convert.ApiDataConvertAdapter;
import org.jeecg.modules.jmreport.desreport.render.p018a.p019a.BaseBaseRenderStrategy;
import org.jeecg.modules.jmreport.desreport.render.p018a.p019a.FormBaseRenderStrategy;
import org.jeecg.modules.jmreport.desreport.render.p021b.GroupColumn;
import org.jeecg.modules.jmreport.desreport.render.utils.FreeMarkerUtils;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;
import org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil;
import org.jeecg.modules.jmreport.desreport.render.utils.ReportUtil;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportDictItemService;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbFieldService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService;
import org.jeecg.modules.jmreport.desreport.service.IJmreportNoSqlService;
import org.jeecg.modules.jmreport.desreport.util.DrillingUtil;
import org.jeecg.modules.jmreport.desreport.util.JmPageUtil;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.jeecg.modules.jmreport.desreport.util.JsonUtil;
import org.jeecg.modules.jmreport.desreport.util.MachineEncodeUtil;
import org.jeecg.modules.jmreport.desreport.util.MachineRsaUtil;
import org.jeecg.modules.jmreport.desreport.util.MachineSn;
import org.jeecg.modules.jmreport.desreport.util.SqlFiledResolutionUtils;
import org.jeecg.modules.jmreport.desreport.util.testdata.GenerateTestDataUtil;
import org.jeecg.modules.jmreport.desreport.util.testdata.GenerateTestDataEnum;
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
import org.springframework.context.annotation.Lazy;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.CollectionUtils;
import org.springframework.util.FileCopyUtils;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.util.UriUtils;

/* compiled from: JimuReportServiceImpl.java */
@Service("jimuReportServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.f */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/f.class */
public class JimuReportServiceImpl implements IJimuReportService {

    /* renamed from: b */
    private static final String TEMP_PREFIX = "temp_";

    @Autowired
    private IJmReportDbSourceService jmReportDbSourceService;

    @Autowired
    private JimuReportDbDao reportDbDao;

    @Autowired
    private JimuReportDataSourceDao jimuReportDataSourceDao;

    @Autowired
    private JimuReportDbParamDao dbParamDao;

    @Autowired
    private JimuReportDao reportDao;

    @Autowired
    private JimuReportDbFieldDao dbFieldDao;

    @Autowired
    private JimuReportShareDao jimuReportShareDao;

    @Autowired
    private JmreportDynamicDbUtil jmreportDynamicDbUtil;

    @Autowired
    private IJimuReportDictService dictService;

    @Autowired
    private IJimuReportDictItemService jimuDictItemService;

    @Autowired
    private IJmReportDbFieldService jmReportDbFieldService;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private JimuReportLinkDao jimuReportLinkDao;

    @Autowired
    Map<String, BaseRenderHandler> renderHandlerMap;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired(required = false)
    @Lazy
    private IJmreportNoSqlService jmreportNoSqlService;

    @Autowired
    private JimuReportCategoryDao jimuReportCategoryDao;

    /* renamed from: e */
    private static final String TEMP_TABLE_NAME = "jeecg_rp_temp";

    /* renamed from: g */
    private static boolean isFeatureEnabledIndex;

    /* renamed from: h */
    private static boolean isFeatureEnabledCandidateUsersConfig;

    /* renamed from: i */
    private static boolean isFeatureEnabledDesignForm;

    /* renamed from: j */
    private static boolean isFeatureEnabledAnotherFeature1;

    /* renamed from: k */
    private static boolean isFeatureEnabledAnotherFeature2;

    /* renamed from: l */
    private static boolean isFeatureEnabledAnotherFeature3;

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportServiceImpl.class);

    /* renamed from: c */
    private static final Cache<String, Long> f622c = CacheBuilder.newBuilder().expireAfterWrite(5, TimeUnit.MINUTES).build();

    /* renamed from: d */
    private static final ThreadLocal<Map<String, String>> f623d = new ThreadLocal<>();

    /* renamed from: f */
    private static int f625f = 0;

    static {
        isFeatureEnabledIndex = false;
        isFeatureEnabledCandidateUsersConfig = false;
        isFeatureEnabledDesignForm = false;
        isFeatureEnabledAnotherFeature1 = false;
        isFeatureEnabledAnotherFeature2 = false;
        isFeatureEnabledAnotherFeature3 = false;
        try {
            isFeatureEnabledIndex = null != Class.forName("org.apache.jsp.designer.index_jsp");
            if (isFeatureEnabledIndex) {
                f625f++;
            }
        } catch (Throwable th) {
            isFeatureEnabledIndex = false;
        }
        try {
            isFeatureEnabledCandidateUsersConfig = null != Class.forName("org.apache.jsp.designer.candidateUsersConfig_jsp");
            if (isFeatureEnabledCandidateUsersConfig) {
                f625f++;
            }
        } catch (Throwable th2) {
            isFeatureEnabledCandidateUsersConfig = false;
        }
        try {
            isFeatureEnabledDesignForm = null != Class.forName("org.jeecg.modules.online.desform.entity.DesignForm");
            if (isFeatureEnabledDesignForm) {
                f625f++;
            }
        } catch (Throwable th3) {
            isFeatureEnabledDesignForm = false;
        }
        try {
            isFeatureEnabledAnotherFeature1 = null != Class.forName("org.jeecg.modules.online.desform.service.IDesignFormAuthService");
            if (isFeatureEnabledAnotherFeature1) {
                f625f++;
            }
        } catch (Throwable th4) {
            isFeatureEnabledAnotherFeature1 = false;
        }
        try {
            isFeatureEnabledAnotherFeature2 = null != Class.forName("org.jeecg.modules.aspect.SysUserAspect");
            if (isFeatureEnabledAnotherFeature2) {
                f625f++;
            }
        } catch (Throwable th5) {
            isFeatureEnabledAnotherFeature2 = false;
        }
        try {
            isFeatureEnabledAnotherFeature3 = null != Class.forName("org.jeecg.modules.extbpm.listener.execution.ProcessEndListener");
            if (isFeatureEnabledAnotherFeature3) {
                f625f++;
            }
        } catch (Throwable th6) {
            isFeatureEnabledAnotherFeature3 = false;
        }
        new Thread(new Runnable() { // from class: org.jeecg.modules.jmreport.desreport.service.a.f.1
            @Override // java.lang.Runnable
            public void run() {
                while (true) {
                    try {
                        Thread.sleep(1728000000L);
                    } catch (Exception e) {
                        System.err.println(MachineRsaUtil.m1245h() + MachineSn.m1250b());
                        System.err.println(MachineEncodeUtil.m1227d("RXPUfpgyxAmQAY+315PkFvzSFm7dkFSwselDafKC8PVxQOWwkRbJSXVlhZ3NyxTGfJJO9ES9iOmfXtI+mgMNTg==", "jm0156"));
                        System.exit(0);
                    }
                    if (JimuReportServiceImpl.f625f <= 2) {
                        try {
                            Thread.sleep(787968000000L);
                        } catch (InterruptedException e) {
                            throw new RuntimeException(e);
                        }
                        return;
                    }
                    ResourceBundle resourceBundle = null;
                    try {
                        BufferedInputStream bufferedInputStream = new BufferedInputStream(new FileInputStream(System.getProperty("user.dir") + File.separator + "config" + File.separator + MachineRsaUtil.m1242e()));
                        resourceBundle = new PropertyResourceBundle(bufferedInputStream);
                        bufferedInputStream.close();
                    } catch (IOException e2) {
                    }
                    if (resourceBundle == null) {
                        resourceBundle = ResourceBundle.getBundle(MachineRsaUtil.m1241d());
                    }
                    String str = null;
                    try {
                        str = new String(MachineRsaUtil.m1239a(MachineRsaUtil.m1246i(), resourceBundle.getString(MachineRsaUtil.m1244g())), "UTF-8");
                    } catch (UnsupportedEncodingException e) {
                        throw new RuntimeException(e);
                    }
                    String[] split = str.split(JmConst.JSON_CELL_TXT_SORT_SUFFIX);
                    if (str.contains("--")) {
                        try {
                            Thread.sleep(787968000000L);
                        } catch (InterruptedException e) {
                            throw new RuntimeException(e);
                        }
                        return;
                    } else if (!split[1].equals(MachineSn.m1250b())) {
                        System.out.println(MachineRsaUtil.m1245h() + MachineSn.m1250b());
                        System.err.println(MachineEncodeUtil.m1227d("9RUvZRL/eoRJhWiHinvL3IFhdT4m8hwt7o9OXN5JPAPcpelJxtgYL0/JESq9cif96ihcHzCZ5d7V6meXp1InTNjyffi6mPzwXLlrdruW38M=", "jm072"));
                        System.exit(0);
                    }
                }
            }
        }).start();
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public String getReportConfigSqlString(String id) {
        StringBuffer stringBuffer = new StringBuffer();
        stringBuffer.append(JmReportUtil.generateInsertSql(this.reportDao.get(id), JimuReport.class, JmConst.EXPORT_REPORT_KEY, null));
        List<JmReportDb> selectList = this.reportDbDao.selectList(id);
        if (selectList != null && selectList.size() > 0) {
            Map<String, String> m1184a = JmReportUtil.getFieldMappings(JmReportDb.class);
            for (JmReportDb jmReportDb : selectList) {
                stringBuffer.append(JmReportUtil.generateInsertSql(jmReportDb, JmReportDb.class, "jimu_report_db", m1184a));
                List<JmReportDbField> listByDbId = this.dbFieldDao.listByDbId(jmReportDb.getId());
                if (listByDbId != null && listByDbId.size() > 0) {
                    Map<String, String> m1184a2 = JmReportUtil.getFieldMappings(JmReportDbField.class);
                    for (JmReportDbField jmReportDbField : listByDbId) {
                        stringBuffer.append(JmReportUtil.generateInsertSql(jmReportDbField, JmReportDbField.class, "jimu_report_db_field", m1184a2));
                        stringBuffer.append(parseString(jmReportDbField.getDictCode()));
                    }
                }
                List<JmReportDbParam> list = this.dbParamDao.list(jmReportDb.getId());
                if (list != null && list.size() > 0) {
                    Map<String, String> m1184a3 = JmReportUtil.getFieldMappings(JmReportDbParam.class);
                    for (JmReportDbParam jmReportDbParam : list) {
                        stringBuffer.append(JmReportUtil.generateInsertSql(jmReportDbParam, JmReportDbParam.class, JmConst.EXPORT_DBPARAM_KEY, m1184a3));
                        stringBuffer.append(parseString(jmReportDbParam.getDictCode()));
                    }
                }
            }
        }
        return stringBuffer.toString();
    }

    /* renamed from: b */
    private String parseString(String str) {
        if (str != null && !JmConst.STRING_EMPTY.equals(str)) {
            StringBuffer stringBuffer = new StringBuffer();
            stringBuffer.append("\r\n");
            JimuReportDict byCode = this.dictService.getByCode(str);
            if (byCode != null) {
                stringBuffer.append(JmReportUtil.generateInsertSql(byCode, JimuReportDict.class, JmConst.EXPORT_DICT_KEY, null));
                stringBuffer.append(JmReportUtil.generateBatchInsertSql(this.jimuDictItemService.selectItemsByMainId(byCode.getId()), JimuReportDictItem.class, JmConst.EXPORT_DICTITEM_KEY));
            }
            return stringBuffer.toString();
        }
        return JmConst.STRING_EMPTY;
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v378, types: [java.util.Map] */
    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public Map<String, Object> getDataById(JimuReport report, JSONObject paramJson, boolean onlyPageData, List<String> excelDbcode) throws Exception {
        List<Map<String, Object>> m1351b;
        ReportDbInfo reportDbInfo;
        long currentTimeMillis = System.currentTimeMillis();
        Map<String, Object> hashMap = new HashMap<>(5);
        if (report == null) {
            return hashMap;
        }
        JSONObject jSONObject = new JSONObject();
        jSONObject.putAll(paramJson);
        List<JmReportDb> selectList = this.reportDbDao.selectList(report.getId());
        if (selectList == null) {
            return hashMap;
        }
        String str = JmConst.STRING_EMPTY;
        JSONObject jsonStrJson = report.getJsonStrJson();
        JSONArray jSONArray = null;
        List<JmExpression> arrayList = new ArrayList<>();
        boolean z = false;
        if (jsonStrJson != null) {
            if (jsonStrJson.containsKey(JmConst.JSON_GROUP_FIELD) && jsonStrJson.containsKey(JmConst.JSON_IS_GROUP)) {
                str = jsonStrJson.getString(JmConst.JSON_GROUP_FIELD);
            }
            jSONArray = jsonStrJson.getJSONArray(JmConst.JSON_DB_EXPS);
            z = isValidJson(jsonStrJson);
        }
        if (jSONArray != null && jSONArray.size() > 0) {
            for (int i = 0; i < jSONArray.size(); i++) {
                arrayList.add(new JmExpression(jSONArray.getString(i)));
            }
        }
        String string = paramJson.getString(JmConst.PRINT_ALL);
        List<JimuReportLink> linkData = this.jimuReportLinkDao.getLinkData("4", report.getId());
        hashMap.put(JmConst.JSON_LINK_DATA, linkData);
        Map map = (Map) linkData.stream().filter(jimuReportLink -> {
            return OkConvertUtils.isNotEmpty(jimuReportLink.getParameter());
        }).map(jimuReportLink2 -> {
            return JSONObject.parseObject(jimuReportLink2.getParameter().toString());
        }).collect(Collectors.groupingBy(jSONObject2 -> {
            return jSONObject2.getString(JmConst.MAIN_CODE);
        }, Collectors.mapping(jSONObject3 -> {
            return jSONObject3.getString(JmConst.SUB_CODE);
        }, Collectors.toSet())));
        List<JmReportDb> m934a = filterReportDbList(selectList, linkData);
        Map<String, Stack<Map<String, Object>>> hashMap2 = new HashMap<>(5);
        JSONObject jsonDeepClone = OkConvertUtils.jsonDeepClone(paramJson);
        Map<String, JSONObject> m984a = createReportDbParamsMap(m934a, paramJson);
        List list = null;
        for (int i2 = 0; i2 < m934a.size(); i2++) {
            JmReportDb jmReportDb = m934a.get(i2);
            if (!onlyPageData || "1".equals(jmReportDb.getIsPage())) {
                String dbCode = jmReportDb.getDbCode();
                boolean anyMatch = map.values().stream().anyMatch(set -> {
//                    return set.contains(dbCode);
                    return ((HashSet) set).contains(dbCode);
                });
                if (anyMatch || null == excelDbcode || excelDbcode.size() <= 0 || !excelDbcode.contains(jmReportDb.getDbCode())) {
                    List<Map<String, Object>> arrayList2 = new ArrayList<>();
                    new JSONObject();
                    JSONObject paramJson2 = OkConvertUtils.jsonDeepClone(jsonDeepClone);
                    String m933a = getDbCode(jmReportDb, hashMap2, m984a, linkData);
                    updateJsonWithDbInfo(paramJson2, jSONObject, jmReportDb);
                    updateJsonWithDbInfo(paramJson2, dbCode, jSONObject, jmReportDb);
                    List<JmReportDbField> listByDbId = this.dbFieldDao.listByDbId(jmReportDb.getId());
                    if ("2".equals(jmReportDb.getDbType())) {
                        hashMap.put(dbCode, createReportDbInfo(jmReportDb, paramJson2, arrayList2));
                    }
                    if ("0".equals(jmReportDb.getDbType())) {
                        JSONObject jSONObject4 = new JSONObject();
                        JSONObject jSONObject5 = m984a.get(JmConst.SHARED_QUERY_PARAM);
                        JSONObject jSONObject6 = m984a.get(dbCode);
                        jSONObject4.putAll(jSONObject5);
                        jSONObject4.putAll(jSONObject6);
                        Map<String, Object> hashMap3 = new HashMap<>();
                        String dbSource = jmReportDb.getDbSource();
                        String str2 = CommonConstant.JDBC;
                        if (OkConvertUtils.isEmpty(dbSource)) {
                            str2 = CommonConstant.MINIDAO;
                        }
                        if (OkConvertUtils.isEmpty(dbSource) && this.jmBaseConfig.getFirewall() != null && this.jmBaseConfig.getFirewall().getDataSourceSafe().booleanValue()) {
                            throw new JimuReportException("安全模式下，不允许使用平台数据源（请配置数据源）！");
                        }
                        String dbSql = getDbSql(jmReportDb, jSONObject4, paramJson2, arrayList, str, hashMap3, str2);
                        Integer valueOf = Integer.valueOf(OkConvertUtils.getInt(paramJson2.get("pageSize"), 10));
                        Integer valueOf2 = Integer.valueOf(OkConvertUtils.getInt(paramJson2.get("pageNo"), 1));
                        String m1178f = JmReportUtil.wrapSqlCall(dbSql);
                        if (OkConvertUtils.isNotEmpty(m1178f)) {
                            ReportDbInfo reportDbInfo2 = new ReportDbInfo(jmReportDb.getIsPage(), jmReportDb.getIsList(), jmReportDb.getDbType());
                            List<Map<String, Object>> m1357c = this.jmreportDynamicDbUtil.m1357c(dbSource, m1178f, hashMap3);
                            if (OkConvertUtils.isNotEmpty(m1357c)) {
                                m1357c = ReportUtil.m910a(m1357c);
                            }
                            reportDbInfo2.setList(m1357c);
                            hashMap.put(dbCode, reportDbInfo2);
                        } else if (this.jmReportDbSourceService.isNoSql(dbSource)) {
                            if (RegexMatches.m817i(dbSql)) {
                                reportDbInfo = getReportDbInfo(report.getId(), paramJson2, m984a, dbCode, jmReportDb, arrayList, str, string);
                            } else {
                                reportDbInfo = new ReportDbInfo();
                                List<Map<String, Object>> findList = this.jmreportNoSqlService.findList(dbSql, dbSource);
                                if (OkConvertUtils.isNotEmpty(findList)) {
                                    findList = ReportUtil.m910a(findList);
                                }
                                reportDbInfo.setList(findList);
                            }
                            hashMap.put(dbCode, reportDbInfo);
                        } else {
                            String m1200a = JmReportUtil.appendOrderByClause(dbSql, listByDbId);
                            if (OkConvertUtils.isNotEmpty(dbSource)) {
                                if (OkConvertUtils.isNotEmpty(string)) {
                                    ReportDbInfo reportDbInfo3 = new ReportDbInfo();
                                    List<Map<String, Object>> arrayList3 = new ArrayList();
                                    try {
                                        arrayList3 = this.jmreportDynamicDbUtil.m1351b(dbSource, m1200a, hashMap3);
                                    } catch (Exception e) {
                                        handleException(e);
                                    }
                                    if (OkConvertUtils.isNotEmpty(arrayList3)) {
                                        arrayList3 = ReportUtil.m910a(arrayList3);
                                    }
                                    reportDbInfo3.setList(arrayList3);
                                    hashMap.put(dbCode, reportDbInfo3);
                                } else {
                                    JSONObject jsonDeepClone2 = OkConvertUtils.jsonDeepClone(paramJson2);
                                    if (paramJson2.containsKey("pageNo")) {
                                        jsonDeepClone2.remove("pageNo");
                                    }
                                    try {
                                        String m279c = EncryptionUtil.md5AndEncodeBase64(this.jimuTokenClient.getUsername() + report.getId() + dbSource + m1200a + jsonDeepClone2.toJSONString());
                                        Long l = (Long) f622c.get(m279c, () -> {
                                            return -1L;
                                        });
                                        HashMap hashMap4 = new HashMap(5);
                                        if (null != l && -1 != l.longValue()) {
                                            hashMap4.put(JmConst.JSON_TOTAL, l);
                                        } else {
                                            String m1408e = JmreportSqlUtils.m1408e(m1200a);
                                            try {
                                                JmreportDynamicDataSourceVo cacheDynamicDataSourceModel = JmreportDataSourceCachePool.getCacheDynamicDataSourceModel(dbSource);
                                                if (OkConvertUtils.isEmpty(cacheDynamicDataSourceModel.getDbUrl())) {
                                                    throw new JimuReportException("数据源配置无效,请检查!");
                                                }
                                                if ("sqlserver".equals(cacheDynamicDataSourceModel.getDbType().toLowerCase())) {
                                                    m1408e = MiniDaoUtil.removeOrderBy(m1408e);
                                                }
//                                                hashMap4 = (Map) this.jmreportDynamicDbUtil.m1347a(dbSource, m1408e, hashMap3);
                                                hashMap4 = (HashMap) this.jmreportDynamicDbUtil.m1347a(dbSource, m1408e, hashMap3);
                                                Object obj = hashMap4.get(JmConst.JSON_TOTAL);
                                                if (null != obj) {
                                                    f622c.put(m279c, Long.valueOf(obj.toString()));
                                                }
                                            } catch (Exception e2) {
                                                handleException(e2);
                                            }
                                        }
                                        int i3 = 1;
                                        Object obj2 = hashMap4.get(JmConst.JSON_TOTAL);
                                        int i4 = 0;
                                        if (obj2 != null) {
                                            i4 = Integer.parseInt(obj2.toString());
                                            i3 = (int) Math.ceil(Double.parseDouble(obj2.toString()) / valueOf.intValue());
                                        }
                                        if ("1".equals(jmReportDb.getIsPage())) {
                                            try {
                                                m1351b = this.jmreportDynamicDbUtil.m1351b(dbSource, MiniDaoUtil.createPageSql(JmreportDataSourceCachePool.getCacheDynamicDataSourceModel(dbSource).getDbUrl(), m1200a, valueOf2.intValue(), valueOf.intValue()), hashMap3);
                                            } catch (Exception e3) {
                                                log.warn(e3.getMessage(), e3);
                                                throw new JimuReportException(e3.getMessage());
                                            }
                                        } else {
                                            try {
                                                m1351b = this.jmreportDynamicDbUtil.m1351b(dbSource, m1200a, hashMap3);
                                            } catch (Exception e4) {
                                                log.warn(e4.getMessage(), e4);
                                                throw new JimuReportException(e4.getMessage());
                                            }
                                        }
                                        ReportDbInfo reportDbInfo4 = new ReportDbInfo(i3, i4, jmReportDb.getIsPage(), jmReportDb.getIsList(), jmReportDb.getDbType());
                                        if (OkConvertUtils.isNotEmpty(m1351b)) {
                                            m1351b = ReportUtil.m910a(m1351b);
                                        }
                                        reportDbInfo4.setList(m1351b);
                                        hashMap.put(dbCode, reportDbInfo4);
                                    } catch (Exception e5) {
                                        throw new RuntimeException(e5);
                                    }
                                }
                            } else if (OkConvertUtils.isNotEmpty(string)) {
                                ReportDbInfo reportDbInfo5 = new ReportDbInfo();
                                List<Map<String, Object>> arrayList4 = new ArrayList();
                                try {
                                    arrayList4 = this.reportDbDao.selectListBySql(m1200a, hashMap3);
                                } catch (Exception e6) {
                                    handleException(e6);
                                }
                                if (OkConvertUtils.isNotEmpty(arrayList4)) {
                                    arrayList4 = ReportUtil.m910a(arrayList4);
                                }
                                reportDbInfo5.setList(arrayList4);
                                hashMap.put(dbCode, reportDbInfo5);
                            } else {
                                String isPage = jmReportDb.getIsPage();
                                String isList = jmReportDb.getIsList();
                                if ("0".equals(isPage) || OkConvertUtils.isEmpty(isPage)) {
                                    valueOf2 = 1;
                                }
                                ReportDbInfo reportDbInfo6 = null;
                                if ("1".equals(isPage)) {
                                    MiniDaoPage<Map<String, Object>> miniDaoPage = new MiniDaoPage<>();
                                    try {
                                        miniDaoPage = this.reportDbDao.selectPageBySql(m1200a, valueOf2.intValue(), valueOf.intValue(), hashMap3);
                                    } catch (Exception e7) {
                                        handleException(e7);
                                    }
                                    reportDbInfo6 = new ReportDbInfo(miniDaoPage.getPages(), miniDaoPage.getTotal(), isPage, isList, jmReportDb.getDbType());
                                    List<Map<String, Object>> results = miniDaoPage.getResults();
                                    if (OkConvertUtils.isNotEmpty(results)) {
                                        results = ReportUtil.m910a(results);
                                    }
                                    reportDbInfo6.setList(results);
                                } else {
                                    List<Map<String, Object>> arrayList5 = new ArrayList();
                                    try {
                                        arrayList5 = this.reportDbDao.selectListBySql(m1200a, hashMap3);
                                    } catch (Exception e8) {
                                        handleException(e8);
                                    }
                                    if (arrayList5 != null) {
                                        reportDbInfo6 = new ReportDbInfo(1L, arrayList5.size(), isPage, isList, jmReportDb.getDbType());
                                        if (OkConvertUtils.isNotEmpty(arrayList5)) {
                                            arrayList5 = ReportUtil.m910a(arrayList5);
                                        }
                                        reportDbInfo6.setList(arrayList5);
                                    }
                                }
                                hashMap.put(dbCode, reportDbInfo6);
                            }
                        }
                        ReportDbInfo reportDbInfo7 = (ReportDbInfo) hashMap.get(dbCode);
                        List<Map<String, Object>> list2 = reportDbInfo7.getList();
                        arrayList2 = OkConvertUtils.deepCopy(list2);
                        replaceDbCode(jmReportDb, list2);
                        reportDbInfo7.setList(list2);
                        hashMap.replace(dbCode, reportDbInfo7);
                    } else if (JmConst.REPORT_DB_FILES.equals(jmReportDb.getDbType()) || JmConst.REPORT_DB_SLG_FILES.equals(jmReportDb.getDbType())) {
                        hashMap.put(dbCode, getReportDbInfo(report.getId(), paramJson2, m984a, dbCode, jmReportDb, arrayList, str, string));
                    } else if ("1".equals(jmReportDb.getDbType())) {
                        JSONObject apiRequestParams = getApiRequestParams(jmReportDb, m984a, string, str);
                        String token = this.jimuTokenClient.getToken();
                        Map hashMap5 = new HashMap(5);
                        try {
                            hashMap5 = getApiData(jmReportDb, token, apiRequestParams);
                        } catch (ResourceAccessException e9) {
                            throw new JimuReportException("api连接超时，请重试！");
                        } catch (JimuReportException e10) {
                            throw new JimuReportException(e10.getMessage());
                        } catch (Exception e11) {
                            log.warn(e11.getMessage(), e11);
                        }
                        ReportDbInfo reportDbInfo8 = new ReportDbInfo(jmReportDb.getIsPage(), jmReportDb.getIsList(), jmReportDb.getDbType());
                        Object obj3 = hashMap5.get(JmConst.DATA_LIST);
                        if (OkConvertUtils.isNotEmpty(obj3)) {
                            sortDataList(jmReportDb, paramJson2, (List<Map<String, Object>>) obj3);
                            reportDbInfo8.setList((List) obj3);
                        }
                        if (OkConvertUtils.isEmpty(string)) {
                            Object obj4 = hashMap5.get(JmConst.LINK_LIST);
                            if (OkConvertUtils.isNotEmpty(obj4)) {
                                reportDbInfo8.setLinkList((List) obj4);
                            }
                            reportDbInfo8.setTotal(CommonUtils.getLongValue(hashMap5.get(JmConst.JSON_TOTAL), (Long) 0L).longValue());
                            reportDbInfo8.setCount(CommonUtils.getLongValue(hashMap5.get(JmConst.JSON_COUNT), (Long) 0L).longValue());
                        }
                        if (null != reportDbInfo8.getList()) {
                            List<Map<String, Object>> list3 = reportDbInfo8.getList();
                            arrayList2 = OkConvertUtils.deepCopy(list3);
                            replaceDbCode(jmReportDb, list3);
                            reportDbInfo8.setList(list3);
                        }
                        hashMap.put(dbCode, reportDbInfo8);
                    }
                    if ("3".equals(jmReportDb.getDbType())) {
                        ReportDbInfo m936a = createReportDbInfo(jmReportDb, paramJson2, string, dbCode);
                        arrayList2 = OkConvertUtils.deepCopy(m936a.getList());
                        hashMap.put(dbCode, m936a);
                    }
                    ReportDbInfo reportDbInfo9 = (ReportDbInfo) hashMap.get(dbCode);
                    List<Map<String, Object>> list4 = reportDbInfo9.getList();
                    Map map2 = (Map) listByDbId.stream().filter(jmReportDbField -> {
                        return JmConst.CELL_FORMAT_RICH_TEXT.equals(jmReportDbField.getWidgetType());
                    }).collect(Collectors.toMap((v0) -> {
                        return v0.getFieldName();
                    }, (v0) -> {
                        return v0.getFieldName();
                    }));
                    for (int i5 = 0; i5 < list4.size(); i5++) {
                        Map<String, Object> map3 = list4.get(i5);
                        for (String str3 : map3.keySet()) {
                            Object obj5 = map3.get(str3);
                            if (obj5 != null) {
                                String obj6 = obj5.toString();
                                if (!CollectionUtils.isEmpty(map2) && map2.containsKey(str3)) {
                                    map3.put(str3, UriUtils.encode(obj6, "UTF-8"));
                                } else if (obj6.indexOf("\"") >= 0) {
                                    map3.put(str3, obj6.replaceAll("\"", "“"));
                                }
                            }
                        }
                    }
                    if (map.containsKey(dbCode)) {
                        Object value = map.get(dbCode);
                        Set<String> strSet = (Set<String>) value;
                        if (z && null != reportDbInfo9.getList() && reportDbInfo9.getList().size() > 1 && ("1".equals(reportDbInfo9.getIsList()) || "true".equals(string))) {
                            int size = reportDbInfo9.getList().size() - 1;
//                            for (String str4 : (Set) map.get(dbCode)) {
                            for (String str4 : strSet) {
                                Optional<JmReportDb> findFirst = m934a.stream().filter(jmReportDb2 -> {
                                    return jmReportDb2.getDbCode().equals(str4);
                                }).findFirst();
                                if (findFirst.isPresent()) {
                                    JmReportDb jmReportDb3 = findFirst.get();
                                    for (int i6 = 0; i6 < size; i6++) {
                                        m934a.add(jmReportDb3);
                                    }
                                }
                            }
                        }
                        processDbLinks(jmReportDb, hashMap2, arrayList2, linkData, z);
                    }
                    List list5 = (List) listByDbId.stream().filter(jmReportDbField2 -> {
                        return "number".equals(jmReportDbField2.getWidgetType());
                    }).map(jmReportDbField3 -> {
                        return jmReportDbField3.getFieldName();
                    }).collect(Collectors.toList());
                    if (CollectionUtils.isEmpty(list)) {
                        list = OkConvertUtils.deepCopy(list5);
                    } else {
                        list.addAll(list5);
                    }
                    reportDbInfo9.setList(DrillingUtil.addJimuRowId(reportDbInfo9.getList()));
                    hashMap.replace(dbCode, reportDbInfo9);
                    if (anyMatch) {
                        Map map4 = (Map) hashMap.get(JmConst.SUB_DATA);
                        if (null == map4) {
                            map4 = new HashMap();
                        }
                        map4.put(dbCode + m933a, reportDbInfo9.getList());
                        hashMap.put(JmConst.SUB_DATA, map4);
                    }
                }
            }
        }
        String pyStr = report.getPyStr();
        if (null != pyStr && !pyStr.isEmpty()) {
            Map map5 = null;
            try {
                map5 = (Map) JSONObject.parseObject(pyStr, Map.class);
            } catch (Exception e12) {
            }
            if (map5 != null && map5.containsKey("afterGetData")) {
                processReportDbList((String) map5.get("afterGetData"), m934a, hashMap);
            }
        }
        hashMap.put(JmConst.JSON_EXP_DATA, JmExpression.getExpMapByList(arrayList));
        hashMap.put("replaceParams", jSONObject);
        hashMap.put("numberFieldList", list);
        long currentTimeMillis2 = System.currentTimeMillis() - currentTimeMillis;
        return hashMap;
    }

    /* renamed from: a */
    private static boolean isValidJson(JSONObject jSONObject) {
        if (jSONObject.containsKey(JmConst.JSON_LOOP) && OkConvertUtils.isNotEmpty(jSONObject.getJSONArray(JmConst.JSON_LOOP))) {
            return true;
        }
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_ROWS);
        if (OkConvertUtils.isNotEmpty(jSONObject2)) {
            for (Map.Entry entry : jSONObject2.entrySet()) {
                Object value = entry.getValue();
                if (OkConvertUtils.isNotEmpty(value) && (value instanceof JSONObject)) {
                    String jSONString = ((JSONObject) value).toJSONString();
                    if (RenderUtil.m871a(jSONString) > 1 && !jSONString.contains("$")) {
                        return true;
                    }
                }
            }
            return false;
        }
        return false;
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v46, types: [java.util.Map] */
    /* renamed from: a */
    private ReportDbInfo getReportDbInfo(String str, JSONObject jSONObject, Map<String, JSONObject> map, String str2, JmReportDb jmReportDb, List<JmExpression> list, String str3, String str4) throws Exception {
        List<Map<String, Object>> findListByCalcite;
        ReportDbInfo reportDbInfo;
        JSONObject jSONObject2 = map.get(JmConst.SHARED_QUERY_PARAM);
        JSONObject jSONObject3 = map.get(str2);
        JSONObject jSONObject4 = new JSONObject();
        jSONObject4.putAll(jSONObject2);
        jSONObject4.putAll(jSONObject3);
        HashMap hashMap = new HashMap();
        String dbSql = getDbSql(jmReportDb, jSONObject4, jSONObject, list, str3, hashMap, CommonConstant.JDBC);
        try {
            String dbSource = jmReportDb.getDbSource();
            if (OkConvertUtils.isNotEmpty(str4)) {
                List<Map<String, Object>> findListByCalcite2 = this.jmreportNoSqlService.findListByCalcite(dbSource, dbSql, hashMap);
                if (OkConvertUtils.isNotEmpty(findListByCalcite2)) {
                    findListByCalcite2 = ReportUtil.m910a(findListByCalcite2);
                }
                reportDbInfo = new ReportDbInfo();
                reportDbInfo.setList(findListByCalcite2);
            } else {
                int i = OkConvertUtils.getInt(jSONObject.get("pageSize"), 10);
                int i2 = OkConvertUtils.getInt(jSONObject.get("pageNo"), 1);
                JSONObject jsonDeepClone = OkConvertUtils.jsonDeepClone(jSONObject);
                if (jSONObject.containsKey("pageNo")) {
                    jsonDeepClone.remove("pageNo");
                }
                String m279c = EncryptionUtil.md5AndEncodeBase64(this.jimuTokenClient.getUsername() + str + dbSource + dbSql + jsonDeepClone.toJSONString());
                Long l = (Long) f622c.get(m279c, () -> {
                    return -1L;
                });
                HashMap hashMap2 = new HashMap(1);
                if (null != l && -1 != l.longValue()) {
                    hashMap2.put(JmConst.JSON_TOTAL, l);
                } else {
                    hashMap2 = (HashMap) this.jmreportNoSqlService.findOneByCalcite(dbSource, JmreportSqlUtils.m1408e(dbSql), hashMap);
                    Object obj = hashMap2.get(JmConst.JSON_TOTAL);
                    if (null != obj) {
                        f622c.put(m279c, Long.valueOf(obj.toString()));
                    }
                }
                int i3 = 1;
                Object obj2 = hashMap2.get(JmConst.JSON_TOTAL);
                int i4 = 0;
                if (obj2 != null) {
                    i4 = Integer.parseInt(obj2.toString());
                    i3 = (int) Math.ceil(Double.parseDouble(obj2.toString()) / i);
                }
                new ArrayList();
                if ("1".equals(jmReportDb.getIsPage())) {
                    findListByCalcite = this.jmreportNoSqlService.findListByCalcite(dbSource, MiniDaoUtil.createPageSql("jdbc:mysql:", dbSql, i2, i), hashMap);
                } else {
                    findListByCalcite = this.jmreportNoSqlService.findListByCalcite(dbSource, dbSql, hashMap);
                }
                reportDbInfo = new ReportDbInfo(i3, i4, jmReportDb.getIsPage(), jmReportDb.getIsList(), jmReportDb.getDbType());
                if (OkConvertUtils.isNotEmpty(findListByCalcite)) {
                    findListByCalcite = ReportUtil.m910a(findListByCalcite);
                }
                reportDbInfo.setList(findListByCalcite);
            }
            return reportDbInfo;
        } catch (Exception e) {
            handleException(e);
            return new ReportDbInfo();
        }
    }

    /* renamed from: a */
    private void processReportDbList(String str, List<JmReportDb> list, Map<String, Object> map) {
        HashMap hashMap = new HashMap();
        list.stream().map((v0) -> {
            return v0.getDbCode();
        }).forEach(str2 -> {
            if (map.containsKey(str2)) {
                hashMap.put(str2, map.get(str2));
            }
        });
        String jSONString = JSONObject.toJSONString(hashMap);
        if (!jSONString.isEmpty()) {
            EncryptionUtil.encodeBase64(jSONString.getBytes(StandardCharsets.UTF_8));
        }
    }

    /* renamed from: a */
    public void updateJsonWithDbInfo(JSONObject jSONObject, String str, JSONObject jSONObject2, JmReportDb jmReportDb) {
        List<JmDictModel> dictListByCode;
        List<JmReportDbField> listByDbIdNotNull = this.dbFieldDao.listByDbIdNotNull(jmReportDb.getId());
        for (String str2 : jSONObject.keySet()) {
            String str3 = str + "__";
            if (str2.contains(str3)) {
                Object obj = jSONObject.get(str2);
                if (OkConvertUtils.isNotEmpty(obj)) {
                    String replace = str2.replace(str3, JmConst.STRING_EMPTY);
                    String str4 = JmConst.STRING_EMPTY;
                    for (JmReportDbField jmReportDbField : listByDbIdNotNull) {
                        if (replace.equals(jmReportDbField.getFieldName())) {
                            String m1157a = JmReportUtil.replaceDomainUrl(jmReportDbField.getDictCode(), (Map<String, Object>) null, this.jmBaseConfig.getApiBasePath());
                            if (m1157a.contains("http")) {
                                jmReportDbField.setDictCode(m1157a);
                                dictListByCode = getDictListByField(jmReportDbField);
                            } else {
                                dictListByCode = getDictListByCode(jmReportDbField, jmReportDb.getDbSource());
                            }
                            new ArrayList();
                            if (null != dictListByCode) {
                                str4 = getDictValue(dictListByCode, obj.toString());
                            }
                        }
                    }
                    if (OkConvertUtils.isNotEmpty(str4)) {
                        jSONObject2.put(replace, str4.substring(0, str4.lastIndexOf(JmConst.COMMA)));
                    } else {
                        jSONObject2.put(replace, obj);
                    }
                }
            }
        }
    }

    /* renamed from: a */
    public void updateJsonWithDbInfo(JSONObject jSONObject, JSONObject jSONObject2, JmReportDb jmReportDb) throws Exception {
        List<JmReportDbParam> list = this.dbParamDao.list(jmReportDb.getId());
        for (String str : jSONObject.keySet()) {
            if (!Arrays.asList(JmConst.TRANSLATE_IGNORE_FIELDS).contains(str)) {
                Object obj = jSONObject.get(str);
                String str2 = JmConst.STRING_EMPTY;
                if (OkConvertUtils.isNotEmpty(obj)) {
                    for (JmReportDbParam jmReportDbParam : list) {
                        List<JmDictModel> queryDictListByCode = this.dictService.queryDictListByCode(jmReportDbParam.getDictCode(), jmReportDbParam.getParamName(), null, jmReportDb.getDbSource(), jmReportDbParam.getExtJson(), 1, true);
                        if (OkConvertUtils.isNotEmpty(jmReportDbParam.getDictCode()) && jmReportDbParam.getDictCode().equals(str)) {
                            str2 = getDictValue(queryDictListByCode, obj.toString());
                        }
                    }
                }
                if (OkConvertUtils.isNotEmpty(str2)) {
                    jSONObject2.put(str, str2.substring(0, str2.lastIndexOf(JmConst.COMMA)));
                } else if (!jSONObject2.containsKey(str)) {
                    jSONObject2.put(str, obj);
                }
            }
        }
    }

    /* renamed from: a */
    private String getDictValue(List<JmDictModel> list, String str) {
        StringBuilder sb = new StringBuilder();
        new ArrayList();
        if (null != list) {
            for (String str2 : String.valueOf(str).split(JmConst.COMMA)) {
                List list2 = (List) list.stream().filter(jmDictModel -> {
                    return str2.equals(jmDictModel.getValue());
                }).collect(Collectors.toList());
                if (list2.size() > 0) {
                    sb.append(((JmDictModel) list2.get(0)).getText()).append(JmConst.COMMA);
                }
            }
        }
        return sb.toString();
    }

    /* renamed from: a */
    public String getDbCode(JmReportDb jmReportDb, Map<String, Stack<Map<String, Object>>> map, Map<String, JSONObject> map2, List<JimuReportLink> list) {
        JSONObject parseObject;
        String dbCode = jmReportDb.getDbCode();
        if (null != list && list.size() > 0) {
            for (JimuReportLink jimuReportLink : list) {
                Object parameter = jimuReportLink.getParameter();
                if (null != parameter && "4".equals(jimuReportLink.getLinkType()) && null != (parseObject = JSONObject.parseObject(parameter.toString())) && parseObject.containsKey(JmConst.SUB_REPORT)) {
                    JSONArray jSONArray = parseObject.getJSONArray(JmConst.SUB_REPORT);
                    String string = parseObject.getString(JmConst.SUB_CODE);
                    String string2 = parseObject.getString(JmConst.MAIN_CODE);
                    if (dbCode.equals(string)) {
                        StringBuilder sb = new StringBuilder();
                        for (int i = 0; i < jSONArray.size(); i++) {
                            JSONObject jSONObject = jSONArray.getJSONObject(i);
                            if (jSONObject.containsKey(JmConst.SUB_PARAM)) {
                                String string3 = jSONObject.getString(JmConst.SUB_PARAM);
                                String string4 = jSONObject.getString(JmConst.MAIN_FIELD);
                                Stack<Map<String, Object>> stack = map.get(string2 + CommonConstant.UNDERSCORE + string4);
                                if (OkConvertUtils.isNotEmpty(stack)) {
                                    Map<String, Object> pop = stack.pop();
                                    if (OkConvertUtils.isNotEmpty(pop)) {
                                        Object obj = pop.get(string4);
                                        sb.append(obj).append(CommonConstant.UNDERSCORE);
                                        JSONObject jSONObject2 = map2.get(dbCode);
                                        jSONObject2.put(string3, obj);
                                        map2.put(dbCode, jSONObject2);
                                    }
                                }
                            }
                        }
                        return sb.toString();
                    }
                }
            }
            return JmConst.STRING_EMPTY;
        }
        return JmConst.STRING_EMPTY;
    }

    /* renamed from: a */
    private List<JmReportDb> filterReportDbList(List<JmReportDb> list, List<JimuReportLink> list2) {
        JmReportDb jmReportDb;
        ArrayList arrayList = new ArrayList();
        ArrayList arrayList2 = new ArrayList();
        if (list.size() > 0) {
            if (null == list2 && list2.size() == 0) {
                return list;
            }
            for (JmReportDb jmReportDb2 : list) {
                if ("4".equals(jmReportDb2.getDbType()) && null != (jmReportDb = this.reportDbDao.get(jmReportDb2.getJimuSharedSourceId()))) {
                    String dbCode = jmReportDb2.getDbCode();
                    String isPage = jmReportDb2.getIsPage();
                    BeanUtils.copyProperties(jmReportDb, jmReportDb2);
                    jmReportDb2.setDbCode(dbCode);
                    jmReportDb2.setIsPage(isPage);
                }
                boolean z = false;
                for (JimuReportLink jimuReportLink : list2) {
                    Object parameter = jimuReportLink.getParameter();
                    if (null != parameter && "4".equals(jimuReportLink.getLinkType()) && JSONObject.parseObject(parameter.toString()).getString(JmConst.MAIN_CODE).equals(jmReportDb2.getDbCode())) {
                        z = true;
                    }
                }
                if (z) {
                    arrayList.add(jmReportDb2);
                } else {
                    arrayList2.add(jmReportDb2);
                }
            }
            if (null != arrayList && arrayList.size() > 0) {
                Iterator it = arrayList2.iterator();
                while (it.hasNext()) {
                    arrayList.add((JmReportDb) it.next());
                }
                return arrayList;
            }
        }
        return list;
    }

    /* renamed from: a */
    private void processDbLinks(JmReportDb jmReportDb, Map<String, Stack<Map<String, Object>>> map, List<Map<String, Object>> list, List<JimuReportLink> list2, boolean z) {
        JSONObject parseObject;
        String dbCode = jmReportDb.getDbCode();
        for (JimuReportLink jimuReportLink : list2) {
            Object parameter = jimuReportLink.getParameter();
            if (null != parameter && "4".equals(jimuReportLink.getLinkType()) && null != (parseObject = JSONObject.parseObject(parameter.toString())) && parseObject.containsKey(JmConst.SUB_REPORT) && parseObject.getString(JmConst.MAIN_CODE).equals(dbCode)) {
                JSONArray jSONArray = parseObject.getJSONArray(JmConst.SUB_REPORT);
                for (int i = 0; i < jSONArray.size(); i++) {
                    JSONObject jSONObject = jSONArray.getJSONObject(i);
                    if (jSONObject.containsKey(JmConst.MAIN_FIELD)) {
                        String string = jSONObject.getString(JmConst.MAIN_FIELD);
                        if (OkConvertUtils.isNotEmpty(list)) {
                            String str = dbCode + CommonConstant.UNDERSCORE + string;
                            Stack<Map<String, Object>> stack = map.get(str);
                            if (null == stack) {
                                stack = new Stack<>();
                            }
                            boolean equals = "1".equals(jmReportDb.getIsList());
                            int i2 = 1;
                            if (z) {
                                i2 = equals ? list.size() : 1;
                            }
                            for (int i3 = 0; i3 < i2; i3++) {
                                stack.push(list.get(i3));
                            }
                            map.put(str, stack);
                        }
                    }
                }
            }
        }
    }

    /* renamed from: a */
    public ReportDbInfo createReportDbInfo(JmReportDb jmReportDb, JSONObject jSONObject, String str, String str2) {
        jmReportDb.getIsPage();
        JSONObject jSONObject2 = new JSONObject();
        for (String str3 : jSONObject.keySet()) {
            String string = jSONObject.getString(str3);
            if (str3.contains(str2)) {
                str3 = str3.replace(str2 + "__", JmConst.STRING_EMPTY);
            }
            jSONObject2.put(str3, string);
        }
        List<JmReportDbField> listByDbId = this.dbFieldDao.listByDbId(jmReportDb.getId());
        HashMap hashMap = new HashMap(5);
        if (listByDbId != null && listByDbId.size() > 0) {
            for (JmReportDbField jmReportDbField : listByDbId) {
                if (JmConst.DB_SEARCH_1.equals(jmReportDbField.getSearchFlag())) {
                    hashMap.put(jmReportDbField.getFieldName(), jmReportDbField);
                }
            }
        }
        ReportDbInfo reportDbInfo = new ReportDbInfo(jmReportDb.getIsPage(), jmReportDb.getIsList(), jmReportDb.getDbType());
        Object obj = JSONObject.parseObject(jmReportDb.getJsonData()).get(JmConst.JSON_DATA);
        sortDataList(jmReportDb, jSONObject, (List<Map<String, Object>>) obj);
        reportDbInfo.setList((List) convertToMap(obj, jSONObject2, hashMap).get("pageList"));
        return reportDbInfo;
    }

    /* renamed from: a */
    public static Map<String, Object> convertToMap(Object obj, JSONObject jSONObject, Map<String, JmReportDbField> map) {
        HashMap hashMap = new HashMap(5);
        ArrayList arrayList = new ArrayList();
//        for (Map map2 : (List) obj) {
        for (Map<String, Object> map2 : (List<Map<String, Object>>) obj) {
            if (validateJsonWithDbFields(jSONObject, map, (Map<String, Object>) map2)) {
                arrayList.add(map2);
            }
        }
        hashMap.put("pageList", arrayList);
        return hashMap;
    }

    /* renamed from: a */
    public static boolean validateJsonWithDbFields(JSONObject jSONObject, Map<String, JmReportDbField> map, Map<String, Object> map2) {
        for (Map.Entry<String, Object> entry : map2.entrySet()) {
            Object value = entry.getValue();
            String key = entry.getKey();
            Object obj = jSONObject.get(key);
            if ((null != obj && jSONObject.containsKey(key)) || jSONObject.containsKey(key + "_begin")) {
                JmReportDbField jmReportDbField = map.get(key);
                Object obj2 = jSONObject.get(key + "_begin");
                Object obj3 = jSONObject.get(key + "_end");
                if (null != jmReportDbField && null != value) {
                    Integer searchMode = jmReportDbField.getSearchMode();
                    String widgetType = jmReportDbField.getWidgetType();
                    String dictCode = jmReportDbField.getDictCode();
                    String valueOf = String.valueOf(value);
                    String valueOf2 = String.valueOf(obj);
                    if (null == searchMode) {
                        searchMode = 1;
                    }
                    if (OkConvertUtils.isNotEmpty(dictCode)) {
                        if ((1 == searchMode.intValue() || 2 == searchMode.intValue() || 3 == searchMode.intValue()) && !valueOf.equals(valueOf2)) {
                            return false;
                        }
                    } else {
                        if ((1 == searchMode.intValue() || 3 == searchMode.intValue()) && !valueOf.equals(valueOf2)) {
                            return false;
                        }
                        if (2 == searchMode.intValue()) {
                            String valueOf3 = String.valueOf(obj2);
                            String valueOf4 = String.valueOf(obj3);
                            if (!"number".equals(widgetType) && valueOf3.compareTo(valueOf) < 0 && valueOf.compareTo(valueOf4) > 0) {
                                return false;
                            }
                            if ("number".equals(widgetType)) {
                                Double valueOf5 = Double.valueOf(valueOf);
                                Double valueOf6 = Double.valueOf(valueOf3);
                                Double valueOf7 = Double.valueOf(valueOf4);
                                if (valueOf6.doubleValue() < valueOf5.doubleValue() && valueOf5.doubleValue() > valueOf7.doubleValue()) {
                                    return false;
                                }
                            } else {
                                continue;
                            }
                        } else {
                            continue;
                        }
                    }
                }
            }
        }
        return true;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public Map importExcel(MultipartFile file) throws IOException {
        String date;
        Workbook create = WorkbookFactory.create(file.getInputStream());
//        Sheet<Row> sheetAt = create.getSheetAt(0);
        Sheet sheetAt = create.getSheetAt(0);
        IdentityHashMap identityHashMap = new IdentityHashMap(5);
        ArrayList arrayList = new ArrayList();
        IdentityHashMap identityHashMap2 = new IdentityHashMap(5);
        ArrayList arrayList2 = new ArrayList();
        ArrayList arrayList3 = new ArrayList();
        HashMap hashMap = new HashMap(5);
        int i = 0;
//        for (Row<Cell> row : sheetAt) {
        for (Row row : sheetAt) {
            int rowNum = row.getRowNum();
            IdentityHashMap identityHashMap3 = new IdentityHashMap(5);
            IdentityHashMap identityHashMap4 = new IdentityHashMap(5);
            for (Cell cell : row) {
                String str = JmConst.STRING_EMPTY;
                IdentityHashMap identityHashMap5 = new IdentityHashMap(5);
                IdentityHashMap identityHashMap6 = new IdentityHashMap(5);
                if (cell.getCellType() != CellType.BLANK) {
                    switch (AnonymousClass3.f633a[cell.getCellType().ordinal()]) {
                        case 1:
                            if (OkConvertUtils.isNotEmpty(cell.getRichStringCellValue().getString())) {
                                identityHashMap5.put("text", cell.getRichStringCellValue().getString());
                                break;
                            }
                            break;
                        case 2:
                            String dataFormatString = cell.getCellStyle().getDataFormatString();
                            if (DateUtil.isCellDateFormatted(cell) || !JmConst.GENERAL_NUMBER.equals(dataFormatString)) {
                                Date dateCellValue = cell.getDateCellValue();
                                if (OkConvertUtils.isNotEmpty(dataFormatString)) {
                                    date = formatDate(dataFormatString, dateCellValue, str);
                                } else {
                                    date = cell.getDateCellValue().toString();
                                }
                                identityHashMap5.put("text", date);
                                break;
                            } else {
                                str = "number";
                                identityHashMap5.put("text", new BigDecimal(cell.getNumericCellValue()).toPlainString());
                                break;
                            }
                        case 3:
                            identityHashMap5.put("text", cell.getRichStringCellValue());
                            break;
                    }
                    int columnIndex = cell.getColumnIndex();
                    MergedResult m946a = mergeCells(sheetAt, rowNum, columnIndex, arrayList2);
                    if (m946a.isMerged()) {
                        int[] iArr = new int[0];
                        int[] iArr2 = {m946a.getEndRow() - m946a.getStartRow(), m946a.getEndCol() - m946a.getStartCol()};
                        String str2 = m946a.getEndRow() + JmConst.COMMA + m946a.getStartRow() + JmConst.COMMA + m946a.getEndCol() + JmConst.COMMA + m946a.getStartCol();
                        if (!arrayList3.contains(str2)) {
                            identityHashMap5.put(JmConst.JSON_MERGE, iArr2);
                            arrayList3.add(str2);
                        }
                    }
                    CellStyle cellStyle = cell.getCellStyle();
                    Map<String, Object> hashMap2 = new HashMap(5);
                    if (cellStyle instanceof XSSFCellStyle) {
                        hashMap2 = createXSSFCellStyleMap((XSSFCellStyle) cellStyle, cell, m946a.isMerged());
                    }
                    if (cellStyle instanceof HSSFCellStyle) {
                        hashMap2 = createCellStyleMap((HSSFCellStyle) cellStyle, cell, m946a.isMerged(), (HSSFWorkbook) create);
                    }
                    if (OkConvertUtils.isNotEmpty(str)) {
                        hashMap2.put(JmConst.JSON_FORMAT, str);
                    }
                    arrayList.add(hashMap2);
                    identityHashMap6.put(JmConst.CELL_WIDTH, Integer.valueOf((int) sheetAt.getColumnWidthInPixels(columnIndex)));
                    hashMap.put(Integer.valueOf(columnIndex), identityHashMap6);
                    identityHashMap5.put(JmConst.CELL_STYLE, Integer.valueOf(i));
                    identityHashMap4.put(Integer.valueOf(columnIndex), identityHashMap5);
                    i++;
                } else {
                    int columnIndex2 = cell.getColumnIndex();
                    MergedResult m946a2 = mergeCells(sheetAt, rowNum, columnIndex2, arrayList2);
                    if (m946a2.isMerged()) {
                        int[] iArr3 = new int[0];
                        int[] iArr4 = {m946a2.getEndRow() - m946a2.getStartRow(), m946a2.getEndCol() - m946a2.getStartCol()};
                        if (!arrayList3.contains(iArr4[0] + JmConst.COMMA + iArr4[1])) {
                            identityHashMap5.put(JmConst.JSON_MERGE, iArr4);
                            arrayList3.add(iArr4[0] + JmConst.COMMA + iArr4[1]);
                        }
                    }
                    if (!m946a2.isMerged()) {
                        CellStyle cellStyle2 = cell.getCellStyle();
                        Map<String, Object> hashMap3 = new HashMap(5);
                        if (cellStyle2 instanceof XSSFCellStyle) {
                            hashMap3 = createXSSFCellStyleMap((XSSFCellStyle) cellStyle2, cell, m946a2.isMerged());
                        }
                        if (cellStyle2 instanceof HSSFCellStyle) {
                            hashMap3 = createCellStyleMap((HSSFCellStyle) cellStyle2, cell, m946a2.isMerged(), (HSSFWorkbook) create);
                        }
                        arrayList.add(hashMap3);
                        identityHashMap5.put(JmConst.JSON_STYLES, Integer.valueOf(i));
                        identityHashMap4.put(Integer.valueOf(columnIndex2), identityHashMap5);
                        i++;
                    }
                }
                identityHashMap.put(JmConst.JSON_STYLES, arrayList);
                identityHashMap3.put(JmConst.JSON_CELLS, identityHashMap4);
                identityHashMap3.put("height", Double.valueOf(row.getHeightInPoints() + 9.5d));
            }
            if (OkConvertUtils.isNotEmpty(identityHashMap3)) {
                identityHashMap2.put(Integer.valueOf(rowNum), identityHashMap3);
            }
            identityHashMap.put(JmConst.JSON_ROWS, identityHashMap2);
            identityHashMap.put(JmConst.JSON_MERGES, arrayList2);
            identityHashMap.put(JmConst.JSON_COLS, hashMap);
        }
        return identityHashMap;
    }

    /* compiled from: JimuReportServiceImpl.java */
    /* renamed from: org.jeecg.modules.jmreport.desreport.service.a.f$3, reason: invalid class name */
    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/f$3.class */
    static /* synthetic */ class AnonymousClass3 {

        /* renamed from: a */
        static final /* synthetic */ int[] f633a = new int[CellType.values().length];

        static {
            try {
                f633a[CellType.STRING.ordinal()] = 1;
            } catch (NoSuchFieldError e) {
            }
            try {
                f633a[CellType.NUMERIC.ordinal()] = 2;
            } catch (NoSuchFieldError e2) {
            }
            try {
                f633a[CellType.BOOLEAN.ordinal()] = 3;
            } catch (NoSuchFieldError e3) {
            }
        }
    }

    /* renamed from: a */
    private Map<String, Object> createCellStyleMap(HSSFCellStyle hSSFCellStyle, Cell cell, boolean z, HSSFWorkbook hSSFWorkbook) {
        String m942a;
        HashMap hashMap = new HashMap(5);
        HashMap hashMap2 = new HashMap(5);
        HashMap hashMap3 = new HashMap(5);
        String fontName = ((HSSFCell) cell).getCellStyle().getFont(hSSFWorkbook).getFontName();
        if (OkConvertUtils.isNotEmpty(fontName)) {
            hashMap3.put("name", fontName);
        }
        if (((HSSFCell) cell).getCellStyle().getFont(hSSFWorkbook).getBold()) {
            hashMap3.put(JmConst.BOLD, true);
        }
        if (((HSSFCell) cell).getCellStyle().getFont(hSSFWorkbook).getItalic()) {
            hashMap3.put(JmConst.ITALIC, true);
        }
        if (((HSSFCell) cell).getCellStyle().getFont(hSSFWorkbook).getStrikeout()) {
            hashMap.put(JmConst.STRIKE, true);
        }
        if (((HSSFCell) cell).getCellStyle().getFont(hSSFWorkbook).getUnderline() > 0) {
            hashMap.put(JmConst.UNDERLINE, true);
        }
        if (((HSSFCell) cell).getCellStyle().getFont(hSSFWorkbook).getBold()) {
            hashMap3.put(JmConst.BOLD, true);
        }
        hashMap3.put(JmConst.SIZE, Short.valueOf(((HSSFCell) cell).getCellStyle().getFont(hSSFWorkbook).getFontHeightInPoints()));
        if (hSSFCellStyle.getBorderBottom() == BorderStyle.THIN) {
            hashMap2.put(JmConst.BOTTOM, new String[]{"thin", getColorHex(hSSFCellStyle.getBottomBorderColor(), hSSFWorkbook)});
        }
        if (hSSFCellStyle.getBorderBottom() == BorderStyle.THIN) {
            hashMap2.put(JmConst.LEFT, new String[]{"thin", getColorHex(hSSFCellStyle.getLeftBorderColor(), hSSFWorkbook)});
        }
        if (hSSFCellStyle.getBorderBottom() == BorderStyle.THIN) {
            hashMap2.put("right", new String[]{"thin", getColorHex(hSSFCellStyle.getRightBorderColor(), hSSFWorkbook)});
        }
        if (hSSFCellStyle.getBorderBottom() == BorderStyle.THIN) {
            hashMap2.put(JmConst.TOP, new String[]{"thin", getColorHex(hSSFCellStyle.getTopBorderColor(), hSSFWorkbook)});
        }
        if (hSSFCellStyle.getAlignment() == HorizontalAlignment.CENTER) {
            hashMap.put(JmConst.ALIGN, JmConst.CENTER);
        }
        if (hSSFCellStyle.getBorderBottom() == BorderStyle.THIN && hSSFCellStyle.getBorderLeft() == BorderStyle.THIN && hSSFCellStyle.getBorderTop() == BorderStyle.THIN && z) {
            hashMap2.put("right", new String[]{"thin", getColorHex(hSSFCellStyle.getLeftBorderColor(), hSSFWorkbook)});
        }
        if (hSSFCellStyle.getBorderBottom() != BorderStyle.NONE || hSSFCellStyle.getBorderBottom() != BorderStyle.NONE || hSSFCellStyle.getBorderLeft() != BorderStyle.NONE || hSSFCellStyle.getBorderTop() != BorderStyle.NONE) {
            hashMap.put(JmConst.BORDER, hashMap2);
        }
        hashMap.put(JmConst.COLOR, getColorHex(((HSSFCell) cell).getCellStyle().getFont(hSSFWorkbook).getColor(), hSSFWorkbook));
        short fillForegroundColor = hSSFCellStyle.getFillForegroundColor();
        if (64 == fillForegroundColor) {
            m942a = "#ffffff";
        } else {
            m942a = getColorHex(fillForegroundColor, hSSFWorkbook);
        }
        hashMap.put(JmConst.BG_COLOR, m942a);
        hashMap.put(JmConst.FONT, hashMap3);
        return hashMap;
    }

    /* renamed from: a */
    private String formatDate(String str, Date date, String str2) {
        String m307a;
        int m308a;
        if (JmConst.YYYY_MM_DD_1.equals(str)) {
            m307a = ExcelUtil.formatDate(date, DateUtils.YYYY_N_MM_Y_DD_R);
        } else if (JmConst.YYYY_MM_DD_2.equals(str)) {
            m307a = ExcelUtil.formatDate(date, "yyyy/MM/dd");
        } else if (JmConst.HH_MM_SS.equals(str)) {
            m307a = ExcelUtil.formatDate(date, DateUtils.HH_MM_SS);
        } else if (JmConst.YYYY_MM_DD_HH_MM_SS.equals(str)) {
            m307a = ExcelUtil.formatDate(date, "yyyy/MM/dd HH:mm:ss");
        } else {
            if (str.contains(JmConst.YYYY_YEAR)) {
                str2 = str2 + "yyyy";
            }
            if (str.contains(JmConst.MM_MOUTH) && (1 == (m308a = ExcelUtil.countOccurrences(str, JmConst.MM_MOUTH)) || 3 == m308a)) {
                if (OkConvertUtils.isNotEmpty(str2)) {
                    str2 = str2 + "-MM";
                } else {
                    str2 = str2 + "MM";
                }
            }
            if (str.contains(JmConst.DD_DAY)) {
                str2 = str2 + "-dd";
            }
            if (str.contains(JmConst.HH_HOUR)) {
                str2 = str2 + " HH";
            }
            if (str.contains(JmConst.MM_MINUTE)) {
                if (OkConvertUtils.isNotEmpty(str2)) {
                    str2 = str2 + ":mm";
                } else {
                    str2 = str2 + JmConst.MM_MINUTE;
                }
            }
            if (str.contains(JmConst.SS_SECOND)) {
                str2 = str2 + ":ss";
            }
            m307a = ExcelUtil.formatDate(date, str2);
        }
        return m307a;
    }

    /* renamed from: a */
    private Map<String, Object> createXSSFCellStyleMap(XSSFCellStyle xSSFCellStyle, Cell cell, boolean z) {
        byte[] rgb;
        HashMap hashMap = new HashMap(5);
        HashMap hashMap2 = new HashMap(5);
        HashMap hashMap3 = new HashMap(5);
        String fontName = ((XSSFCell) cell).getCellStyle().getFont().getFontName();
        if (OkConvertUtils.isNotEmpty(fontName)) {
            hashMap3.put("name", fontName);
        }
        if (((XSSFCell) cell).getCellStyle().getFont().getBold()) {
            hashMap3.put(JmConst.BOLD, true);
        }
        if (((XSSFCell) cell).getCellStyle().getFont().getItalic()) {
            hashMap3.put(JmConst.ITALIC, true);
        }
        if (((XSSFCell) cell).getCellStyle().getFont().getStrikeout()) {
            hashMap.put(JmConst.STRIKE, true);
        }
        if (((XSSFCell) cell).getCellStyle().getFont().getUnderline() > 0) {
            hashMap.put(JmConst.UNDERLINE, true);
        }
        hashMap3.put(JmConst.SIZE, Short.valueOf(((XSSFCell) cell).getCellStyle().getFont().getFontHeightInPoints()));
        if (xSSFCellStyle.getBorderBottom() == BorderStyle.THIN) {
            hashMap2.put(JmConst.BOTTOM, new String[]{"thin", getXSSFColorHex(xSSFCellStyle.getBottomBorderXSSFColor())});
        }
        if (xSSFCellStyle.getBorderLeft() == BorderStyle.THIN) {
            hashMap2.put(JmConst.LEFT, new String[]{"thin", getXSSFColorHex(xSSFCellStyle.getLeftBorderXSSFColor())});
        }
        if (xSSFCellStyle.getBorderRight() == BorderStyle.THIN) {
            hashMap2.put("right", new String[]{"thin", getXSSFColorHex(xSSFCellStyle.getLeftBorderXSSFColor())});
        }
        if (xSSFCellStyle.getBorderTop() == BorderStyle.THIN) {
            hashMap2.put(JmConst.TOP, new String[]{"thin", getXSSFColorHex(xSSFCellStyle.getLeftBorderXSSFColor())});
        }
        if (xSSFCellStyle.getAlignment() == HorizontalAlignment.CENTER) {
            hashMap.put(JmConst.ALIGN, JmConst.CENTER);
        }
        if (xSSFCellStyle.getBorderBottom() == BorderStyle.THIN && xSSFCellStyle.getBorderLeft() == BorderStyle.THIN && xSSFCellStyle.getBorderTop() == BorderStyle.THIN && z) {
            hashMap2.put("right", new String[]{"thin", getXSSFColorHex(xSSFCellStyle.getLeftBorderXSSFColor())});
        }
        if (xSSFCellStyle.getBorderRight() != BorderStyle.NONE || xSSFCellStyle.getBorderBottom() != BorderStyle.NONE || xSSFCellStyle.getBorderLeft() != BorderStyle.NONE || xSSFCellStyle.getBorderTop() != BorderStyle.NONE) {
            hashMap.put(JmConst.BORDER, hashMap2);
        }
        XSSFFont font = ((XSSFCell) cell).getCellStyle().getFont();
        if (font.getXSSFColor() != null) {
            byte[] rgb2 = font.getXSSFColor().getRGB();
            if (rgb2.length > 2) {
                hashMap.put(JmConst.COLOR, String.format("#%02X%02X%02X", Byte.valueOf(rgb2[0]), Byte.valueOf(rgb2[1]), Byte.valueOf(rgb2[2])));
            }
        }
        XSSFColor fillForegroundXSSFColor = xSSFCellStyle.getFillForegroundXSSFColor();
        if (null != fillForegroundXSSFColor && null != (rgb = fillForegroundXSSFColor.getRGB())) {
            String str = "#" + String.format("%02X", Byte.valueOf(rgb[0])) + String.format("%02X", Byte.valueOf(rgb[1])) + String.format("%02X", Byte.valueOf(rgb[2]));
            hashMap.put(JmConst.BG_COLOR, getXSSFColorHex(fillForegroundXSSFColor));
        }
        hashMap.put(JmConst.FONT, hashMap3);
        return hashMap;
    }

    /* renamed from: a */
    public String getColorHex(short s, HSSFWorkbook hSSFWorkbook) {
        HSSFColor color = hSSFWorkbook.getCustomPalette().getColor(s);
        if (color != null) {
            short[] triplet = color.getTriplet();
            return 3 == triplet.length ? "#" + String.format("%02X", Short.valueOf(triplet[0])) + String.format("%02X", Short.valueOf(triplet[1])) + String.format("%02X", Short.valueOf(triplet[2])) : "#000000";
        }
        return "#000000";
    }

    /* renamed from: a */
    public String getXSSFColorHex(XSSFColor xSSFColor) {
        byte[] rgb;
        return (xSSFColor == null || null == (rgb = xSSFColor.getRGB())) ? "#000000" : "#" + String.format("%02X", Byte.valueOf(rgb[0])) + String.format("%02X", Byte.valueOf(rgb[1])) + String.format("%02X", Byte.valueOf(rgb[2]));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public boolean excelQueryName(JimuReport design) {
        boolean z = false;
        String str = null;
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            str = OkConvertUtils.getString(this.jimuTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT);
        }
        if (OkConvertUtils.isNotEmpty(design.getId())) {
            JimuReport jimuReport = this.reportDao.get(design.getId());
            if (null != jimuReport && jimuReport.getName() != null) {
                if (!jimuReport.getName().equals(design.getName())) {
                    if (this.reportDao.getCountByName(design.getName(), str).intValue() == 0) {
                        z = true;
                    }
                } else {
                    z = true;
                }
            } else if (this.reportDao.getCountByName(design.getName(), str).intValue() == 0) {
                z = true;
            }
        } else if (this.reportDao.getCountByName(design.getName(), str).intValue() == 0) {
            z = true;
        }
        return z;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    @Transactional(rollbackFor = {Exception.class})
    public void reportCopy(JimuReport report) {
        String str;
        String str2;
        JimuReport jimuReport = this.reportDao.get(report.getId());
        if (jimuReport != null) {
            jimuReport.setId(String.valueOf(SnowflakeIdWorker.generateId()));
            String format = String.format("%04d", Integer.valueOf(new Random().nextInt(9999)));
            if (jimuReport.getName().indexOf(JmConst.JI_MU_COPY_SUFFIX) == -1 && jimuReport.getCode().indexOf("__") == -1) {
                str = jimuReport.getCode() + "__" + format;
                str2 = jimuReport.getName() + JmConst.JI_MU_COPY_SUFFIX + format;
            } else {
                String code = jimuReport.getCode();
                if (code.length() > 14) {
                    code = code.substring(0, 14);
                }
                str = code + "__" + format;
                int length = jimuReport.getName().length();
                if (jimuReport.getName().indexOf(JmConst.JI_MU_COPY_SUFFIX) > 0) {
                    length = jimuReport.getName().indexOf(JmConst.JI_MU_COPY_SUFFIX);
                }
                str2 = jimuReport.getName().substring(0, length) + JmConst.JI_MU_COPY_SUFFIX + format;
            }
            if (OkConvertUtils.isNotEmpty(jimuReport.getTemplate()) && JmConst.TEMPLATE_FLAG_1.equals(jimuReport.getTemplate())) {
                jimuReport.setType(String.valueOf(JmConst.TEMPLATE_FLAG_0));
            }
            jimuReport.setName(str2);
            jimuReport.setCode(str);
            jimuReport.setTemplate(0);
            jimuReport.setCreateBy(report.getCreateBy());
            jimuReport.setCreateTime(report.getCreateTime());
            jimuReport.setViewCount(0L);
            jimuReport.setUpdateTime(null);
            jimuReport.setUpdateBy(null);
            this.reportDao.insert(jimuReport);
        }
        JSONObject jsonStrJson = jimuReport.getJsonStrJson();
        Object obj = jsonStrJson.get("chartList");
        List<JmReportDb> selectList = this.reportDbDao.selectList(report.getId());
        if (selectList.size() > 0) {
            for (JmReportDb jmReportDb : selectList) {
                List<JmReportDbField> listByDbId = this.dbFieldDao.listByDbId(jmReportDb.getId());
                List<JmReportDbParam> list = this.dbParamDao.list(jmReportDb.getId());
                String id = jmReportDb.getId();
                jmReportDb.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                jmReportDb.setJimuReportId(jimuReport.getId());
                if (OkConvertUtils.isNotEmpty(obj)) {
                    obj = filterJsonArray((JSONArray) obj, id, jmReportDb.getId());
                }
                this.reportDbDao.insert(jmReportDb);
                if (listByDbId.size() > 0) {
                    for (JmReportDbField jmReportDbField : listByDbId) {
                        jmReportDbField.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                        jmReportDbField.setJimuReportDbId(jmReportDb.getId());
                        this.dbFieldDao.insert(jmReportDbField);
                    }
                }
                if (list.size() > 0) {
                    for (JmReportDbParam jmReportDbParam : list) {
                        jmReportDbParam.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                        jmReportDbParam.setJimuReportHeadId(jmReportDb.getId());
                        this.dbParamDao.insert(jmReportDbParam);
                    }
                }
            }
        }
        updateString(report.getId(), jimuReport.getId());
        if (OkConvertUtils.isNotEmpty(obj)) {
            jsonStrJson.put("chartList", obj);
            jimuReport.setJsonStrJson(jsonStrJson);
            this.reportDao.update(jimuReport);
        }
    }

    /* renamed from: a */
    private JSONArray filterJsonArray(JSONArray jSONArray, String str, String str2) {
        int i = 0;
        Iterator it = jSONArray.iterator();
        while (it.hasNext()) {
            JSONObject jSONObject = (JSONObject) it.next();
            Object obj = OkConvertUtils.isNotEmpty(jSONObject.get(JmConst.JSON_EXP_DATA)) ? jSONObject.get(JmConst.JSON_EXP_DATA) : jSONObject.get(JmDesignerConstant.EXT_DATA);
            if (OkConvertUtils.isNotEmpty(obj)) {
                JSONObject jSONObject2 = (JSONObject) obj;
                Object obj2 = jSONObject2.get(JmConst.JSON_DATA_ID);
                if (OkConvertUtils.isNotEmpty(obj2) && str.equals(obj2)) {
                    jSONObject2.put(JmConst.JSON_DATA_ID, str2);
                    jSONObject.put(JmDesignerConstant.EXT_DATA, jSONObject2);
                    jSONArray.set(i, jSONObject);
                }
            }
            i++;
        }
        return jSONArray;
    }

    /* renamed from: b */
    private void updateString(String str, String str2) {
        List<JimuReportLink> linkData = this.jimuReportLinkDao.getLinkData("4", str);
        if (!OkConvertUtils.isEmptyIterable(linkData)) {
            for (JimuReportLink jimuReportLink : linkData) {
                if ("4".equals(jimuReportLink.getLinkType())) {
                    jimuReportLink.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                    jimuReportLink.setReportId(str2);
                    this.jimuReportLinkDao.insert(jimuReportLink);
                }
            }
        }
    }

    /* renamed from: a */
    private MergedResult mergeCells(Sheet sheet, int i, int i2, List<String> list) {
        int numMergedRegions = sheet.getNumMergedRegions();
        for (int i3 = 0; i3 < numMergedRegions; i3++) {
            CellRangeAddress mergedRegion = sheet.getMergedRegion(i3);
            int firstColumn = mergedRegion.getFirstColumn();
            int lastColumn = mergedRegion.getLastColumn();
            int firstRow = mergedRegion.getFirstRow();
            int lastRow = mergedRegion.getLastRow();
            if (i >= firstRow && i <= lastRow && i2 >= firstColumn && i2 <= lastColumn) {
                String formatAsString = mergedRegion.formatAsString();
                if (!list.contains(formatAsString)) {
                    list.add(formatAsString);
                }
                return new MergedResult(true, firstRow, lastRow, firstColumn, lastColumn);
            }
        }
        return new MergedResult(false, 0, 0, 0, 0);
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v69, types: [java.util.List] */
    /* JADX WARN: Type inference failed for: r0v73, types: [java.util.List] */
    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public Map getApiData(JmReportDb db, String token, JSONObject requestParam) {
        String m1163a;
        String apiUrl = db.getApiUrl();
        Map hashMap = new HashMap(5);
        if (OkConvertUtils.isNotEmpty(token)) {
            hashMap = this.jimuTokenClient.getUserInfo(token);
        }
        String m1193j = JmReportUtil.getFullUrl(JmReportUtil.replaceDomainUrl(apiUrl, (Map<String, Object>) hashMap, this.jmBaseConfig.getApiBasePath()));
        log.debug("  原始 apiUrl=" + m1193j + " , token=" + token);
        String replaceAll = m1193j.replaceAll("\\$\\{.*\\}", JmConst.STRING_EMPTY);
        log.debug("  替换${} apiUrl=" + replaceAll);
        if ("0".equals(db.getApiMethod())) {
            for (String str : requestParam.keySet()) {
                String string = requestParam.getString(str);
                if (replaceAll.indexOf(str + "=") < 0) {
                    if (replaceAll.indexOf(JmConst.API_QUESTION_MARK) > 0) {
                        replaceAll = replaceAll + JmConst.ALSO + str + "=" + string;
                    } else {
                        replaceAll = replaceAll + JmConst.API_QUESTION_MARK + str + "=" + string;
                    }
                } else if (OkConvertUtils.isNotEmpty(string)) {
                    int indexOf = replaceAll.indexOf(str + "=");
                    int indexOf2 = replaceAll.indexOf(JmConst.ALSO, indexOf);
                    if (indexOf2 > 0) {
                        replaceAll = replaceAll.replace(replaceAll.substring(indexOf, indexOf2), str + "=" + string);
                    } else {
                        replaceAll = replaceAll.replace(replaceAll.substring(indexOf), str + "=" + string);
                    }
                }
            }
            m1163a = JmReportUtil.getApiResponse(JmReportUtil.encodeUrlParams(replaceAll), token);
        } else {
            m1163a = JmReportUtil.postJsonResponse(replaceAll, token, requestParam);
        }
        HashMap hashMap2 = new HashMap(5);
        try {
            JSONObject jSONObject = new JSONObject();
            if (OkConvertUtils.isNotEmpty(m1163a)) {
                jSONObject = JSONObject.parseObject(m1163a.toString());
            }
            String str2 = JmConst.STRING_EMPTY;
            String str3 = JmConst.STRING_EMPTY;
            String str4 = JmConst.STRING_EMPTY;
            String str5 = JmConst.STRING_EMPTY;
            String apiConvert = db.getApiConvert();
            if (OkConvertUtils.isEmpty(apiConvert)) {
                if (jSONObject.containsKey(JmConst.JSON_DATA) && OkConvertUtils.isNotEmpty(jSONObject.get(JmConst.JSON_DATA))) {
                    str2 = jSONObject.get(JmConst.JSON_DATA).toString();
                }
                if (jSONObject.containsKey(JmConst.JSON_LINKS) && OkConvertUtils.isNotEmpty(jSONObject.get(JmConst.JSON_DATA))) {
                    str3 = jSONObject.get(JmConst.JSON_LINKS).toString();
                }
                if (jSONObject.containsKey(JmConst.JSON_TOTAL)) {
                    if (jSONObject.get(JmConst.JSON_TOTAL) != null) {
                        str4 = jSONObject.get(JmConst.JSON_TOTAL).toString();
                    } else {
                        str4 = "0";
                    }
                }
                if (jSONObject.containsKey(JmConst.JSON_COUNT)) {
                    if (jSONObject.get(JmConst.JSON_COUNT) != null) {
                        str5 = jSONObject.get(JmConst.JSON_COUNT).toString();
                    } else {
                        str5 = "0";
                    }
                }
            } else {
                Object bean = JimuSpringContextUtils.getBean(apiConvert);
                if (bean != null && (bean instanceof ApiDataConvertAdapter)) {
                    ApiDataConvertAdapter apiDataConvertAdapter = (ApiDataConvertAdapter) bean;
                    str2 = apiDataConvertAdapter.getData(jSONObject);
                    str3 = apiDataConvertAdapter.getLinks(jSONObject);
                    str4 = apiDataConvertAdapter.getTotal(jSONObject);
                    str5 = apiDataConvertAdapter.getCount(jSONObject);
                } else {
                    throw new JimuReportException("api转换器不识别，请确认!");
                }
            }
            Object arrayList = new ArrayList();
            if (OkConvertUtils.isNotEmpty(str2)) {
                Object parse = JSON.parse(str2);
                if (parse instanceof JSONObject) {
//                    arrayList = Collections.singletonList(((JSONObject) parse).toJavaObject(new TypeReference<Map<String, Object>>() { // from class: org.jeecg.modules.jmreport.desreport.service.a.f.2
                    arrayList = Collections.singletonList(((JSONObject) parse).toJavaObject(new TypeReference<Map<String, Object>>() {            }));
                } else {
                    arrayList = (ArrayList) parse;
                }
            }
            List list = (List) JSON.parseObject(str3, List.class);
            hashMap2.put(JmConst.DATA_LIST, arrayList);
            hashMap2.put(JmConst.LINK_LIST, list);
            hashMap2.put(JmConst.JSON_TOTAL, str4);
            hashMap2.put(JmConst.JSON_COUNT, str5);
            if (null != arrayList) {
                log.debug("报表API请求结果返回数量：" + ((List)arrayList).size());
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return hashMap2;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public String getExportReportConfigJsonString(String id) throws Exception {
        HashMap hashMap = new HashMap(5);
        JimuReport jimuReport = this.reportDao.get(id);
        hashMap.put(JmConst.EXPORT_REPORT_KEY, CommonUtils.urlEncodeObject(jimuReport));
        List<JmReportDb> selectList = this.reportDbDao.selectList(id);
        hashMap.put(JmConst.EXPORT_DB_KEY, CommonUtils.urlEncodeObject(selectList));
        if (selectList != null && selectList.size() > 0) {
            for (JmReportDb jmReportDb : selectList) {
                List<JmReportDbField> listByDbId = this.dbFieldDao.listByDbId(jmReportDb.getId());
                if (listByDbId != null && listByDbId.size() > 0) {
                    hashMap.put(JmConst.EXPORT_DBFIELD_KEY + jmReportDb.getId(), CommonUtils.urlEncodeObject(listByDbId));
                    Iterator<JmReportDbField> it = listByDbId.iterator();
                    while (it.hasNext()) {
                        updateMapWithKey(hashMap, it.next().getDictCode());
                    }
                }
                List<JmReportDbParam> list = this.dbParamDao.list(jmReportDb.getId());
                if (list != null && list.size() > 0) {
                    hashMap.put(JmConst.EXPORT_DBPARAM_KEY + jmReportDb.getId(), CommonUtils.urlEncodeObject(list));
                    Iterator<JmReportDbParam> it2 = list.iterator();
                    while (it2.hasNext()) {
                        updateMapWithKey(hashMap, it2.next().getDictCode());
                    }
                }
            }
        }
        List<JimuReportLink> linkDataByReportId = this.jimuReportLinkDao.getLinkDataByReportId(id);
        JSONObject jSONObject = jimuReport.getJsonStrJson().getJSONObject(JmConst.JSON_ROWS);
        if (OkConvertUtils.isNotEmpty(jSONObject)) {
            ArrayList arrayList = new ArrayList();
            jSONObject.values().stream().filter(Objects::nonNull).filter(obj -> {
                return obj instanceof JSONObject;
            }).map(obj2 -> {
                return (JSONObject) obj2;
            }).forEach(jSONObject2 -> {
                if (jSONObject2.containsKey(JmConst.JSON_CELLS)) {
                    jSONObject2.getJSONObject(JmConst.JSON_CELLS).values().stream().filter(Objects::nonNull).filter(obj3 -> {
                        return obj3 instanceof JSONObject;
                    }).map(obj4 -> {
                        return (JSONObject) obj4;
                    }).filter(_jSONObject2 -> {
                        return _jSONObject2.containsKey("linkIds");
                    }).forEach(jSONObject3 -> {
                        String[] split = jSONObject3.getString("linkIds").split(JmConst.COMMA);
                        if (OkConvertUtils.isNotEmpty(split)) {
                            arrayList.addAll(Arrays.asList(split));
                        }
                    });
                }
            });
            if (OkConvertUtils.isNotEmpty(arrayList)) {
                List<JimuReportLink> queryByIds = this.jimuReportLinkDao.queryByIds(arrayList);
                if (OkConvertUtils.isNotEmpty(queryByIds)) {
                    linkDataByReportId.addAll(queryByIds);
                }
            }
        }
        if (OkConvertUtils.isNotEmpty(linkDataByReportId)) {
            hashMap.put(JmConst.EXPORT_LINK_KEY, CommonUtils.urlEncodeObject(new ArrayList(((Map) linkDataByReportId.stream().collect(Collectors.toMap((v0) -> {
                return v0.getId();
            }, jimuReportLink -> {
                return jimuReportLink;
            }, (jimuReportLink2, jimuReportLink3) -> {
                return jimuReportLink2;
            }))).values())));
        }
        return JmReportUtil.mapToJsonString(hashMap);
    }

    /* renamed from: a */
    private void updateMapWithKey(Map<String, Object> map, String str) {
        if (StringUtils.isNotBlank(str)) {
            JimuReportDict byCode = this.dictService.getByCode(str);
            if (OkConvertUtils.isNotEmpty(byCode)) {
                map.put(JmConst.EXPORT_DICT_KEY + str, CommonUtils.urlEncodeObject(byCode));
                map.put(JmConst.EXPORT_DICTITEM_KEY + byCode.getId(), CommonUtils.urlEncodeObject(this.jimuDictItemService.selectItemsByMainId(byCode.getId())));
            }
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    @Transactional(rollbackFor = {Exception.class})
    public void importReportJson(MultipartFile file, String type) throws Exception {
        String m1216a = JsonUtil.m1216a(file.getInputStream());
        if (StringUtils.isNotBlank(m1216a)) {
            String username = this.jimuTokenClient.getUsername();
            String tenantId = this.jimuTokenClient.getTenantId();
            HashMap hashMap = new HashMap(5);
            JSONObject parseObject = JSONObject.parseObject(m1216a);
            if (parseObject.containsKey(JmConst.EXPORT_REPORT_KEY)) {
                JimuReport jimuReport = (JimuReport) JSONObject.parseObject(URLDecoder.decode(parseObject.getString(JmConst.EXPORT_REPORT_KEY), "UTF-8")).toJavaObject(JimuReport.class);
                String id = jimuReport.getId();
                jimuReport.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                jimuReport.setCode(CommonUtils.formatDateCustom(new Date(), "yyyyMMddHHmmss"));
                jimuReport.setViewCount(0L);
                jimuReport.setTenantId(tenantId);
                jimuReport.setDelFlag(CommonConstant.ZERO);
                jimuReport.setTemplate(JmConst.TEMPLATE_FLAG_0);
                jimuReport.setCreateBy(username);
                jimuReport.setCreateTime(new Date());
                if (OkConvertUtils.isNotEmpty(type)) {
                    jimuReport.setType(type);
                } else {
                    jimuReport.setType("0");
                }
                this.reportDao.insert(jimuReport);
                hashMap.put(id, jimuReport.getId());
                m950b(hashMap, parseObject, jimuReport);
                updateMapWithJson(hashMap, parseObject, jimuReport);
                jimuReport.setJsonStrJson(JSONObject.parseObject(CommonUtils.replacePlaceholders(jimuReport.getJsonStrJson().toJSONString(), hashMap)));
                this.reportDao.update(jimuReport);
            }
        }
    }

    /* renamed from: a */
    private void updateMapWithJson(Map<String, String> map, JSONObject jSONObject, JimuReport jimuReport) throws UnsupportedEncodingException {
        if (jSONObject.containsKey(JmConst.EXPORT_LINK_KEY)) {
            String string = jSONObject.getString(JmConst.EXPORT_LINK_KEY);
            if (OkConvertUtils.isNotEmpty(string)) {
                JSONArray.parseArray(URLDecoder.decode(string, "UTF-8"), JimuReportLink.class).forEach(jimuReportLink -> {
                    if (jimuReportLink.getLinkType().equalsIgnoreCase("0")) {
                        updateMapWithLink((Map<String, String>) map, jimuReport, jimuReportLink);
                        return;
                    }
                    String id = jimuReportLink.getId();
                    String valueOf = String.valueOf(SnowflakeIdWorker.generateId());
                    jimuReportLink.setId(valueOf);
                    jimuReportLink.setReportId(jimuReport.getId());
                    String str = (String) jimuReportLink.getParameter();
                    if (OkConvertUtils.isNotEmpty(str)) {
                        jimuReportLink.setParameter(CommonUtils.replacePlaceholders(str, (Map<String, String>) map));
                    }
                    this.jimuReportLinkDao.insert(jimuReportLink);
                    map.put(id, valueOf);
                });
            }
        }
    }

    /* renamed from: a */
    private void updateMapWithLink(Map<String, String> map, JimuReport jimuReport, JimuReportLink jimuReportLink) {
        String[] strArr = {JmConst.STRING_EMPTY};
        map.forEach((str, str2) -> {
            if (str2.equals(jimuReport.getId())) {
                strArr[0] = str;
            }
        });
        if (jimuReportLink.getReportId().equalsIgnoreCase(strArr[0])) {
            List<JimuReportLink> linkDataByReportId = this.jimuReportLinkDao.getLinkDataByReportId(TEMP_PREFIX + strArr[0]);
            if (OkConvertUtils.isNotEmpty(linkDataByReportId)) {
                linkDataByReportId.forEach(jimuReportLink2 -> {
                    jimuReportLink2.setReportId(jimuReport.getId());
                    this.jimuReportLinkDao.update(jimuReportLink2);
                });
                return;
            }
            String str3 = TEMP_PREFIX + jimuReportLink.getId();
            if (OkConvertUtils.isEmpty(this.jimuReportLinkDao.get(str3))) {
                jimuReportLink.setId(str3);
                jimuReportLink.setReportId(jimuReport.getId());
                this.jimuReportLinkDao.insert(jimuReportLink);
                return;
            }
            return;
        }
        JimuReportLink jimuReportLink3 = this.jimuReportLinkDao.get(TEMP_PREFIX + jimuReportLink.getId());
        if (OkConvertUtils.isNotEmpty(jimuReportLink3)) {
            String id = jimuReportLink.getId();
            String valueOf = String.valueOf(SnowflakeIdWorker.generateId());
            jimuReportLink3.setId(valueOf);
            String str4 = (String) jimuReportLink3.getParameter();
            if (OkConvertUtils.isNotEmpty(str4)) {
                jimuReportLink3.setParameter(CommonUtils.replacePlaceholders(str4, map));
            }
            map.put(id, valueOf);
            this.jimuReportLinkDao.update(jimuReportLink3);
            return;
        }
        String id2 = jimuReportLink.getId();
        String valueOf2 = String.valueOf(SnowflakeIdWorker.generateId());
        jimuReportLink.setId(valueOf2);
        jimuReportLink.setReportId(TEMP_PREFIX + jimuReportLink.getReportId());
        String str5 = (String) jimuReportLink.getParameter();
        if (OkConvertUtils.isNotEmpty(str5)) {
            jimuReportLink.setParameter(CommonUtils.replacePlaceholders(str5, map));
        }
        map.put(id2, valueOf2);
        this.jimuReportLinkDao.insert(jimuReportLink);
    }

    /* renamed from: b */
    private void m950b(Map<String, String> map, JSONObject jSONObject, JimuReport jimuReport) throws Exception {
        if (jSONObject.containsKey(JmConst.EXPORT_DB_KEY)) {
            String username = this.jimuTokenClient.getUsername();
            this.jimuTokenClient.getTenantId();
            List<JmReportDb> parseArray = JSON.parseArray(URLDecoder.decode(jSONObject.getString(JmConst.EXPORT_DB_KEY), "UTF-8"), JmReportDb.class);
            if (!CollectionUtils.isEmpty(parseArray)) {
                for (JmReportDb jmReportDb : parseArray) {
                    String id = jmReportDb.getId();
                    String dbCode = jmReportDb.getDbCode();
                    String valueOf = String.valueOf(SnowflakeIdWorker.generateId());
                    jmReportDb.setId(valueOf);
                    jmReportDb.setDbCode(JmReportUtil.generateRandomString(10));
                    jmReportDb.setJimuReportId(jimuReport.getId());
                    jmReportDb.setCreateBy(username);
                    jmReportDb.setCreateTime(new Date());
                    this.reportDbDao.insert(jmReportDb);
                    map.put(id, valueOf);
                    map.put(dbCode, jmReportDb.getDbCode());
                    String str = JmConst.EXPORT_DBFIELD_KEY + id;
                    if (jSONObject.containsKey(str)) {
                        for (JmReportDbField jmReportDbField : JSON.parseArray(URLDecoder.decode(jSONObject.getString(str), "UTF-8"), JmReportDbField.class)) {
                            jmReportDbField.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                            jmReportDbField.setJimuReportDbId(valueOf);
                            jmReportDbField.setCreateBy(username);
                            jmReportDbField.setCreateTime(new Date());
                            this.dbFieldDao.insert(jmReportDbField);
                            String m951a = decodeJsonString(jSONObject, jmReportDbField.getDictCode());
                            if (StringUtils.isNotBlank(m951a)) {
                                jmReportDbField.setDictCode(m951a);
                                this.dbFieldDao.update(jmReportDbField);
                            }
                        }
                    }
                    String str2 = JmConst.EXPORT_DBPARAM_KEY + id;
                    if (jSONObject.containsKey(str2)) {
                        for (JmReportDbParam jmReportDbParam : JSON.parseArray(URLDecoder.decode(jSONObject.getString(str2), "UTF-8"), JmReportDbParam.class)) {
                            jmReportDbParam.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                            jmReportDbParam.setJimuReportHeadId(valueOf);
                            jmReportDbParam.setCreateBy(username);
                            jmReportDbParam.setCreateTime(new Date());
                            this.dbParamDao.insert(jmReportDbParam);
                            String m951a2 = decodeJsonString(jSONObject, jmReportDbParam.getDictCode());
                            if (StringUtils.isNotBlank(m951a2)) {
                                jmReportDbParam.setDictCode(m951a2);
                                this.dbParamDao.update(jmReportDbParam);
                            }
                        }
                    }
                }
            }
        }
    }

    /* renamed from: a */
    private String decodeJsonString(JSONObject jSONObject, String str) {
        try {
            String str2 = JmConst.EXPORT_DICT_KEY + str;
            if (StringUtils.isNotBlank(str) && jSONObject.containsKey(str2) && OkConvertUtils.isEmpty(this.dictService.getByCode(str))) {
                String username = this.jimuTokenClient.getUsername();
                String tenantId = this.jimuTokenClient.getTenantId();
                JimuReportDict jimuReportDict = (JimuReportDict) JSONObject.parseObject(URLDecoder.decode(jSONObject.getString(str2), "UTF-8")).toJavaObject(JimuReportDict.class);
                String id = jimuReportDict.getId();
                jimuReportDict.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                jimuReportDict.setDictCode(str);
                jimuReportDict.setCreateBy(username);
                jimuReportDict.setCreateTime(new Date());
                jimuReportDict.setTenantId(tenantId);
                this.dictService.save(jimuReportDict);
                JSON.parseArray(URLDecoder.decode(jSONObject.getString(JmConst.EXPORT_DICTITEM_KEY + id), "UTF-8"), JimuReportDictItem.class).forEach(jimuReportDictItem -> {
                    jimuReportDictItem.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                    jimuReportDictItem.setDictId(jimuReportDict.getId());
                    jimuReportDictItem.setCreateBy(username);
                    jimuReportDictItem.setCreateTime(new Date());
                    this.jimuDictItemService.save(jimuReportDictItem);
                });
                return jimuReportDict.getDictCode();
            }
            return JmConst.STRING_EMPTY;
        } catch (UnsupportedEncodingException e) {
            log.error(e.getMessage(), e);
            return JmConst.STRING_EMPTY;
        }
    }

    /* renamed from: a */
    private String replaceSqlParams(JmReportDb jmReportDb, Map<String, String[]> map) {
        String replace = jmReportDb.getDbDynSql().replace("\n", " ");
        if (replace.contains("$")) {
            List<JmReportDbParam> list = this.dbParamDao.list(jmReportDb.getId());
            if (map.size() > 0 && !map.isEmpty()) {
                for (String str : map.keySet()) {
                    String[] strArr = map.get(str);
                    replace = replace.replace(ExpConstant.DOLLAR_PLACEHOLDER + str + "}", OkConvertUtils.join(strArr, null, 0, strArr.length));
                }
            } else {
                for (JmReportDbParam jmReportDbParam : list) {
                    replace = replace.replace(ExpConstant.DOLLAR_PLACEHOLDER + jmReportDbParam.getParamName() + "}", jmReportDbParam.getParamValue());
                }
            }
        }
        return replace;
    }

    /* renamed from: a */
    private JSONObject createJsonFromMap(JSONObject jSONObject, Map<String, String> map) {
        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        map.forEach((str, str2) -> {
            jSONObject2.put(str2, jSONObject.get(str));
        });
        map.forEach((str3, str4) -> {
            jSONObject.remove(str3);
        });
        for (String str5 : jSONObject2.keySet()) {
            jSONObject.put(str5, jSONObject2.get(str5));
        }
        return jSONObject;
    }

    /* renamed from: b */
    private JSONObject sortJsonObject(JSONObject jSONObject) {
        ArrayList<Integer> arrayList = new ArrayList();
        for (String str : jSONObject.keySet()) {
            if (OkConvertUtils.isNotEmpty(str) && !JmConst.NAN.equals(str)) {
                arrayList.add(Integer.valueOf(Integer.parseInt(str)));
            }
        }
        Collections.sort(arrayList);
        JSONArray jSONArray = new JSONArray();
        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        for (Integer num : arrayList) {
            JSONObject jSONObject3 = jSONObject.getJSONObject(String.valueOf(num));
            jSONArray.add(jSONObject3);
            jSONObject2.put(String.valueOf(num), jSONObject3);
        }
        return jSONObject2;
    }

    /* renamed from: a */
    public static Map<String, Object> convertMapToHashMap(Map<String, Object> map) {
        HashMap hashMap = new HashMap(5);
        if (map == null || map.isEmpty()) {
            return hashMap;
        }
        for (String str : map.keySet()) {
            hashMap.put(str.toLowerCase(), map.get(str));
        }
        return hashMap;
    }

    /* renamed from: a */
    public static boolean isRowEmpty(Row row) {
        if (row == null) {
            return true;
        }
        for (int firstCellNum = row.getFirstCellNum(); firstCellNum < row.getLastCellNum(); firstCellNum++) {
            Cell cell = row.getCell(firstCellNum);
            if (cell != null && cell.getCellType() != CellType.BLANK) {
                return false;
            }
        }
        return true;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public List<JmReportDbParam> queryReportParam(String reportId) {
        return this.reportDao.queryReportParam(reportId);
    }

    /* JADX WARN: Multi-variable type inference failed */
    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public List<QueryVO> getReportQueryInfo(String reportId, String params) throws Exception {
        ArrayList arrayList = null;
        List<JmReportDb> selectList = this.reportDbDao.selectList(reportId);
        String token = this.jimuTokenClient.getToken();
        Map hashMap = new HashMap(5);
        if (OkConvertUtils.isNotEmpty(token)) {
            hashMap = this.jimuTokenClient.getUserInfo(token);
        }
        if (selectList != null && selectList.size() > 0) {
            arrayList = new ArrayList();
            HashSet hashSet = new HashSet();
            ArrayList arrayList2 = new ArrayList();
            HashSet hashSet2 = new HashSet();
            for (JmReportDb jmReportDb : selectList) {
                String dbCode = jmReportDb.getDbCode();
                String dbChName = jmReportDb.getDbChName();
                if ("4".equals(jmReportDb.getDbType()) && OkConvertUtils.isNotEmpty(jmReportDb.getJimuSharedSourceId())) {
                    jmReportDb.setId(this.reportDbDao.getDbDataByShareReportId(jmReportDb.getJimuSharedSourceId()).getId());
                }
                List<JmReportDbField> listByDbId = this.dbFieldDao.listByDbId(jmReportDb.getId());
                if (listByDbId != null && listByDbId.size() > 0) {
                    for (JmReportDbField jmReportDbField : listByDbId) {
                        if (JmConst.FIELD_IS_QUERY.equals(jmReportDbField.getSearchFlag())) {
                            String fieldName = jmReportDbField.getFieldName();
                            if (arrayList2.contains(fieldName)) {
                                hashSet.add(fieldName);
                            }
                            arrayList2.add(fieldName);
                            String fieldText = jmReportDbField.getFieldText();
                            Integer searchMode = jmReportDbField.getSearchMode();
                            String widgetType = jmReportDbField.getWidgetType();
                            QueryVO queryVO = new QueryVO(fieldName, fieldText, widgetType, searchMode, dbCode, dbChName);
                            queryVO.setDefaultValue(ExpressUtil.processExpression(jmReportDbField.getSearchValue(), searchMode, (Map<String, Object>) hashMap));
                            queryVO.setSort(jmReportDbField.getOrderNum());
                            queryVO.setFormat(jmReportDbField.getSearchFormat());
                            queryVO.setRealType(JmReportUtil.getDateFormatType(widgetType, jmReportDbField.getSearchFormat()));
                            queryVO.setDictList(queryQueryDictList(jmReportDb, jmReportDbField, null, params, 1));
                            queryVO.setDictCode(jmReportDbField.getDictCode());
                            String extJson = jmReportDbField.getExtJson();
                            m959b(queryVO, extJson);
                            updateQueryVO(queryVO, extJson);
                            arrayList.add(queryVO);
                        }
                    }
                }
                List<JmReportDbParam> querySearchParam = this.dbParamDao.querySearchParam(jmReportDb.getId());
                if (querySearchParam != null && querySearchParam.size() > 0) {
                    for (JmReportDbParam jmReportDbParam : querySearchParam) {
                        if (JmConst.FIELD_IS_QUERY.equals(jmReportDbParam.getSearchFlag())) {
                            String paramName = jmReportDbParam.getParamName();
                            if (!hashSet2.contains(paramName)) {
                                hashSet2.add(paramName);
                                String paramTxt = jmReportDbParam.getParamTxt();
                                String dictCode = jmReportDbParam.getDictCode();
                                Integer searchMode2 = jmReportDbParam.getSearchMode();
                                if (searchMode2 == null) {
                                    searchMode2 = 1;
                                }
                                String widgetType2 = jmReportDbParam.getWidgetType();
                                if (widgetType2 == null || JmConst.STRING_EMPTY.equals(widgetType2)) {
                                    widgetType2 = JmConst.WIDGET_TYPE_STRING;
                                }
                                QueryVO queryVO2 = new QueryVO(paramName, paramTxt, widgetType2, searchMode2, dbCode, dbChName);
                                queryVO2.setDefaultValue(buildUrlWithParams(jmReportDbParam.getSearchFormat(), params, ExpressUtil.processExpression(jmReportDbParam.getParamValue(), searchMode2, (Map<String, Object>) hashMap), widgetType2, paramName, searchMode2));
                                queryVO2.setParamSearch(true);
                                queryVO2.setSort(jmReportDbParam.getOrderNum());
                                queryVO2.setFormat(jmReportDbParam.getSearchFormat());
                                queryVO2.setRealType(JmReportUtil.getDateFormatType(widgetType2, jmReportDbParam.getSearchFormat()));
                                queryVO2.setDictList(this.dictService.queryDictListByCode(dictCode, paramName, null, jmReportDb.getDbSource(), jmReportDbParam.getExtJson(), 1, false));
                                queryVO2.setDictCode(jmReportDbParam.getDictCode());
                                String extJson2 = jmReportDbParam.getExtJson();
                                m959b(queryVO2, extJson2);
                                updateQueryVO(queryVO2, extJson2);
                                arrayList.add(queryVO2);
                            }
                        }
                    }
                }
            }
            if (arrayList.size() > 0) {
//                for (QueryVO queryVO3 : arrayList) {
//                    if (hashSet.contains(queryVO3.getName())) {
//                        queryVO3.setDuplicate(true);
//                    }
//                }
                for (Object queryVO3 : arrayList) {
                    QueryVO queryVO = (QueryVO) queryVO3;
                    if (hashSet.contains(queryVO.getName())) {
                        queryVO.setDuplicate(true);
                    }
                }
            }
        }
        if (arrayList != null && arrayList.size() > 0) {
            Collections.sort(arrayList);
        }
        return arrayList;
    }

    /* renamed from: a */
    private void updateQueryVO(QueryVO queryVO, String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            Object obj = JSONObject.parseObject(str).get(JmExtJsonConstant.REQUIRED);
            if (null != obj) {
                queryVO.setRequired(Boolean.valueOf(obj.toString()));
            } else {
                queryVO.setRequired(false);
            }
        }
    }

    /* renamed from: a */
    public List<Map<String, String>> getSearchParams(String str) {
        List<JmReportDbParam> querySearchParam = this.dbParamDao.querySearchParam(str);
        ArrayList arrayList = new ArrayList();
        for (JmReportDbParam jmReportDbParam : querySearchParam) {
            HashMap hashMap = new HashMap(5);
            String paramValue = jmReportDbParam.getParamValue();
            hashMap.put(JmConst.PARAM_NAME, jmReportDbParam.getParamName());
            hashMap.put(JmConst.PARAM_VALUE, paramValue);
            arrayList.add(hashMap);
        }
        return arrayList;
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* renamed from: b */
    private void m959b(QueryVO queryVO, String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            JSONObject parseObject = JSONObject.parseObject(str);
            Object obj = parseObject.get("loadTree");
            Map hashMap = new HashMap(5);
            String token = this.jimuTokenClient.getToken();
            if (OkConvertUtils.isNotEmpty(token)) {
                hashMap = this.jimuTokenClient.getUserInfo(token);
            }
            if (OkConvertUtils.isNotEmpty(obj)) {
                queryVO.setLoadTree(JmReportUtil.replaceDomainUrl(obj.toString(), (Map<String, Object>) hashMap, this.jmBaseConfig.getApiBasePath()));
            }
            Object obj2 = parseObject.get("loadTreeByValue");
            if (OkConvertUtils.isNotEmpty(obj2)) {
                queryVO.setLoadTreeByValue(JmReportUtil.replaceDomainUrl(obj2.toString(), (Map<String, Object>) hashMap, this.jmBaseConfig.getApiBasePath()));
            }
        }
    }

    /* renamed from: c */
    private int parseInteger(String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            Object obj = JSONObject.parseObject(str).get(JmExtJsonConstant.SELECT_SEARCH_PAGE_SIZE);
            if (OkConvertUtils.isNotEmpty(obj)) {
                return Integer.valueOf(obj.toString()).intValue();
            }
            return 10;
        }
        return 10;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public List<JmDictModel> queryQueryDictList(JmReportDb db, JmReportDbField temp, String text, String params, Integer pageNo) throws Exception {
        String dictCode = temp.getDictCode();
        temp.getWidgetType();
        List<JmDictModel> list = null;
        Integer searchMode = temp.getSearchMode();
        boolean z = searchMode != null && (3 == searchMode.intValue() || 4 == searchMode.intValue());
        if (dictCode != null && !JmConst.STRING_EMPTY.equals(dictCode)) {
            list = this.dictService.queryDictListByCode(dictCode, temp.getFieldName(), text, db.getDbSource(), temp.getExtJson(), pageNo, false);
        } else if (z) {
        }
        return list;
    }

    /* renamed from: c */
    private void m961c(List<JmDictModel> list) {
        for (JmDictModel jmDictModel : list) {
            if (jmDictModel.getValue().length() > 19) {
                String value = jmDictModel.getValue();
                jmDictModel.setValue(value.substring(0, 19));
                jmDictModel.setText(value.substring(0, 19));
            }
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public List<JmDictModel> getDictListByCode(JmReportDbField dbField, String dbSource) {
        List<JmDictModel> queryDictItemsByCode;
        String dictCode = dbField.getDictCode();
        if (dictCode.toLowerCase().indexOf(JmConst.SQL_SELECT) >= 0 && dictCode.toLowerCase().indexOf(JmConst.SQL_FROM) >= 0) {
            if ((this.jmBaseConfig.getFirewall() != null ? this.jmBaseConfig.getFirewall().getDataSourceSafe().booleanValue() : false) && OkConvertUtils.isEmpty(dbSource)) {
                throw new JimuReportException("安全模式下，字典不允许使用平台数据源（请配置数据源）！");
            }
            try {
                String m1154b = JmReportUtil.replaceHashPlaceholders(dictCode, this.jimuTokenClient.getUserInfo(this.jimuTokenClient.getToken()));
                SqlInjectionUtil.specialFilterContentForOnlineReport(m1154b);
                if (OkConvertUtils.isNotEmpty(dbSource)) {
                    queryDictItemsByCode = convertDataToDictList(this.jmreportDynamicDbUtil.m1351b(dbSource, m1154b, (Map<String, Object>) new HashMap(5)));
                } else {
                    queryDictItemsByCode = this.reportDao.queryDictBySql(m1154b);
                }
            } catch (Exception e) {
                throw new JimuReportException(1001, "字典配置错误：" + e.getMessage());
            }
        } else {
            queryDictItemsByCode = this.dictService.queryDictItemsByCode(dictCode);
        }
        return queryDictItemsByCode;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public JSONObject addChart(String chartType) {
        JSONObject jSONObject = null;
        try {
            jSONObject = JSON.parseObject(new String(FileCopyUtils.copyToByteArray(new ClassPathResource("static/jmreport/desreport_/chartjson/" + chartType + ".json").getInputStream()), "UTF-8"));
        } catch (IOException e) {
            e.printStackTrace();
        }
        return jSONObject;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public JimuReport excelCreate(JimuReport design) {
        Date date = new Date();
        design.setDelFlag(CommonConstant.ZERO);
        design.setUpdateTime(date);
        if (OkConvertUtils.isNotEmpty(design.getId())) {
            design.setUpdateBy(design.getCreateBy());
            this.reportDao.update(design);
        } else {
            design.setCreateTime(date);
            this.reportDao.insert(design);
        }
        return design;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public Result<JimuReport> show(String id, String params, List<String> dbCode) throws Exception {
        JSONObject jSONObject = new JSONObject();
        boolean z = false;
        if (OkConvertUtils.isNotEmpty(params)) {
            jSONObject = JSON.parseObject(params);
            z = "1".equals(jSONObject.getString("onlyPageData"));
        }
        log.debug("============EXCEL JSON数据查询==========");
        JimuReport jimuReport = this.reportDao.get(id);
        JSONObject jsonStrJson = jimuReport.getJsonStrJson();
        log.debug("==== begin 初始，配置的json字符串===" + jimuReport.getJsonStrJson());
        JSONObject m963d = cloneJsonObject(jsonStrJson);
        updateJsonWithFirstLoad(jSONObject, m963d);
        Map<String, Object> dataById = getDataById(jimuReport, jSONObject, z, dbCode);
        updateJsonWithCompleteBlankRowList(m963d, dataById);
        jimuReport.setDataList(dataById);
        log.debug("==== end 处理后，配置的json字符串===" + jimuReport.getJsonStrJson());
        jimuReport.setJsonStrJson(ReportUtil.m913a(ReportUtil.m911a(dataById, m963d), (JSONObject) dataById.get("replaceParams")));
        RenderInfo renderInfo = new RenderInfo(jimuReport);
        if (null != jimuReport.getSubmitForm() && 1 == jimuReport.getSubmitForm().intValue()) {
            renderInfo.setStrategyName(FormBaseRenderStrategy.class.getSimpleName());
        } else {
            renderInfo.setStrategyName(BaseBaseRenderStrategy.class.getSimpleName());
        }
        JimuReport m966a = createRenderInfo(renderInfo);
        JSONObject jsonStrJson2 = m966a.getJsonStrJson();
        Result<JimuReport> m349OK = Result.OK();
        String m587a = ExpressUtil.renderExpression(jsonStrJson2);
        if (OkConvertUtils.isNotEmpty(m587a)) {
            m349OK.setMessage(m587a);
        }
        updateJsonWithHiddenCells(jsonStrJson2);
        updateJsonWithThreadLocal(jsonStrJson2);
        m966a.setJsonStrJson(jsonStrJson2);
        m349OK.setResult(m966a);
        f623d.remove();
        return m349OK;
    }

    /* renamed from: c */
    private void updateJsonWithThreadLocal(JSONObject jSONObject) {
        Map<String, String> map = f623d.get();
        if (null == map || map.isEmpty()) {
            return;
        }
        f623d.set(map);
        jSONObject.getJSONObject(JmConst.JSON_ROWS).forEach((str, obj) -> {
            JSONObject jSONObject2;
            if ((obj instanceof JSONObject) && null != (jSONObject2 = ((JSONObject) obj).getJSONObject(JmConst.JSON_CELLS))) {
                jSONObject2.forEach((_str, _obj) -> {
                    if (_obj instanceof JSONObject) {
                        JSONObject jSONObject3 = (JSONObject) _obj;
                        if (JmConst.CELL_FORMAT_BASIMG.equals(jSONObject3.getString(JmConst.CELL_DISPLAY))) {
                            jSONObject3.put("text", map.get(jSONObject3.getString("text")));
                        }
                    }
                });
            }
        });
    }

    /* renamed from: d */
    private JSONObject cloneJsonObject(JSONObject jSONObject) {
        Map<String, String> map = f623d.get();
        if (null == map) {
            map = new HashMap();
        }
        f623d.set(map);
        Map<String, String> map2 = map;
        jSONObject.getJSONObject(JmConst.JSON_ROWS).forEach((str, obj) -> {
            JSONObject jSONObject2;
            if ((obj instanceof JSONObject) && null != (jSONObject2 = ((JSONObject) obj).getJSONObject(JmConst.JSON_CELLS))) {
//                jSONObject2.forEach((str, obj) -> {
//                    if (obj instanceof JSONObject) {
//                        JSONObject jSONObject3 = (JSONObject) obj;
//                        if (JmConst.CELL_FORMAT_BASIMG.equals(jSONObject3.getString(JmConst.CELL_DISPLAY))) {
//                            String string = jSONObject3.getString("text");
//                            if (OkConvertUtils.isNotEmpty(string) && string.startsWith(JmConst.BASE_IMAGE_PREFIX)) {
//                                String str = str + InterfaceC0018a.f125B + str;
//                                map2.put(str, jSONObject3.getString("text"));
//                                jSONObject3.put("text", str);
//                            }
//                        }
//                    }
//                });
                jSONObject2.forEach((_str, _obj) -> {
                    if (_obj instanceof JSONObject) {
                        JSONObject jSONObject3 = (JSONObject) _obj;
                        if (JmConst.CELL_FORMAT_BASIMG.equals(jSONObject3.getString(JmConst.CELL_DISPLAY))) {
                            String string = jSONObject3.getString("text");
                            if (OkConvertUtils.isNotEmpty(string) && string.startsWith(JmConst.BASE_IMAGE_PREFIX)) {
                                String tmp_str = _str + CommonConstant.UNDERSCORE + _str;
                                map2.put(tmp_str, jSONObject3.getString("text"));
                                jSONObject3.put("text", tmp_str);
                            }
                        }
                    }
                });
            }
        });
        return jSONObject;
    }

    /* renamed from: a */
    private void updateJsonWithFirstLoad(JSONObject jSONObject, JSONObject jSONObject2) {
        Integer integer;
        if (jSONObject.containsKey(JmConst.JM_VIEW_FIRST_LOAD) && String.valueOf(1).equals(jSONObject.getString(JmConst.JM_VIEW_FIRST_LOAD)) && jSONObject2.containsKey(JmConst.RP_BAR)) {
            JSONObject jSONObject3 = jSONObject2.getJSONObject(JmConst.RP_BAR);
            if (jSONObject3.containsKey("pageSize") && (integer = jSONObject3.getInteger("pageSize")) != null && !JmConst.STRING_EMPTY.equals(integer)) {
                jSONObject.put("pageSize", integer);
            }
        }
    }

    /* renamed from: b */
    private void updateJsonWithCompleteBlankRowList(JSONObject jSONObject, Map<String, Object> map) {
        Integer integer;
        if (jSONObject.containsKey(JmConst.COMPLETE_BLANK_ROW_LIST)) {
            JSONArray jSONArray = jSONObject.getJSONArray(JmConst.COMPLETE_BLANK_ROW_LIST);
            if (jSONArray.size() > 0) {
                for (String str : map.keySet()) {
                    JSONObject jSONObject2 = null;
                    int i = 0;
                    while (true) {
                        if (i >= jSONArray.size()) {
                            break;
                        }
                        JSONObject jSONObject3 = jSONArray.getJSONObject(i);
                        if (!jSONObject3.getString(JmConst.JSON_DB).equals(str)) {
                            i++;
                        } else {
                            jSONObject2 = jSONObject3;
                            break;
                        }
                    }
                    if (jSONObject2 != null && (integer = jSONObject2.getInteger(JmConst.JSON_ROWS)) != null && integer.intValue() > 0) {
                        Object obj = map.get(str);
                        if (obj instanceof ReportDbInfo) {
                            List<Map<String, Object>> list = ((ReportDbInfo) obj).getList();
                            int size = list.size();
                            JSONObject jSONObject4 = new JSONObject();
                            if (list == null) {
                                list = new ArrayList();
                            } else if (size != 0) {
                                Iterator<String> it = list.get(0).keySet().iterator();
                                while (it.hasNext()) {
                                    jSONObject4.put(it.next(), JmConst.STRING_EMPTY);
                                }
                            }
                            int intValue = size % integer.intValue();
                            if (intValue > 0 || size == 0) {
                                for (int intValue2 = integer.intValue() - intValue; intValue2 > 0; intValue2--) {
                                    list.add(jSONObject4);
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    /* renamed from: a */
    private JimuReport createRenderInfo(RenderInfo renderInfo) {
        if (OkConvertUtils.isNotEmpty(this.renderHandlerMap)) {
            for (BaseRenderHandler baseRenderHandler : this.renderHandlerMap.values()) {
                if (baseRenderHandler.handleRender(renderInfo)) {
                    JimuReport report = renderInfo.getReport();
                    JSONObject jsonStrJson = report.getJsonStrJson();
                    JSONArray m967a = getZonedEditionList(renderInfo, jsonStrJson, report);
                    baseRenderHandler.initializeRenderInfo(renderInfo);
                    JimuReport mo679c = baseRenderHandler.mo679c(renderInfo);
                    processRenderInfo(m967a, mo679c, baseRenderHandler, renderInfo, jsonStrJson, report);
                    if (OkConvertUtils.isNotEmpty(mo679c)) {
                        return mo679c;
                    }
                    Result.OK(renderInfo.getReport());
                }
            }
        }
        return renderInfo.getReport();
    }

    /* renamed from: a */
    private JSONArray getZonedEditionList(RenderInfo renderInfo, JSONObject jSONObject, JimuReport jimuReport) {
        JSONArray jSONArray = jSONObject.getJSONArray(JmConst.JSON_ZONED);
        if (OkConvertUtils.isNotEmpty(jSONArray)) {
            JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_ROWS);
            Iterator it = jSONArray.iterator();
            while (it.hasNext()) {
                Object next = it.next();
                JSONObject jSONObject3 = new JSONObject(new LinkedHashMap());
                JSONObject jSONObject4 = (JSONObject) next;
                Integer integer = jSONObject4.getInteger(JmConst.JSON_SRI);
                Integer integer2 = jSONObject4.getInteger(JmConst.JSON_ERI);
                Integer integer3 = jSONObject4.getInteger(JmConst.JSON_SCI);
                Integer integer4 = jSONObject4.getInteger(JmConst.JSON_ECI);
                if (integer.intValue() >= 0) {
                    for (int intValue = integer.intValue(); intValue <= integer2.intValue(); intValue++) {
                        JSONObject jSONObject5 = jSONObject2.getJSONObject(intValue + JmConst.STRING_EMPTY);
                        if (OkConvertUtils.isNotEmpty(jSONObject5)) {
                            JSONObject jSONObject6 = new JSONObject(new LinkedHashMap());
                            for (int intValue2 = integer3.intValue(); intValue2 <= integer4.intValue(); intValue2++) {
                                JSONObject jSONObject7 = jSONObject5.getJSONObject(JmConst.JSON_CELLS);
                                if (OkConvertUtils.isNotEmpty(jSONObject7)) {
                                    jSONObject6.put(intValue2 + JmConst.STRING_EMPTY, jSONObject7.getJSONObject(intValue2 + JmConst.STRING_EMPTY));
                                    jSONObject7.remove(intValue2 + JmConst.STRING_EMPTY);
                                }
                            }
                            JSONObject jSONObject8 = new JSONObject(new LinkedHashMap());
                            jSONObject8.put(JmConst.JSON_CELLS, jSONObject6);
                            jSONObject3.put(intValue + JmConst.STRING_EMPTY, jSONObject8);
                        }
                    }
                }
                jSONObject4.put("jsons", JSONUtils.toJSONString(jSONObject3));
            }
            jSONObject.put(JmConst.JSON_ROWS, jSONObject2);
            jimuReport.setJsonStrJson(jSONObject);
            renderInfo.setReport(jimuReport);
        }
        renderInfo.setZonedEditionList(jSONArray);
        return jSONArray;
    }

    /* renamed from: a */
    private void processRenderInfo(JSONArray jSONArray, JimuReport jimuReport, BaseRenderHandler baseRenderHandler, RenderInfo renderInfo, JSONObject jSONObject, JimuReport jimuReport2) {
        if (OkConvertUtils.isNotEmpty(jSONArray)) {
            JSONObject jSONObject2 = jimuReport.getJsonStrJson().getJSONObject(JmConst.JSON_ROWS);
            Iterator it = jSONArray.iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) it.next();
                String string = jSONObject3.getString("jsons");
                jSONObject3.getInteger(JmConst.JSON_SRI);
                jSONObject3.getInteger(JmConst.JSON_ERI);
                JimuReport jimuReport3 = new JimuReport();
                BeanUtils.copyProperties(jimuReport2, jimuReport3);
                JSONObject jsonStrJson = jimuReport3.getJsonStrJson();
                jsonStrJson.put(JmConst.JSON_ROWS, string);
                jimuReport3.setJsonStrJson(jsonStrJson);
                renderInfo.setReport(jimuReport3);
                baseRenderHandler.initializeRenderInfo(renderInfo);
                baseRenderHandler.mo679c(renderInfo);
                JSONObject jSONObject4 = jimuReport.getJsonStrJson().getJSONObject(JmConst.JSON_ROWS);
                if (OkConvertUtils.isNotEmpty(jSONObject4)) {
                    for (Map.Entry entry : jSONObject4.entrySet()) {
                        String obj = entry.getKey().toString();
                        Object value = entry.getValue();
                        if (value instanceof JSONObject) {
                            JSONObject jSONObject5 = ((JSONObject) value).getJSONObject(JmConst.JSON_CELLS);
                            JSONObject jSONObject6 = jSONObject2.getJSONObject(obj);
                            if (OkConvertUtils.isNotEmpty(jSONObject6) && jSONObject6.containsKey(JmConst.JSON_CELLS)) {
                                jSONObject6.getJSONObject(JmConst.JSON_CELLS).putAll(jSONObject5);
                            } else {
                                jSONObject2.put(obj, value);
                            }
                        }
                    }
                    jSONObject.put(JmConst.JSON_ROWS, jSONObject2);
                    jimuReport2.setJsonStrJson(jSONObject);
                    renderInfo.setReport(jimuReport2);
                }
            }
        }
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v31, types: [java.util.List] */
    /* JADX WARN: Type inference failed for: r0v42, types: [java.util.List] */
    /* renamed from: e */
    private void updateJsonWithHiddenCells(JSONObject jSONObject) {
        ArrayList arrayList;
        ArrayList arrayList2;
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_ROWS);
        if (OkConvertUtils.isEmpty(jSONObject2)) {
            return;
        }
        JSONObject jSONObject3 = new JSONObject();
        JSONObject jSONObject4 = jSONObject.getJSONObject(JmConst.JSON_CELL_HIDDEN);
        if (null != jSONObject4) {
            JSONArray jSONArray = jSONObject4.getJSONArray(JmConst.JSON_ROWS);
            if (null != jSONArray && !jSONArray.isEmpty()) {
                arrayList2 = (ArrayList) jSONArray.stream().filter(Objects::nonNull).map((v0) -> {
                    return v0.toString();
                }).map(str -> {
                    ArrayList arrayList3 = new ArrayList();
                    if (null != str && str.contains(":")) {
                        String[] split = str.split(":");
                        int parseInt = Integer.parseInt(split[0]);
                        int parseInt2 = Integer.parseInt(split[1]);
                        for (int i = parseInt; i <= parseInt2; i++) {
                            arrayList3.add(Integer.valueOf(i));
                        }
                    }
                    return arrayList3;
                }).flatMap((v0) -> {
                    return v0.stream();
                }).distinct().collect(Collectors.toList());
            } else {
                arrayList2 = new ArrayList();
            }
            JSONArray jSONArray2 = jSONObject4.getJSONArray(JmConst.JSON_COLS);
            if (null != jSONArray2 && !jSONArray2.isEmpty()) {
                arrayList = (ArrayList) jSONArray2.stream().filter(Objects::nonNull).map((v0) -> {
                    return v0.toString();
                }).map(str2 -> {
                    ArrayList arrayList3 = new ArrayList();
                    if (null != str2 && str2.contains(":")) {
                        String[] split = str2.split(":");
                        int parseInt = Integer.parseInt(split[0]);
                        int parseInt2 = Integer.parseInt(split[1]);
                        for (int i = parseInt; i <= parseInt2; i++) {
                            arrayList3.add(Integer.valueOf(i));
                        }
                    }
                    return arrayList3;
                }).flatMap((v0) -> {
                    return v0.stream();
                }).distinct().collect(Collectors.toList());
            } else {
                arrayList = new ArrayList();
            }
        } else {
            arrayList = new ArrayList();
            arrayList2 = new ArrayList();
        }
        ArrayList arrayList3 = arrayList2;
        ArrayList arrayList4 = arrayList;
        jSONObject2.forEach((str3, obj) -> {
            if (!(obj instanceof JSONObject)) {
                return;
            }
            try {
                int parseInt = Integer.parseInt(str3);
                if (!arrayList3.isEmpty()) {
                    Iterator it = arrayList3.iterator();
                    while (it.hasNext()) {
                        Integer num = (Integer) it.next();
                        int parseInt2 = Integer.parseInt(str3);
                        if (parseInt2 > num.intValue()) {
                            parseInt--;
                        } else if (parseInt2 == num.intValue()) {
                            return;
                        }
                    }
                }
                JSONObject jSONObject5 = ((JSONObject) obj).getJSONObject(JmConst.JSON_CELLS);
                JSONObject jSONObject6 = new JSONObject();
                jSONObject5.forEach((_str3, _obj) -> {
                    JSONObject jSONObject7;
                    Integer integer;
                    int parseInt3 = Integer.parseInt(_str3);
                    if (!arrayList4.isEmpty()) {
                        Iterator it2 = arrayList4.iterator();
                        while (it2.hasNext()) {
                            Integer num2 = (Integer) it2.next();
                            int parseInt4 = Integer.parseInt(_str3);
                            if (parseInt4 > num2.intValue()) {
                                parseInt3--;
                            } else if (parseInt4 == num2.intValue()) {
                                return;
                            }
                        }
                    }
                    if ((_obj instanceof JSONObject) && null != (integer = (jSONObject7 = (JSONObject) _obj).getInteger(JmConst.JSON_CELL_HIDDEN)) && integer.intValue() == 1) {
                        jSONObject7.put("text", " ");
                    }
                    jSONObject6.put(parseInt3 + JmConst.STRING_EMPTY, _obj);
                });
                ((JSONObject) obj).put(JmConst.JSON_CELLS, jSONObject6);
                jSONObject3.put(String.valueOf(parseInt), obj);
            } catch (NumberFormatException e) {
                log.warn(e.getMessage(), e);
            }
        });
        jSONObject.put(JmConst.JSON_ROWS, jSONObject3);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    @Transactional(rollbackFor = {Exception.class})
    public JimuReport saveReport(JSONObject json, HttpServletRequest request) {
        String username = this.jimuTokenClient.getUsername(request);
        log.debug("============EXCEL JSON数据正在保存==========");
        String string = json.getString(JmConst.OL_EXCEL_CODE);
        JimuReport jimuReport = new JimuReport();
        if (OkConvertUtils.isEmpty(string) && !json.containsKey("designerObj")) {
            jimuReport.setId(String.valueOf(SnowflakeIdWorker.generateId()));
            jimuReport.setIsRefresh(false);
            return jimuReport;
        }
        JSONObject jSONObject = json.getJSONObject("designerObj");
        if (jSONObject.containsKey("id")) {
            string = jSONObject.getString("id");
            if (OkConvertUtils.isEmpty(string)) {
                jimuReport.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                jimuReport.setIsRefresh(false);
                return jimuReport;
            }
        }
        JimuReport jimuReport2 = this.reportDao.get(string);
        String str = JmConst.STRING_EMPTY;
        String str2 = "0";
        Integer num = 0;
        if (jSONObject != null) {
            str = jSONObject.getString("name");
            str2 = jSONObject.getString("type");
            if (OkConvertUtils.isEmpty(str2)) {
                str2 = "0";
            }
            jSONObject.getInteger(DesformConstant.UPDATE_COUNT);
            num = jSONObject.getInteger("submitForm");
            if (OkConvertUtils.isEmpty(num)) {
                num = 0;
            }
            json.remove("designerObj");
        }
        String format = new SimpleDateFormat("yyyyMMddHHmmss").format(new Date());
        if (jimuReport2 == null) {
            JimuReport jimuReport3 = new JimuReport();
            jimuReport3.setId(string);
            jimuReport3.setCode(format);
            jimuReport3.setViewCount(0L);
            jimuReport3.setDelFlag(CommonConstant.ZERO);
            jimuReport3.setTemplate(JmConst.TEMPLATE_FLAG_0);
            jimuReport3.setJsonStrJson(json);
            jimuReport3.setName(str);
            jimuReport3.setType(str2);
            jimuReport3.setCreateBy(username);
            jimuReport3.setUpdateCount(CommonConstant.ZERO);
            Date date = new Date();
            jimuReport3.setCreateTime(date);
            jimuReport3.setUpdateTime(date);
            jimuReport3.setSubmitForm(num);
            json.remove(JmConst.OL_EXCEL_CODE);
            this.reportDao.insert(jimuReport3);
            jimuReport2 = new JimuReport();
            jimuReport2.setIsRefresh(true);
        } else {
            jimuReport2.setName(str);
            jimuReport2.setType(str2);
            jimuReport2.setUpdateBy(username);
            jimuReport2.setUpdateTime(new Date());
            jimuReport2.setJsonStrJson(json);
            if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode()) && OkConvertUtils.isNotEmpty(this.jimuTokenClient.getToken())) {
                if (jimuReport2.getCreateBy().equals(this.jimuTokenClient.getUsername(request))) {
                    this.reportDao.update(jimuReport2);
                } else {
                    throw new JimuReportException("保存失败！");
                }
            } else {
                this.reportDao.update(jimuReport2);
            }
            jimuReport2.setIsRefresh(false);
        }
        return jimuReport2;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public void replaceDbCode(JmReportDb reportDb, List<Map<String, Object>> dataList) {
        List<JmDictModel> dictListByCode;
        String id = reportDb.getId();
        if (OkConvertUtils.isNotEmpty(id)) {
            for (JmReportDbField jmReportDbField : this.dbFieldDao.listByDbIdNotNull(id)) {
                if (!OkConvertUtils.isEmpty(jmReportDbField.getDictCode())) {
                    String m1157a = JmReportUtil.replaceDomainUrl(jmReportDbField.getDictCode(), this.jimuTokenClient.getUserInfo(this.jimuTokenClient.getToken()), this.jmBaseConfig.getApiBasePath());
                    if (m1157a.contains("http")) {
                        jmReportDbField.setDictCode(m1157a);
                        dictListByCode = getDictListByField(jmReportDbField);
                    } else {
                        dictListByCode = getDictListByCode(jmReportDbField, reportDb.getDbSource());
                    }
                    JSONObject parseObject = JSONObject.parseObject(jmReportDbField.getExtJson());
                    String str = JmConst.STRING_EMPTY;
                    if (null != parseObject && parseObject.containsKey(JmConst.DICT_SPLIT)) {
                        str = parseObject.getString(JmConst.DICT_SPLIT);
                    }
                    replaceDbCodeInList(dataList, jmReportDbField, dictListByCode, str);
                }
            }
        }
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v72, types: [java.util.List] */
    /* renamed from: a */
    public void replaceDbCodeInList(List<Map<String, Object>> list, JmReportDbField jmReportDbField, List<JmDictModel> list2, String str) {
        for (Map<String, Object> map : list) {
            Object obj = map.get(jmReportDbField.getFieldName());
            String obj2 = obj == null ? null : obj.toString();
            ArrayList arrayList = new ArrayList();
            if (OkConvertUtils.isNotEmpty(obj2) && null != list2) {
                if (OkConvertUtils.isNotEmpty(str)) {
                    String[] split = obj2.split(str);
                    StringBuilder sb = new StringBuilder();
                    StringBuilder sb2 = new StringBuilder();
                    for (String str2 : split) {
                        String str3 = str2;
                        String str4 = str2;
                        List list3 = (List) list2.stream().filter(jmDictModel -> {
                            return str2.equals(jmDictModel.getValue());
                        }).collect(Collectors.toList());
                        if (list3.size() > 0) {
                            str3 = ((JmDictModel) list3.get(0)).getText();
                            str4 = ((JmDictModel) list3.get(0)).getValue();
                        }
                        sb.append(str3).append(str);
                        sb2.append(str4).append(str);
                    }
                    if (OkConvertUtils.isNotEmpty(sb.toString())) {
                        map.replace(jmReportDbField.getFieldName(), sb.substring(0, sb.toString().lastIndexOf(str)));
                        map.put(jmReportDbField.getFieldName() + JmConst.DICT_VALUE_SUFFIX, sb2.substring(0, sb2.toString().lastIndexOf(str)));
                    }
                } else {
                    if (OkConvertUtils.isNotEmpty(obj2)) {
//                        arrayList = (List) list2.stream().filter(jmDictModel2 -> {
//                            return obj2.equals(jmDictModel2.getValue());
//                        }).collect(Collectors.toList());
                        arrayList = (ArrayList) list2.stream().filter(jmDictModel2 -> {
                            return obj2.equals(jmDictModel2.getValue());
                        }).collect(Collectors.toList());
                    }
                    if (arrayList.size() > 0) {
                        map.replace(jmReportDbField.getFieldName(), ((JmDictModel) arrayList.get(0)).getText());
                        map.put(jmReportDbField.getFieldName() + JmConst.DICT_VALUE_SUFFIX, ((JmDictModel) arrayList.get(0)).getValue());
                    }
                }
            }
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public List<JimuReport> getReportByUser(String username, String reportId) {
        return this.reportDao.getReportByUser(username, reportId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public JSONObject getCharData(String reportId, String charId, String params, String token) {
        JSONObject jSONObject = new JSONObject();
        Object obj = this.reportDao.get(reportId).getJsonStrJson().get("chartList");
        JSONObject jSONObject2 = new JSONObject();
        if (null != obj) {
            JSONArray parseArray = JSONArray.parseArray(obj.toString());
            for (int i = 0; i < parseArray.size(); i++) {
                Object obj2 = parseArray.getJSONObject(i).get(JmConst.LAYER_ID);
                if (null != obj2 && charId.equals(obj2.toString())) {
                    jSONObject2 = parseArray.getJSONObject(i);
                }
            }
        }
        if (null != jSONObject2) {
            Object obj3 = jSONObject2.get("config");
            Object obj4 = jSONObject2.get(JmDesignerConstant.EXT_DATA);
            jSONObject.put("config", obj3);
            jSONObject.put(JmDesignerConstant.EXT_DATA, obj4);
            if (null != obj4) {
                jSONObject.put(JmConst.DATA_LIST, getChartData(reportId, String.valueOf(JSONObject.parseObject(obj4.toString()).get("dbCode")), params, token));
                return jSONObject;
            }
            return null;
        }
        return null;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public JimuReport getById(String id) {
        return this.reportDao.get(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public Integer updateById(JimuReport rp) {
        return Integer.valueOf(this.reportDao.update(rp));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public int updateViewCount(String id) {
        return this.reportDao.updateViewCount(id);
    }

    /* renamed from: a */
    private String getChartData(String str, String str2, String str3, String str4) {
        JmReportDb reportDb = this.reportDbDao.getReportDb(str, str2);
        JSONArray parseArray = JSONArray.parseArray(str3);
        HashMap hashMap = new HashMap(5);
        JSONObject jSONObject = new JSONObject();
        Iterator it = parseArray.iterator();
        while (it.hasNext()) {
            Object next = it.next();
            if (next instanceof JSONObject) {
                JSONObject parseObject = JSONObject.parseObject(next.toString());
                for (String str5 : parseObject.keySet()) {
                    String string = parseObject.getString(str5);
                    hashMap.put(str5, string);
                    jSONObject.put(str5, string);
                }
            }
        }
        if (reportDb.getDbType().equals("0")) {
            HashMap hashMap2 = new HashMap(5);
            String str6 = CommonConstant.JDBC;
            if (OkConvertUtils.isEmpty(reportDb.getDbSource())) {
                str6 = CommonConstant.MINIDAO;
            }
            String baseSql = getBaseSql(reportDb, jSONObject, hashMap2, str6);
            List<Map<String, Object>> arrayList = new ArrayList();
            if (OkConvertUtils.isNotEmpty(reportDb.getDbSource())) {
                try {
                    arrayList = this.jmreportDynamicDbUtil.m1351b(reportDb.getDbSource(), baseSql, (Map<String, Object>) hashMap2);
                } catch (Exception e) {
                    log.warn(e.getMessage(), e);
                }
            } else {
                arrayList = this.reportDbDao.selectListBySql(baseSql, hashMap2);
            }
            replaceDbCode(reportDb, arrayList);
            return convertDataToString(arrayList);
        }
        log.debug("报表API getCharData(获取图表数据)");
        JSONObject jSONObject2 = new JSONObject();
        reportDb.setApiUrl(FreeMarkerUtils.m800a(reportDb.getApiUrl(), hashMap).replace("'", JmConst.STRING_EMPTY));
        Object obj = getApiData(reportDb, str4, jSONObject2).get(JmConst.DATA_LIST);
        if (OkConvertUtils.isNotEmpty(obj)) {
            replaceDbCode(reportDb, (List) obj);
            return String.valueOf(obj);
        }
        return null;
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v36, types: [java.util.Map] */
    /* renamed from: a */
    private void processExpressions(JmReportDb jmReportDb, String str, String str2, List<JmExpression> list, Map<String, Object> map) {
        for (JmExpression jmExpression : list) {
            if (jmReportDb.getDbCode().equals(jmExpression.getDbCode())) {
                String m1178f = JmReportUtil.wrapSqlCall(str);
                if (OkConvertUtils.isNotEmpty(m1178f)) {
                    String m973a = executeSqlQuery(m1178f, jmReportDb.getDbSource(), jmExpression, map);
                    if (OkConvertUtils.isNotEmpty(m973a)) {
                        jmExpression.setValue(m973a);
                    }
                } else {
                    if ("sqlserver".equals(jmReportDb.getDbSourceType().toLowerCase()) && !str.toUpperCase().contains(JmConst.CONVERT)) {
                        try {
                            str = MiniDaoUtil.removeOrderBy(str);
                        } catch (Exception e) {
                            e.printStackTrace();
                        }
                    }
                    String fullSql = jmExpression.getFullSql(str, str2);
                    if (OkConvertUtils.isEmpty(jmReportDb.getDbSource())) {
                        JmExpBacker queryExpValue = this.reportDao.queryExpValue(fullSql, map);
                        jmExpression.setValue(queryExpValue == null ? JmConst.STRING_EMPTY : queryExpValue.getAskey());
                    } else {
                        HashMap hashMap = new HashMap(5);
                        try {
                            hashMap = (HashMap) this.jmreportDynamicDbUtil.m1347a(jmReportDb.getDbSource(), fullSql, map);
                        } catch (Exception e2) {
                            log.warn(e2.getMessage(), e2);
                        }
                        jmExpression.setValue(hashMap.get("askey") == null ? JmConst.STRING_EMPTY : hashMap.get("askey").toString());
                    }
                }
            }
        }
    }

    /* renamed from: a */
    private String executeSqlQuery(String str, String str2, JmExpression jmExpression, Map<String, Object> map) {
        List<Map<String, Object>> m1357c = this.jmreportDynamicDbUtil.m1357c(str2, str, map);
        if (OkConvertUtils.isNotEmpty(m1357c)) {
            List<Map<String, Object>> m910a = ReportUtil.m910a(m1357c);
            ArrayList arrayList = new ArrayList();
            for (Map<String, Object> map2 : m910a) {
                if (map2.containsKey(jmExpression.getField())) {
                    Object obj = map2.get(jmExpression.getField());
                    if (OkConvertUtils.isNotEmpty(obj)) {
                        arrayList.add(obj.toString());
                    }
                }
            }
            String m601a = ExpressUtil.evaluateExpression(getExpressionType(jmExpression.getType().toUpperCase()) + String.join(JmConst.COMMA, arrayList) + JmConst.RIGHT_BRACKET, (Map<String, Object>) null);
            if (OkConvertUtils.isNotEmpty(m601a)) {
                return m601a.toString();
            }
            return JmConst.STRING_EMPTY;
        }
        return JmConst.STRING_EMPTY;
    }

    /* renamed from: d */
    private String getExpressionType(String str) {
        String str2 = JmConst.STRING_EMPTY;
        if (JmExpression.EXP_TYPES[0].equals(str)) {
            str2 = "=sum(";
        } else if (JmExpression.EXP_TYPES[1].equals(str)) {
            str2 = "=max(";
        } else if (JmExpression.EXP_TYPES[2].equals(str)) {
            str2 = "=min(";
        } else if (JmExpression.EXP_TYPES[3].equals(str)) {
            str2 = "=average(";
        }
        return str2;
    }

    /* renamed from: b */
    private String buildSqlQuery(String str, String str2, String str3, String str4) {
        if (OkConvertUtils.isNotEmpty(str2) || (OkConvertUtils.isNotEmpty(str3) && JmreportSqlUtils.m1405c(str4))) {
            str = "select * from (" + str + ") " + TEMP_TABLE_NAME + " ";
            if (OkConvertUtils.isNotEmpty(str2)) {
                str = str + JmReportUtil.f652a + str2;
            }
            if (OkConvertUtils.isNotEmpty(str3) && JmreportSqlUtils.m1405c(str4)) {
                str = str + " order by jeecg_rp_temp." + str3;
            }
        }
        if (OkConvertUtils.isNotEmpty(str3) && !JmreportSqlUtils.m1405c(str4)) {
            log.debug("获取sql语句,为分组字段增加orderBy[before]:{}", str);
            str = MiniDaoUtil.addOrderBy(str, str3, true);
            log.debug("获取sql语句,为分组字段增加orderBy[after]:{}", str);
        }
        log.debug("最终执行的sql:{}", str);
        return str;
    }

    /* renamed from: a */
    private String getSqlQuery(JmReportDb jmReportDb, JSONObject jSONObject, Map<String, Object> map, String str) {
        JmReportDataSource jmReportDataSource;
        String dbCode = jmReportDb.getDbCode();
        String dbSourceType = jmReportDb.getDbSourceType();
        if (OkConvertUtils.isNotEmpty(jmReportDb.getDbSource()) && !JmConst.DATA_SOURCE_DB_TYPE_FILES.equals(dbSourceType) && (jmReportDataSource = this.jimuReportDataSourceDao.get(jmReportDb.getDbSource())) != null) {
            dbSourceType = MiniDaoUtil.getDbType(jmReportDataSource.getDbUrl());
        }
        List<JmReportDbField> listByDbIdFlag = this.dbFieldDao.listByDbIdFlag(jmReportDb.getId());
        String str2 = null;
        if (listByDbIdFlag != null && listByDbIdFlag.size() > 0) {
            StringBuffer stringBuffer = new StringBuffer();
            boolean z = false;
            Iterator<JmReportDbField> it = listByDbIdFlag.iterator();
            while (it.hasNext()) {
                z = JmReportUtil.addQueryCondition(dbCode, dbSourceType, it.next(), jSONObject, stringBuffer, map, str, z);
            }
            str2 = stringBuffer.toString();
        }
        return str2;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public String getBaseSql(JmReportDb jmReportDb, JSONObject paramJson, Map<String, Object> sqlParamsMap, String dbParamType) {
        String m1154b;
        List<JmReportDbParam> list;
        Object paramValue;
        String replaceAll;
        String id = jmReportDb.getId();
        jmReportDb.getDbCode();
        String dbDynSql = jmReportDb.getDbDynSql();
        new HashMap(5);
        JSONObject jSONObject = new JSONObject();
        ArrayList arrayList = new ArrayList();
        if (dbDynSql.toLowerCase().contains(JmConst.SQL_WHERE) && ((list = this.dbParamDao.list(id)) != null || list.size() > 0)) {
            for (JmReportDbParam jmReportDbParam : list) {
                String paramName = jmReportDbParam.getParamName();
                if (jmReportDbParam.getSearchFlag().intValue() == 1) {
                    paramValue = paramJson.get(jmReportDbParam.getParamName());
                    if (paramValue == null) {
                        paramValue = JmConst.STRING_EMPTY;
                    }
                    jSONObject.put(paramName, paramValue);
                    paramJson.remove(paramName);
                } else {
                    jSONObject.put(paramName, jmReportDbParam.getParamValue());
                    paramValue = jmReportDbParam.getParamValue();
                }
                if (OkConvertUtils.isNotEmpty(jmReportDbParam.getWidgetType()) && "number".equals(jmReportDbParam.getWidgetType())) {
                    arrayList.add(paramName);
                }
                String paramName2 = jmReportDbParam.getParamName();
                if (!SqlFiledResolutionUtils.m1320a(OkConvertUtils.getString(paramName2, JmConst.STRING_EMPTY), dbDynSql).booleanValue()) {
                    if (sqlParamsMap.containsKey(paramName2)) {
                        paramName2 = paramName2 + JmReportUtil.generateRandomString(5);
                    }
                    if (CommonConstant.JDBC.equals(dbParamType)) {
                        replaceAll = dbDynSql.replaceAll("'\\$\\{\\s*" + jmReportDbParam.getParamName() + "\\s*}'", ":" + paramName2).replaceAll("\\$\\{\\s*" + jmReportDbParam.getParamName() + "\\s*}", ":" + paramName2);
                    } else {
                        replaceAll = dbDynSql.replaceAll("'\\$\\{\\s*" + jmReportDbParam.getParamName() + "\\s*}'", ":sqlParamsMap." + paramName2).replaceAll("\\$\\{\\s*" + jmReportDbParam.getParamName() + "\\s*}", ":sqlParamsMap." + paramName2);
                    }
                    dbDynSql = replaceAll;
                    sqlParamsMap.put(paramName2, paramValue);
                }
            }
        }
        jSONObject.putAll(paramJson);
        String m1196l = JmReportUtil.m1196l(dbDynSql);
        String token = this.jimuTokenClient.getToken();
        if (OkConvertUtils.isNotEmpty(token)) {
            m1154b = JmReportUtil.replaceHashPlaceholders(m1196l, this.jimuTokenClient.getUserInfo(token));
        } else {
            m1154b = JmReportUtil.replaceHashPlaceholders(m1196l, (Map<String, Object>) null);
        }
        HashMap hashMap = new HashMap(5);
        for (String str : jSONObject.keySet()) {
            String string = jSONObject.getString(str);
            if (OkConvertUtils.isEmpty(string)) {
                string = JmConst.STRING_EMPTY;
            }
            String m601a = ExpressUtil.evaluateExpression(string, (Map<String, Object>) null);
            hashMap.put(str, m601a);
            boolean booleanValue = SqlFiledResolutionUtils.m1320a(OkConvertUtils.getString(str, JmConst.STRING_EMPTY), m1154b).booleanValue();
            if (sqlParamsMap.containsKey(str) && !booleanValue && OkConvertUtils.isNotEmpty(m601a)) {
                if (arrayList.contains(str)) {
                    sqlParamsMap.put(str, JmReportUtil.parseNumericValue(m601a));
                } else {
                    sqlParamsMap.put(str, m601a);
                }
            }
            if (booleanValue && OkConvertUtils.isNotEmpty(m601a)) {
                SqlInjectionUtil.specialFilterContentForOnlineReport(m601a);
            }
        }
        return FreeMarkerUtils.m800a(m1154b, hashMap);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public Result<JmPage<JimuReport>> excelQuery(String type, String name, HttpServletRequest request, Integer pageNo, Integer pageSize, Boolean izFolder) {
        MiniDaoPage<JimuReport> pageList;
        JimuReport jimuReport = new JimuReport();
        ArrayList arrayList = new ArrayList();
        if (OkConvertUtils.isNotEmpty(type) && !"0".equals(type)) {
            arrayList.add(type);
        }
        if (OkConvertUtils.isNotEmpty(name)) {
            jimuReport.setName("%" + name + "%");
        }
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            jimuReport.setCreateBy(OkConvertUtils.getString(this.jimuTokenClient.getUsername(request), JmConst.SAAS_NOT_GET_USERACCOUNT));
        }
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            jimuReport.setTenantId(OkConvertUtils.getString(this.jimuTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT));
        }
        if ("recycleBin".equals(type)) {
            jimuReport.setDelFlag(CommonConstant.ONE);
        } else {
            jimuReport.setDelFlag(CommonConstant.ZERO);
        }
        jimuReport.setTemplate(JmConst.TEMPLATE_FLAG_0);
        String parameter = request.getParameter("submitForm");
        if (OkConvertUtils.isNotEmpty(parameter)) {
            jimuReport.setSubmitForm(Integer.valueOf(OkConvertUtils.getInt(parameter, 0)));
        }
        if (!izFolder.booleanValue()) {
            pageList = this.reportDao.pageList(jimuReport, pageNo.intValue(), pageSize.intValue(), null);
        } else if (OkConvertUtils.isNotEmpty(name)) {
            pageList = this.reportDao.pageList(jimuReport, pageNo.intValue(), pageSize.intValue(), null);
        } else {
            pageList = this.reportDao.pageList(jimuReport, pageNo.intValue(), pageSize.intValue(), arrayList);
        }
//        return Result.m350OK(C0120g.m1144a(pageList));
        return Result.OK((JmPage<JimuReport>) JmPageUtil.convertToJmPage(pageList));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public Result<JmPage<JimuReport>> excelQueryByTemplate(String type, String name, HttpServletRequest request, Integer pageNo, Integer pageSize, Boolean izFolder) {
        JimuReport jimuReport = new JimuReport();
        ArrayList arrayList = new ArrayList();
        if (OkConvertUtils.isNotEmpty(name)) {
            jimuReport.setName("%" + name + "%");
        }
        jimuReport.setDelFlag(CommonConstant.ZERO);
        jimuReport.setTemplate(JmConst.TEMPLATE_FLAG_1);
//        return Result.m350OK(C0120g.m1144a(this.reportDao.pageList(jimuReport, pageNo.intValue(), pageSize.intValue(), arrayList)));
        return Result.OK((JmPage<JimuReport>) JmPageUtil.convertToJmPage(this.reportDao.pageList(jimuReport, pageNo.intValue(), pageSize.intValue(), arrayList)));
    }

    /* renamed from: a */
    public List<JmDictModel> getDictListByField(JmReportDbField jmReportDbField) {
        return getDictListByCode(jmReportDbField.getDictCode(), jmReportDbField.getFieldName());
    }

    /* renamed from: a */
    public List<JmDictModel> getDictListByCode(String str, String str2) {
        String str3;
        log.debug("报表API getApiDictValue(获取api字典)");
        log.debug("报表API getApiDictValue(获取api字典)原始api =" + str);
        String m1157a = JmReportUtil.replaceDomainUrl(str, this.jimuTokenClient.getUserInfo(this.jimuTokenClient.getToken()), this.jmBaseConfig.getApiBasePath());
        if (m1157a.contains("'")) {
            m1157a = m1157a.replace("'", JmConst.STRING_EMPTY);
        }
        if (str2 != null && !JmConst.STRING_EMPTY.equals(str2)) {
            if (m1157a.contains(JmConst.API_QUESTION_MARK)) {
                str3 = m1157a + JmConst.ALSO + JmConst.DICT_CODE + "=" + str2;
            } else {
                str3 = m1157a + JmConst.API_QUESTION_MARK + JmConst.DICT_CODE + "=" + str2;
            }
            m1157a = str3 + "&queryAll=true";
        }
        log.debug("报表API getApiDictValue(获取api字典)替换参数后的api =" + m1157a);
        try {
            JSONArray parseArray = JSON.parseArray(JmReportUtil.getApiResponse(m1157a, (String) null));
            ArrayList arrayList = new ArrayList();
            for (int i = 0; i < parseArray.size(); i++) {
                JSONObject jSONObject = parseArray.getJSONObject(i);
                Object obj = jSONObject.get("text");
                Object obj2 = jSONObject.get("value");
                if (OkConvertUtils.isEmpty(obj) || OkConvertUtils.isEmpty(obj2)) {
                    return null;
                }
                JmDictModel jmDictModel = new JmDictModel();
                jmDictModel.setText(obj.toString());
                jmDictModel.setValue(obj2.toString());
                arrayList.add(jmDictModel);
            }
            log.debug("报表API 请求结果返回数量：" + arrayList.size());
            return arrayList;
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: a */
    public List<JmDictModel> getDictListByFieldAndData(JmReportDbField jmReportDbField, List<Map<String, Object>> list) {
        Integer searchFlag = jmReportDbField.getSearchFlag();
        Integer searchMode = jmReportDbField.getSearchMode();
        String fieldName = jmReportDbField.getFieldName();
        if (CommonConstant.f145V.equals(searchFlag) && !CommonConstant.f146W.equals(searchMode)) {
            ArrayList arrayList = new ArrayList();
            for (Map<String, Object> map : list) {
                for (String str : map.keySet()) {
                    if (str.toLowerCase().equals(fieldName)) {
                        String valueOf = String.valueOf(map.get(str));
                        if (OkConvertUtils.isNotEmpty(valueOf)) {
                            JmDictModel jmDictModel = new JmDictModel();
                            jmDictModel.setText(valueOf);
                            jmDictModel.setValue(valueOf);
                            arrayList.add(jmDictModel);
                        }
                    }
                }
            }
            return arrayList;
        }
        return null;
    }

    /* renamed from: a */
    public List<JmDictModel> convertDataToDictList(List<Map<String, Object>> list) {
        ArrayList arrayList = new ArrayList();
        for (Map<String, Object> map : list) {
            JmDictModel jmDictModel = new JmDictModel();
            Object obj = map.get("text");
            Object obj2 = map.get("value");
            if (OkConvertUtils.isNotEmpty(obj) && OkConvertUtils.isNotEmpty(obj2)) {
                jmDictModel.setText(obj.toString());
                jmDictModel.setValue(obj2.toString());
                arrayList.add(jmDictModel);
            }
        }
        return arrayList;
    }

    /* renamed from: b */
    public String convertDataToString(List<Map<String, Object>> list) {
        ArrayList arrayList = new ArrayList();
        Iterator<Map<String, Object>> it = list.iterator();
        while (it.hasNext()) {
            arrayList.add(JSONObject.toJSONString(it.next()).toLowerCase());
        }
        if (arrayList.size() > 0) {
            return arrayList.toString();
        }
        return null;
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* renamed from: a */
    private ReportDbInfo createReportDbInfo(JmReportDb jmReportDb, JSONObject jSONObject, List<Map<String, Object>> list) {
        ReportDbInfo reportDbInfo = new ReportDbInfo(jmReportDb.getIsPage(), jmReportDb.getIsList(), jmReportDb.getDbType());
        String dbCode = jmReportDb.getDbCode();
        HashMap hashMap = new HashMap(5);
        List<JmReportDbParam> list2 = this.dbParamDao.list(jmReportDb.getId());
        ArrayList arrayList = new ArrayList();
        arrayList.add("pageNo");
        arrayList.add("pageSize");
        arrayList.add(JmConst.PRINT_ALL);
        if (JmReportUtil.isListNotEmpty(list2)) {
            for (JmReportDbParam jmReportDbParam : list2) {
                arrayList.add(jmReportDbParam.getParamName());
                String paramValue = jmReportDbParam.getParamValue();
                if (paramValue != null && !JmConst.STRING_EMPTY.equals(paramValue)) {
                    hashMap.put(jmReportDbParam.getParamName(), paramValue);
                }
            }
        }
        for (String str : jSONObject.keySet()) {
            Object obj = jSONObject.get(str);
            if (obj != null) {
                if (str.startsWith(dbCode)) {
                    hashMap.put(str.replace(dbCode + "__", JmConst.STRING_EMPTY), obj);
                } else if (arrayList.indexOf(str) >= 0) {
                    hashMap.put(str, obj);
                }
            }
        }
        IDataSetFactory m1169d = JmReportUtil.getDataSetFactory(jmReportDb.getJavaType(), jmReportDb.getJavaValue());
        if (m1169d == null) {
            return reportDbInfo;
        }
        if (String.valueOf(1).equals(jmReportDb.getIsPage())) {
//            reportDbInfo.setList(m1169d.createPageData(hashMap).getRecords());
//            reportDbInfo.setTotal(r0.getPages());
//            reportDbInfo.setCount(r0.getTotal());
            JmPage pageData = m1169d.createPageData(hashMap);
            reportDbInfo.setList(pageData.getRecords());
            reportDbInfo.setTotal(pageData.getPages());
            reportDbInfo.setCount(pageData.getTotal());
        } else {
            List<Map<String, Object>> createData = m1169d.createData(hashMap);
            sortDataList(jmReportDb, jSONObject, createData);
            reportDbInfo.setList(createData);
        }
        OkConvertUtils.deepCopy(reportDbInfo.getList());
        if (null != reportDbInfo.getList()) {
            List<Map<String, Object>> list3 = reportDbInfo.getList();
            replaceDbCode(jmReportDb, list3);
            reportDbInfo.setList(list3);
        }
        return reportDbInfo;
    }

    /* renamed from: a */
    private String replaceUrlParams(String str, String str2, String str3) {
        if (OkConvertUtils.isNotEmpty(str2)) {
            if (str.contains(JmConst.API_QUESTION_MARK)) {
                str = str + JmConst.ALSO + str3;
            } else {
                str = str + JmConst.API_QUESTION_MARK + str3;
            }
        }
        return str;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public JSONObject getApiRequestParams(JmReportDb db, Map<String, JSONObject> reportDbParams, String printAll, String groupField) {
        String dbCode = db.getDbCode();
        String apiUrl = db.getApiUrl();
        JSONObject jSONObject = new JSONObject();
        JSONObject jSONObject2 = new JSONObject();
        JSONObject jSONObject3 = reportDbParams.get(JmConst.SHARED_QUERY_PARAM);
        JSONObject jSONObject4 = reportDbParams.get(dbCode);
        String isPage = db.getIsPage();
        for (String str : new String[]{"pageNo", "pageSize", "currentPageNo", "currentPageSize"}) {
            if (jSONObject3.containsKey(str)) {
                jSONObject2.put(str, jSONObject3.get(str));
            }
        }
        if ("0".equals(isPage) || OkConvertUtils.isEmpty(isPage)) {
            jSONObject2.put("pageNo", 1);
            jSONObject2.put("pageSize", 10000);
        }
        if ("1".equals(isPage) && !jSONObject2.containsKey("pageSize")) {
            jSONObject2.put("pageSize", 10);
        }
        List<JmReportDbParam> list = this.dbParamDao.list(db.getId());
        if (JmReportUtil.isListNotEmpty(list)) {
            for (JmReportDbParam jmReportDbParam : list) {
                String paramName = jmReportDbParam.getParamName();
                String paramValue = jmReportDbParam.getParamValue();
                if (jSONObject3.containsKey(paramName)) {
                    paramValue = jSONObject3.getString(paramName);
                }
                if (jSONObject4.containsKey(paramName)) {
                    paramValue = jSONObject4.getString(paramName);
                }
                jSONObject.put(paramName, paramValue);
                jSONObject2.put(paramName, paramValue);
            }
        }
        String apiMethod = db.getApiMethod();
        for (String str2 : jSONObject.keySet()) {
            String string = jSONObject.getString(str2);
            if (apiUrl.indexOf(str2) > 0) {
                if (OkConvertUtils.isEmpty(string)) {
                    string = JmConst.STRING_EMPTY;
                }
                apiUrl = apiUrl.replace("'${" + str2 + "}'", string).replace(ExpConstant.DOLLAR_PLACEHOLDER + str2 + "}", string);
                if ("0".equals(apiMethod)) {
                    jSONObject2.remove(str2);
                }
            }
        }
        db.setApiUrl(replaceUrlParams(replaceUrlParams(apiUrl, printAll, "printAll=true"), groupField, "groupField=" + groupField));
        JSONObject jSONObject5 = reportDbParams.get(dbCode);
        for (String str3 : jSONObject5.keySet()) {
            jSONObject2.put(str3, jSONObject5.get(str3));
        }
        return jSONObject2;
    }

    /* renamed from: a */
    private Map<String, JSONObject> createReportDbParamsMap(List<JmReportDb> list, JSONObject jSONObject) {
        HashMap hashMap = new HashMap(5);
        JSONObject jsonDeepClone = OkConvertUtils.jsonDeepClone(jSONObject);
        Iterator<JmReportDb> it = list.iterator();
        while (it.hasNext()) {
            String dbCode = it.next().getDbCode();
            JSONObject jSONObject2 = new JSONObject();
            for (String str : jSONObject.keySet()) {
                String str2 = dbCode + "__";
                if (str.startsWith(str2)) {
                    jSONObject2.put(str.replace(str2, JmConst.STRING_EMPTY), jSONObject.get(str));
                    jsonDeepClone.remove(str);
                }
            }
            hashMap.put(dbCode, jSONObject2);
        }
        hashMap.put(JmConst.SHARED_QUERY_PARAM, jsonDeepClone);
        return hashMap;
    }

    /* renamed from: a */
    public void handleException(Exception exc) {
        log.warn(exc.getMessage(), exc);
        if (exc.getMessage().contains(JmConst.BAD_SQL_GRAMMAR)) {
            throw new JimuReportException("SQL语法错误,请查看后台日志");
        }
        throw new JimuReportException(exc.getMessage());
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public String getDbSql(JmReportDb reportDb, JSONObject paramObject, JSONObject paramJson, List<JmExpression> expList, String groupField, Map<String, Object> sqlParamsMap, String dbParamType) throws Exception {
        String baseSql = getBaseSql(reportDb, paramObject, sqlParamsMap, dbParamType);
        SqlInjectionUtil.specialFilterContentForOnlineReport(baseSql);
        String m976a = getSqlQuery(reportDb, paramJson, sqlParamsMap, dbParamType);
        processExpressions(reportDb, baseSql, m976a, expList, sqlParamsMap);
        String str = null;
        boolean isNoSql = this.jmReportDbSourceService.isNoSql(reportDb.getDbSource());
        boolean isNotEmpty = OkConvertUtils.isNotEmpty(JmReportUtil.wrapSqlCall(baseSql));
        if (OkConvertUtils.isNotEmpty(groupField) && !isNotEmpty && !isNoSql) {
            String[] split = groupField.split("\\.");
            if (split.length == 2 && reportDb.getDbCode().equals(split[0])) {
                str = split[1];
            }
        }
        String dbSourceType = reportDb.getDbSourceType();
        if (OkConvertUtils.isEmpty(dbSourceType)) {
            dbSourceType = CommonUtils.getDatabaseTypeByDataSourceId(reportDb.getDbSource());
        }
        return m986a(reportDb, buildSqlQuery(baseSql, m976a, str, dbSourceType), paramJson, dbSourceType);
    }

    /* renamed from: a */
    private String m986a(JmReportDb jmReportDb, String str, JSONObject jSONObject, String str2) {
        JSONArray jSONArray = jSONObject.getJSONArray(JmConst.JSON_CELL_CUSTOM_TABLE_TITLE_SORTS);
        if (OkConvertUtils.isEmpty(jSONArray)) {
            return str;
        }
        boolean m1405c = JmreportSqlUtils.m1405c(str2);
        Iterator it = jSONArray.iterator();
        while (it.hasNext()) {
            Object next = it.next();
            if (next != null) {
                JSONObject jSONObject2 = (JSONObject) next;
                if (jSONObject2.getString("dbCode").equals(jmReportDb.getDbCode())) {
                    String string = jSONObject2.getString(JmConst.Form_Constant.FIELD);
                    String string2 = jSONObject2.getString(JmExtJsonConstant.ORDER);
                    if (m1405c) {
                        string = "jeecg_rp_temp." + string;
                    }
                    str = MiniDaoUtil.addOrderBy(str, string, "asc".equalsIgnoreCase(string2));
                }
            }
        }
        return str;
    }

    /* renamed from: b */
    private List<Map<String, Object>> sortDataList(JmReportDb jmReportDb, JSONObject jSONObject, List<Map<String, Object>> list) {
        JSONArray jSONArray = jSONObject.getJSONArray(JmConst.JSON_CELL_CUSTOM_TABLE_TITLE_SORTS);
        if (OkConvertUtils.isEmpty(jSONArray)) {
            return list;
        }
        ArrayList arrayList = new ArrayList();
        Iterator it = jSONArray.iterator();
        while (it.hasNext()) {
            Object next = it.next();
            if (next != null) {
                JSONObject jSONObject2 = (JSONObject) next;
                if (jSONObject2.getString("dbCode").equals(jmReportDb.getDbCode())) {
                    String string = jSONObject2.getString(JmConst.Form_Constant.FIELD);
                    String string2 = jSONObject2.getString(JmExtJsonConstant.ORDER);
                    GroupColumn groupColumn = new GroupColumn();
                    groupColumn.setSort(string2);
                    groupColumn.setColumn(string);
                    arrayList.add(groupColumn);
                }
            }
        }
        if (OkConvertUtils.isNotEmpty(arrayList)) {
            RenderUtil.m823a(list, arrayList);
        }
        return list;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public void deleteById(String id) {
        this.dbFieldDao.deleteByJmReportId(id);
        this.dbParamDao.deleteByJmReportId(id);
        this.reportDbDao.deleteByJmReportId(id);
        this.jimuReportLinkDao.deleteByJmReportId(id);
        this.jimuReportShareDao.deleteByJmReportId(id);
        this.reportDao.deleteById(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public List<Map<String, Object>> generateTestData(String fieldJson) {
        ArrayList arrayList = new ArrayList();
        JSONArray parseArray = JSONArray.parseArray(fieldJson);
        for (int i = 0; i < 10; i++) {
            HashMap hashMap = new HashMap();
            Iterator it = parseArray.iterator();
            while (it.hasNext()) {
                Object next = it.next();
                if (OkConvertUtils.isNotEmpty(next)) {
                    JSONObject parseObject = JSONObject.parseObject(next.toString());
                    String string = parseObject.getString(JmConst.FIELD_NAME);
                    String string2 = parseObject.getString(JmConst.WIDGET_TYPE);
                    Object m1326b = GenerateTestDataEnum.m1326b(string);
                    if (OkConvertUtils.isNotEmpty(m1326b)) {
                        hashMap.put(string, m1326b);
                    } else if (JmConst.WIDGET_STR.equals(string2) || JmConst.CELL_FORMAT_RICH_TEXT.equals(string2)) {
                        hashMap.put(string, i % 2 == 0 ? GenerateTestDataUtil.getRandomBoyName() : GenerateTestDataUtil.getRandomGirlName());
                    } else if ("number".equals(string2)) {
                        hashMap.put(string, GenerateTestDataUtil.m1331a((Integer) 0, (Integer) 100000));
                    } else if ("date".equals(string2)) {
                        hashMap.put(string, GenerateTestDataUtil.getRandomTime());
                    } else {
                        hashMap.put(string, i % 2 == 0 ? GenerateTestDataUtil.getRandomBoyName() : GenerateTestDataUtil.getRandomGirlName());
                    }
                }
            }
            arrayList.add(hashMap);
        }
        return arrayList;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public Integer getCount() {
        return this.reportDao.getCount(null);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public Integer getSubmitFormCount() {
        return this.reportDao.getCount(1);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public boolean izAllowDesignAndView(HttpServletRequest request) {
        if (CommonUtils.hasCommonElements(this.jimuTokenClient.getRoles(request), JmConst.ALLOW_DESIGN_AND_VIEW_ROLE)) {
            return true;
        }
        return false;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public boolean izAllowView(HttpServletRequest request) {
        if (CommonUtils.hasCommonElements(this.jimuTokenClient.getRoles(request), JmConst.ALLOW_VIEW_ROLE)) {
            return true;
        }
        return false;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    @Transactional(rollbackFor = {Exception.class})
    public void clearRecycleBin(HttpServletRequest request) {
        List<String> selectDelReportIds;
        if (!CollectionUtils.isEmpty(this.jimuReportCategoryDao.selectDelReportIds(JmConst.STRING_EMPTY, JmConst.STRING_EMPTY))) {
            throw new JimuReportException("清空回收站时，不允许存在文件夹！");
        }
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            selectDelReportIds = this.reportDao.selectDelReportIds(this.jimuTokenClient.getUsername(request), JmConst.STRING_EMPTY);
        } else if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            selectDelReportIds = this.reportDao.selectDelReportIds(JmConst.STRING_EMPTY, this.jimuTokenClient.getTenantId());
        } else {
            selectDelReportIds = this.reportDao.selectDelReportIds(JmConst.STRING_EMPTY, JmConst.STRING_EMPTY);
        }
        if (!CollectionUtils.isEmpty(selectDelReportIds)) {
            this.dbFieldDao.deleteByJmReportIds(selectDelReportIds);
            this.dbParamDao.deleteByJmReportIds(selectDelReportIds);
            this.reportDbDao.deleteByJmReportIds(selectDelReportIds);
            this.jimuReportLinkDao.deleteByJmReportIds(selectDelReportIds);
            this.jimuReportShareDao.deleteByJmReportIds(selectDelReportIds);
            this.reportDao.deleteByReportIds(selectDelReportIds);
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    @Transactional(rollbackFor = {Exception.class})
    public JimuReport editEnhance(JSONObject json) {
        String string = json.getString("cssStr");
        String string2 = json.getString("jsStr");
        String string3 = json.getString("id");
        json.getInteger(DesformConstant.UPDATE_COUNT);
        JimuReport jimuReport = this.reportDao.get(string3);
        if (jimuReport == null) {
            throw new JimuReportException("报表不存在!");
        }
        jimuReport.setJsStr(string2);
        jimuReport.setCssStr(string);
        jimuReport.setPyStr(json.getString("pyStr"));
        this.reportDao.update(jimuReport);
        return jimuReport;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportService
    public void updateNameById(JimuReport report) {
        if (null == this.reportDao.get(report.getId())) {
            throw new JimuReportException("更新名称失败，未找到报表信息！");
        }
        JimuReport jimuReport = new JimuReport();
        jimuReport.setId(report.getId());
        jimuReport.setName(report.getName());
        updateById(jimuReport);
    }

    /* renamed from: a */
    private void processReportCategory(JimuReportCategory jimuReportCategory) {
        if (null != jimuReportCategory) {
            List<String> idsByParentId = this.jimuReportCategoryDao.getIdsByParentId(jimuReportCategory.getId());
            if (!CollectionUtils.isEmpty(idsByParentId)) {
                this.jimuReportCategoryDao.deleteBatch(idsByParentId);
                this.jimuReportCategoryDao.completelyDeleteByCategoryIds(idsByParentId);
                for (int i = 0; i < idsByParentId.size(); i++) {
                    processReportCategory(this.jimuReportCategoryDao.get(idsByParentId.get(i)));
                }
            }
        }
    }

    /* renamed from: a */
    private String buildUrlWithParams(String str, String str2, String str3, String str4, String str5, Integer num) {
        if (OkConvertUtils.isNotEmpty(str2)) {
            JSONObject parseObject = JSONObject.parseObject(str2);
            if (parseObject.containsKey(str5)) {
                if ("date".equals(str4)) {
                    if (OkConvertUtils.isEmpty(str)) {
                        str = DateUtils.YYYY_MM_DD;
                    }
                    try {
                        str3 = DateUtils.formatDateWithPattern(DateUtils.parseDateWithPattern(parseObject.getString(str5), str), str);
                    } catch (ParseException e) {
                        log.error("日期格式化失败:{}", e.getMessage(), e);
                    }
                    return str3;
                }
                return parseObject.getString(str5);
            }
        }
        return str3;
    }
}
