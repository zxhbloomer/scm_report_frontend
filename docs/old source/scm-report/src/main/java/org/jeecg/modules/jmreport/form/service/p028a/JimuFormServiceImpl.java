package org.jeecg.modules.jmreport.form.service.p028a;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;
import org.jeecg.modules.jmreport.api.vo.SubmitData;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDao;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.jeecg.modules.jmreport.dyndb.JmreportDynamicDbUtil;
import org.jeecg.modules.jmreport.form.p026b.JimuFromSubmitHandler;
import org.jeecg.modules.jmreport.form.p027c.JimuFormUtils;
import org.jeecg.modules.jmreport.form.service.IJimuFormService;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/* compiled from: JimuFormServiceImpl.java */
@Service("jimuFormService")
/* renamed from: org.jeecg.modules.jmreport.form.service.a.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/form/service/a/b.class */
public class JimuFormServiceImpl implements IJimuFormService {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuFormServiceImpl.class);

    @Autowired
    JimuFromSubmitHandler jimuFromSubmitHandler;

    @Autowired
    JimuReportDao reportDao;

    @Autowired
    JmReportBaseConfig jmBaseConfig;

    @Autowired
    JmreportDynamicDbUtil jmreportDynamicDbUtil;

    @Override // org.jeecg.modules.jmreport.form.service.IJimuFormService
    public Result<?> submit(JSONObject data) {
        return this.jimuFromSubmitHandler.m1422a(data);
    }

    @Override // org.jeecg.modules.jmreport.form.service.IJimuFormService
    public void querySubmitData(JSONObject reportJson, List<String> dataIds) {
        List<JSONObject> m1444a = JimuFormUtils.getSubmitHandlers(reportJson);
        if (OkConvertUtils.isEmpty(m1444a)) {
            return;
        }
        Map<String, JimuFormUtils.SubmitDataFromQuery> m1447c = JimuFormUtils.getSubTableOrCollection(reportJson);
        ArrayList<JSONObject> arrayList = new ArrayList();
        JSONObject jSONObject = null;
        for (JSONObject jSONObject2 : m1444a) {
            if ("sql".equalsIgnoreCase(jSONObject2.getString("type").trim())) {
                if (null == jSONObject) {
                    jSONObject = jSONObject2;
                    jSONObject.put("handlers", new ArrayList());
                    arrayList.add(jSONObject);
                }
                ((List) jSONObject.get("handlers")).add(jSONObject2);
            } else {
                arrayList.add(jSONObject2);
            }
        }
        Map<String, Object> map = null;
        for (JSONObject jSONObject3 : arrayList) {
            String string = jSONObject3.getString("type");
            SubmitData submitData = null;
            if ("java".equalsIgnoreCase(string.trim())) {
                submitData = m1479b(jSONObject3, dataIds);
            } else if ("sql".equalsIgnoreCase(string.trim())) {
                submitData = m1476a(jSONObject3, m1447c, dataIds, map);
            } else if ("api".equalsIgnoreCase(string.trim())) {
                submitData = m1478a(jSONObject3, dataIds);
            }
            if (jSONObject3.getBoolean(JmConst.Form_Constant.IS_MAIN).booleanValue()) {
                map = submitData.getSingleData();
            }
            m1471a(reportJson, m1447c, submitData);
        }
    }

    /* renamed from: a */
    private void m1471a(JSONObject jSONObject, Map<String, JimuFormUtils.SubmitDataFromQuery> map, SubmitData submitData) {
        if (OkConvertUtils.isEmpty(submitData)) {
            return;
        }
        if (map.containsKey("-1")) {
            JimuFormUtils.SubmitDataFromQuery submitDataFromQueryVar = map.get("-1");
            m1474a(submitDataFromQueryVar.getFormSettings(), submitData.getSingleData());
        }
        List<List<Map<String, Object>>> listData = submitData.getListData();
        if (OkConvertUtils.isEmpty(listData)) {
            return;
        }
        AtomicInteger atomicInteger = new AtomicInteger(0);
        map.forEach((str, submitDataFromQueryVar2) -> {
            if ("-1".equals(str)) {
                return;
            }
            List<Map<String, Object>> m1473a = m1473a((List<List<Map<String, Object>>>) listData, submitDataFromQueryVar2.getFormSettings(), Integer.parseInt(str));
            if (OkConvertUtils.isEmpty(m1473a)) {
                return;
            }
            submitDataFromQueryVar2.m1466a(atomicInteger.get());
            ArrayList arrayList = new ArrayList();
            int[][] group = submitDataFromQueryVar2.getGroup();
            JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_ROWS);
            for (int i = group[0][0]; i <= group[1][0]; i++) {
                if (jSONObject2.containsKey(i + JmConst.STRING_EMPTY)) {
                    arrayList.add(jSONObject2.getJSONObject(i + JmConst.STRING_EMPTY).toJSONString());
                }
            }
            for (int i2 = 0; i2 < m1473a.size(); i2++) {
                m1475a(m1472a(jSONObject, submitDataFromQueryVar2, arrayList, i2), m1473a.get(i2), true);
            }
            atomicInteger.addAndGet(arrayList.size() * (m1473a.size() - 1));
        });
    }

    /* renamed from: a */
    private Map<String, JSONObject> m1472a(JSONObject jSONObject, JimuFormUtils.SubmitDataFromQuery submitDataFromQueryVar, List<String> list, int i) {
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_ROWS);
        JSONObject jSONObject3 = jSONObject.getJSONObject(JmConst.Form_Constant.RECORD_SUB_TABLE_OR_COLLECTION);
        JSONObject jSONObject4 = jSONObject3.getJSONArray(JmConst.Form_Constant.RANGE).getJSONObject(submitDataFromQueryVar.getIx());
        JSONArray jSONArray = jSONObject3.getJSONArray(JmConst.Form_Constant.RECORD);
        int[][] group = submitDataFromQueryVar.getGroup();
        int size = i * list.size();
        int i2 = group[0][0] + size;
        int i3 = group[1][0] + size;
        jSONObject4.put(JmConst.JSON_SRI, Integer.valueOf(group[0][0]));
        jSONObject4.put(JmConst.JSON_ERI, Integer.valueOf(i3));
        JSONObject jSONObject5 = new JSONObject();
        jSONObject5.put(JmConst.JSON_SRI, Integer.valueOf(i2));
        jSONObject5.put(JmConst.JSON_SCI, Integer.valueOf(group[0][1]));
        jSONObject5.put(JmConst.JSON_ERI, Integer.valueOf(i3));
        jSONObject5.put(JmConst.JSON_ECI, Integer.valueOf(group[1][1]));
        jSONArray.add(jSONObject5);
        JSONObject jSONObject6 = new JSONObject();
        if (i > 0) {
            JSONObject jSONObject7 = new JSONObject();
            jSONObject2.forEach((str, obj) -> {
                int parseInt = Integer.parseInt(str);
                if (parseInt >= i2) {
                    parseInt += list.size();
                }
                jSONObject7.put(parseInt + JmConst.STRING_EMPTY, obj);
            });
            for (int i4 = 0; i4 < list.size(); i4++) {
                int i5 = i2 + i4;
                JSONObject parseObject = JSONObject.parseObject(list.get(i4));
                jSONObject7.put(i5 + JmConst.STRING_EMPTY, parseObject);
                jSONObject6.put(i5 + JmConst.STRING_EMPTY, parseObject);
            }
            jSONObject.put(JmConst.JSON_ROWS, jSONObject7);
        } else {
            for (int i6 = i2; i6 <= i3; i6++) {
                if (jSONObject2.containsKey(i6 + JmConst.STRING_EMPTY)) {
                    jSONObject6.put(i6 + JmConst.STRING_EMPTY, jSONObject2.getJSONObject(i6 + JmConst.STRING_EMPTY));
                }
            }
        }
        return JimuFormUtils.extractFormFields(jSONObject6);
    }

    /* renamed from: a */
    private List<Map<String, Object>> m1473a(List<List<Map<String, Object>>> list, Map<String, JSONObject> map, int i) {
        LinkedHashMap linkedHashMap = new LinkedHashMap();
        if (list.size() > i) {
            List<Map<String, Object>> list2 = list.get(i);
            if (OkConvertUtils.isNotEmpty(list2)) {
                Iterator<String> it = list2.get(0).keySet().iterator();
                while (true) {
                    if (!it.hasNext()) {
                        break;
                    }
                    String next = it.next();
                    if (!JmConst.Form_Constant.JM_RECORD_ID.equalsIgnoreCase(next)) {
                        linkedHashMap.put(next, list2);
                        break;
                    }
                }
            }
        }
        for (int i2 = 0; i2 < list.size(); i2++) {
            if (i2 != i) {
                List<Map<String, Object>> list3 = list.get(i2);
                Iterator<String> it2 = list3.get(0).keySet().iterator();
                while (true) {
                    if (it2.hasNext()) {
                        String next2 = it2.next();
                        if (!JmConst.Form_Constant.JM_RECORD_ID.equalsIgnoreCase(next2)) {
                            linkedHashMap.put(next2, list3);
                            break;
                        }
                    }
                }
            }
        }
        for (Object str : linkedHashMap.keySet()) {
            if (map.containsKey(str)) {
                return (List) linkedHashMap.get(str);
            }
        }
        return null;
    }

    /* renamed from: a */
    private static void m1474a(Map<String, JSONObject> map, Map<String, Object> map2) {
        m1475a(map, map2, false);
    }

    /* renamed from: a */
    private static void m1475a(Map<String, JSONObject> map, Map<String, Object> map2, boolean z) {
        String str;
        if (OkConvertUtils.isEmpty(map2)) {
            return;
        }
        if (map2.containsKey(JmConst.Form_Constant.JM_RECORD_ID)) {
            str = map2.get(JmConst.Form_Constant.JM_RECORD_ID).toString();
        } else if (z) {
            str = String.valueOf(SnowflakeIdWorker.generateId());
        } else {
            str = null;
        }
        String str2 = str;
        map.forEach((str3, jSONObject) -> {
            Object obj = map2.get(str3);
            if (OkConvertUtils.isNotEmpty(jSONObject) && OkConvertUtils.isNotEmpty(jSONObject.getString(JmConst.Form_Constant.COMPONENT_FLAG)) && OkConvertUtils.isNotEmpty(obj)) {
                switch (jSONObject.getString(JmConst.Form_Constant.COMPONENT_FLAG)) {
                    case "JSelect":
                        if (jSONObject.getBooleanValue(JmConst.Form_Constant.MULTIPLE)) {
                            obj = String.valueOf(obj).split(JmConst.COMMA);
                            break;
                        }
                        break;
                    case "DatePicker-date":
                    case "DatePicker-time":
                        String string = jSONObject.getString(JmConst.Form_Constant.DATE_FORMAT);
                        if (obj instanceof LocalDateTime) {
                            ((LocalDateTime) obj).format(DateTimeFormatter.ofPattern(string));
                            break;
                        } else if (obj instanceof LocalDate) {
                            ((LocalDate) obj).format(DateTimeFormatter.ofPattern(string));
                            break;
                        } else {
                            if (obj instanceof Long) {
                                obj = new Date(((Long) obj).longValue());
                            }
                            obj = DateUtils.formatGivenDate((Date) obj, string);
                            break;
                        }
                    case "JSelectTree":
                    case "JDepartment":
                    case "JRole":
                    case "JUser":
                    case "JUploadImage":
                    case "JUploadFile":
                    case "JAreaLinkage":
                    case "JCheckbox":
                        obj = String.valueOf(obj).split(JmConst.COMMA);
                        break;
                }
            }
            if (OkConvertUtils.isEmpty(jSONObject.get("value")) || !jSONObject.containsKey("value")) {
                jSONObject.put("value", obj);
            }
            if (z) {
                jSONObject.put(JmConst.Form_Constant.RECORD_INDEX, str2);
                jSONObject.put(JmConst.Form_Constant.FIELD, str3 + CommonConstant.UNDERSCORE + str2);
                jSONObject.put(JmConst.Form_Constant.ORIGIN_FIELD, str3);
            }
        });
    }

    /* renamed from: a */
    private SubmitData m1476a(JSONObject jSONObject, Map<String, JimuFormUtils.SubmitDataFromQuery> map, List<String> list, Map<String, Object> map2) {
        if (OkConvertUtils.isEmpty(list)) {
            return null;
        }
        List<JSONObject> list2 = (List) jSONObject.get("handlers");
        SubmitData submitData = new SubmitData();
        for (JSONObject jSONObject2 : list2) {
            String string = jSONObject2.getString(JmConst.Form_Constant.DB_TABLE);
            String string2 = jSONObject2.getString(JmConst.Form_Constant.DB_SOURCE);
            Boolean bool = jSONObject2.getBoolean(JmConst.Form_Constant.IS_MAIN);
            String string3 = jSONObject2.getString(JmConst.Form_Constant.FK_FIELD);
            String string4 = jSONObject2.getString(JmConst.Form_Constant.ID_FIELD);
            String str = string4;
            if (!bool.booleanValue() && OkConvertUtils.isNotEmpty(string3)) {
                str = string3;
            }
            if (map.containsKey("-1")) {
                JimuFormUtils.SubmitDataFromQuery submitDataFromQueryVar = map.get("-1");
                if (OkConvertUtils.isNotEmpty(submitDataFromQueryVar.getFormSettings())) {
                    List<Map<String, Object>> m1351b = this.jmreportDynamicDbUtil.m1351b(string2, String.format("select %s from %s where %s = :dataId", m1477a(submitDataFromQueryVar.getFormSettings(), string, string4, string2), string, str), Collections.singletonMap(JmConst.JSON_DATA_ID, list.get(0)));
                    Map<String, Object> hashMap = OkConvertUtils.isEmpty(m1351b) ? new HashMap<>() : m1351b.get(0);
                    if (OkConvertUtils.isEmpty(map2)) {
                        map2 = hashMap;
                    } else {
                        for (Map.Entry<String, Object> entry : hashMap.entrySet()) {
                            String key = entry.getKey();
                            Object value = entry.getValue();
                            if (!map2.containsKey(key) || OkConvertUtils.isEmpty(map2.get(key))) {
                                map2.put(key, value);
                            }
                        }
                    }
                }
            }
        }
        submitData.setSingleData(map2);
        for (JSONObject jSONObject3 : list2) {
            String string5 = jSONObject3.getString(JmConst.Form_Constant.DB_TABLE);
            String string6 = jSONObject3.getString(JmConst.Form_Constant.DB_SOURCE);
            String string7 = jSONObject3.getString(JmConst.Form_Constant.FK_FIELD);
            String string8 = jSONObject3.getString(JmConst.Form_Constant.ID_FIELD);
            map.forEach((str2, submitDataFromQueryVar2) -> {
                List<Map<String, Object>> m1351b2;
                if ("-1".equals(str2)) {
                    return;
                }
                StringBuilder m1477a = m1477a(submitDataFromQueryVar2.getFormSettings(), string5, string8, string6);
                new ArrayList();
                if (OkConvertUtils.isNotEmpty(submitData.getSingleData())) {
                    if (OkConvertUtils.isEmpty(string7)) {
                        return;
                    } else {
                        m1351b2 = this.jmreportDynamicDbUtil.m1351b(string6, String.format("SELECT %s FROM %s WHERE %s = :dataId ORDER BY %s", m1477a, string5, string7, string8), Collections.singletonMap(JmConst.JSON_DATA_ID, list.get(0)));
                    }
                } else {
                    m1351b2 = this.jmreportDynamicDbUtil.m1351b(string6, String.format("select %s from %s where %s in (:dataIds) ORDER BY %s", m1477a, string5, string8, string8), Collections.singletonMap("dataIds", list));
                }
                List<Map<String, Object>> list3 = (List) m1351b2.stream().filter(map3 -> {
                    return (map3.size() == 1 && map3.containsKey(JmConst.Form_Constant.JM_RECORD_ID)) ? false : true;
                }).collect(Collectors.toList());
                if (!list3.isEmpty()) {
                    submitData.m3a(list3);
                }
            });
        }
        return submitData;
    }

    /* renamed from: a */
    private static StringBuilder m1477a(Map<String, JSONObject> map, String str, String str2, String str3) {
        StringBuilder sb = new StringBuilder();
        sb.append(String.format("%s as %s", str2, JmConst.Form_Constant.JM_RECORD_ID));
        map.forEach((str4, jSONObject) -> {
            JSONArray jSONArray = jSONObject.getJSONArray(JmConst.Form_Constant.DB_FIELD_BIND);
            if (null != jSONArray) {
                jSONArray.stream().filter(Objects::nonNull).map(obj -> {
                    return (JSONObject) obj;
                }).filter(_jSONObject -> {
                    String string = _jSONObject.getString(JmConst.Form_Constant.DB_TABLE);
                    String[] split = string.split(JmConst.COMMA);
                    if (split.length < 2) {
                        return string.equals(str);
                    }
                    return split[0].equals(str3) && split[1].equals(str);
                }).forEach(jSONObject2 -> {
                    String string = jSONObject2.getString("dbField");
                    if (OkConvertUtils.isNotEmpty(sb)) {
                        sb.append(JmConst.COMMA);
                    }
                    sb.append(string).append(" as ").append(str4);
                });
            }
        });
        return sb;
    }

    /* renamed from: a */
    private SubmitData m1478a(JSONObject jSONObject, List<String> list) {
        JSONObject jSONObject2 = new JSONObject();
        jSONObject2.put("dataIds", String.join(JmConst.COMMA, list));
        Result<?> m1443a = JimuFormUtils.callApiSubmitHandler(jSONObject.getString(JmConst.Form_Constant.API_URL), "0", jSONObject2, this.jmBaseConfig.getApiBasePath());
        SubmitData submitData = null;
//        if (null != m1443a) {
//            c0004d = (C0004d) JSONObject.toJavaObject((JSONObject) m1443a.getResult(), C0004d.class);
//        }
        if (null != m1443a) {
            JSONObject jsonResult = (JSONObject) m1443a.getResult();
            if (jsonResult != null) {
                submitData = jsonResult.toJavaObject(SubmitData.class);
            }
        }
        return submitData;
    }

    /* renamed from: b */
    private SubmitData m1479b(JSONObject jSONObject, List<String> list) {
        try {
            Result<SubmitData> queryByIds = JimuFormUtils.getSubmitHandler(jSONObject.getString(JmConst.Form_Constant.JAVA_TYPE), jSONObject.getString(JmConst.Form_Constant.JAVA_VALUE)).queryByIds(list);
            if (queryByIds.isSuccess()) {
                return queryByIds.getResult();
            }
            throw new JimuReportException(queryByIds.getMessage());
        } catch (Throwable th) {
            log.error(th.getMessage(), th);
            throw new JimuReportException(th.getMessage());
        }
    }

    @Override // org.jeecg.modules.jmreport.form.service.IJimuFormService
    public void initFormSetting(JSONObject reportJson) {
        Map<String, Object> systemParam = JmReportUtil.getSystemParam();
        JimuFormUtils.extractFormFields(reportJson.getJSONObject(JmConst.JSON_ROWS)).values().forEach(jSONObject -> {
            String string = jSONObject.getString(JmConst.Form_Constant.DEFAULT_VALUE);
            if (OkConvertUtils.isNotEmpty(string)) {
                if (string.contains("$")) {
                    string = string.replaceAll("\\$", "#");
                }
                String m1154b = JmReportUtil.replaceHashPlaceholders(string, (Map<String, Object>) systemParam);
                if (m1154b.matches(RegexMatches.f600c)) {
                    m1154b = JmConst.STRING_EMPTY;
                }
                jSONObject.put(JmConst.Form_Constant.DEFAULT_VALUE, m1154b);
            }
        });
    }

    @Override // org.jeecg.modules.jmreport.form.service.IJimuFormService
    public boolean repeatCheck(String reportId, String field, String value, String dataId) {
        boolean m1482b;
        if (OkConvertUtils.isEmpty(reportId)) {
            throw new JimuReportException("报表id不能为空");
        }
        if (OkConvertUtils.isEmpty(field)) {
            throw new JimuReportException("字段不能为空");
        }
        if (OkConvertUtils.isEmpty(value)) {
            return true;
        }
        JSONObject jsonStrJson = this.reportDao.get(reportId).getJsonStrJson();
        List<JSONObject> m1444a = JimuFormUtils.getSubmitHandlers(jsonStrJson);
        if (OkConvertUtils.isEmpty(m1444a)) {
            return true;
        }
        for (JSONObject jSONObject : m1444a) {
            String string = jSONObject.getString("type");
            if (!OkConvertUtils.isEmpty(string)) {
                new ArrayList();
                if ("java".equalsIgnoreCase(string.trim())) {
                    m1482b = m1482b(jSONObject, field, value, dataId);
                } else if ("api".equalsIgnoreCase(string.trim())) {
                    m1482b = m1481a(jSONObject, field, value, dataId);
                } else {
                    continue;
                }
                if (!m1482b) {
                    return m1482b;
                }
            }
        }
        return m1480a((List<JSONObject>) m1444a.stream().filter(jSONObject2 -> {
            return "sql".equals(jSONObject2.getString("type"));
        }).collect(Collectors.toList()), jsonStrJson, field, value, dataId);
    }

    /* renamed from: a */
    private boolean m1480a(List<JSONObject> list, JSONObject jSONObject, String str, String str2, String str3) {
        Map map = (Map) list.stream().collect(Collectors.toMap(jSONObject2 -> {
            return jSONObject2.getString(JmConst.Form_Constant.DB_SOURCE) + JmConst.COMMA + jSONObject2.getString(JmConst.Form_Constant.DB_TABLE);
        }, jSONObject3 -> {
            return jSONObject3;
        }));
        JSONArray jSONArray = JimuFormUtils.extractFormFields(jSONObject.getJSONObject(JmConst.JSON_ROWS)).get(str).getJSONArray(JmConst.Form_Constant.DB_FIELD_BIND);
        if (null != jSONArray) {
            Iterator it = jSONArray.iterator();
            while (it.hasNext()) {
                Object next = it.next();
                if (next != null) {
                    JSONObject jSONObject4 = (JSONObject) next;
                    String string = jSONObject4.getString(JmConst.Form_Constant.DB_TABLE);
                    String[] split = string.split(JmConst.COMMA);
                    String str4 = split[0];
                    String str5 = split[1];
                    String string2 = jSONObject4.getString("dbField");
                    HashMap hashMap = new HashMap();
                    hashMap.put(string2, str2);
                    StringBuilder sb = new StringBuilder(String.format("select count(1) as total from %s where %s = :%s", str5, string2, string2));
                    if (OkConvertUtils.isNotEmpty(str3)) {
                        if (map.containsKey(string)) {
                            String string3 = ((JSONObject) map.get(string)).getString(JmConst.Form_Constant.ID_FIELD);
                            sb.append(String.format(" and %s <> :%s", string3, string3));
                            hashMap.put(string3, str3);
                        } else {
                            continue;
                        }
                    }
                    Map map2 = (Map) this.jmreportDynamicDbUtil.m1347a(str4, sb.toString(), (Map<String, Object>) hashMap);
                    if (OkConvertUtils.isNotEmpty(map2) && map2.containsKey(JmConst.JSON_TOTAL) && new BigDecimal(String.valueOf(map2.get(JmConst.JSON_TOTAL))).compareTo(BigDecimal.ZERO) > 0) {
                        return false;
                    }
                }
            }
            return true;
        }
        return true;
    }

    /* renamed from: a */
    private boolean m1481a(JSONObject jSONObject, String str, String str2, String str3) {
        String string = jSONObject.getString(JmConst.Form_Constant.API_URL);
        JSONObject jSONObject2 = new JSONObject();
        jSONObject2.put(JmConst.Form_Constant.FIELD, str);
        jSONObject2.put("value", str2);
        jSONObject2.put(JmConst.JSON_DATA_ID, str3);
        Result<?> m1443a = JimuFormUtils.callApiSubmitHandler((string + (string.endsWith("/") ? JmConst.STRING_EMPTY : "/")) + "repeat/check", "0", jSONObject2, this.jmBaseConfig.getApiBasePath());
        Boolean bool = false;
        if (m1443a != null) {
            bool = (Boolean) m1443a.getResult();
        }
        return bool.booleanValue();
    }

    /* renamed from: b */
    private boolean m1482b(JSONObject jSONObject, String str, String str2, String str3) {
        try {
            return JimuFormUtils.getSubmitHandler(jSONObject.getString(JmConst.Form_Constant.JAVA_TYPE), jSONObject.getString(JmConst.Form_Constant.JAVA_VALUE)).repeatCheck(str, str2, str3);
        } catch (Throwable th) {
            log.error(th.getMessage(), th);
            throw new JimuReportException(th.getMessage());
        }
    }
}
