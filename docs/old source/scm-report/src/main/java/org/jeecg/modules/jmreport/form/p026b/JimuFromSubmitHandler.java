package org.jeecg.modules.jmreport.form.p026b;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Collections;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;
import org.jeecg.modules.jmreport.api.vo.SubmitData;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.RandomUtil;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDao;
import org.jeecg.modules.jmreport.dyndb.JmreportDynamicDbUtil;
import org.jeecg.modules.jmreport.form.p027c.JimuFormUtils;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/* compiled from: JimuFromSubmitHandler.java */
@Component("jimuFromSubmitHandler")
/* renamed from: org.jeecg.modules.jmreport.form.b.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/form/b/a.class */
public class JimuFromSubmitHandler {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuFromSubmitHandler.class);

    @Autowired
    JimuReportDao reportDao;

    @Autowired
    JmreportDynamicDbUtil jmreportDynamicDbUtil;

    @Autowired
    JmReportBaseConfig jmBaseConfig;

    /* renamed from: a */
    public Result<?> m1422a(JSONObject jSONObject) {
        String string = jSONObject.getString(JmConst.Form_Constant.REPORT_ID);
        if (OkConvertUtils.isEmpty(string)) {
            return Result.error("报表id不能为空");
        }
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.Form_Constant.DATAS);
        if (OkConvertUtils.isEmpty(jSONObject2)) {
            return Result.OK();
        }
        JSONObject jsonStrJson = this.reportDao.get(string).getJsonStrJson();
        List<JSONObject> m1444a = JimuFormUtils.getSubmitHandlers(jsonStrJson);
        if (OkConvertUtils.isEmpty(m1444a)) {
            return Result.error("提交数据失败，请先配置【填报数据源】。");
        }
        Map<String, JSONObject> m1446b = JimuFormUtils.extractFormFields(jsonStrJson.getJSONObject(JmConst.JSON_ROWS));
        SubmitData m1423a = m1423a(m1446b, jSONObject2);
        ArrayList arrayList = new ArrayList();
        Map<String, Object> singleData = m1423a.getSingleData();
        String str = null;
        for (JSONObject jSONObject3 : m1444a) {
            String string2 = jSONObject3.getString("type");
            if (!OkConvertUtils.isEmpty(string2)) {
                List<String> arrayList2 = new ArrayList();
                if ("java".equalsIgnoreCase(string2.trim())) {
                    arrayList2 = m1428b(jSONObject3, m1423a);
                } else if ("sql".equalsIgnoreCase(string2.trim())) {
                    String m1426a = m1426a(jSONObject3, m1446b, singleData, arrayList.isEmpty() ? null : (String) arrayList.get(0));
                    if (OkConvertUtils.isNotEmpty(m1426a)) {
                        arrayList2.add(m1426a);
                    }
                } else if ("api".equalsIgnoreCase(string2.trim())) {
                    arrayList2 = m1427a(jSONObject3, m1423a);
                }
                Boolean bool = jSONObject3.getBoolean(JmConst.Form_Constant.IS_MAIN);
                if (null != bool && bool.booleanValue()) {
                    arrayList.addAll(arrayList2);
                }
                if (OkConvertUtils.isNotEmpty(singleData) && !arrayList2.isEmpty() && OkConvertUtils.isEmpty(str)) {
                    str = arrayList2.get(0);
                }
            }
        }
        List<JSONObject> list = (List) m1444a.stream().filter(jSONObject4 -> {
            return "sql".equalsIgnoreCase(jSONObject4.getString("type"));
        }).collect(Collectors.toList());
        List<List<Map<String, Object>>> listData = m1423a.getListData();
        if (OkConvertUtils.isNotEmpty(listData)) {
            arrayList.addAll(m1424a(list, m1446b, listData, str));
        }
        Map<String, List<String>> delIds = m1423a.getDelIds();
        if (OkConvertUtils.isNotEmpty(delIds)) {
            m1425a(jsonStrJson, list, delIds, str);
        }
        return Result.OK(arrayList);
    }

    /* renamed from: a */
    private static SubmitData m1423a(Map<String, JSONObject> map, JSONObject jSONObject) {
        Map<String, Object> m1445a;
        SubmitData submitData = new SubmitData();
        if (jSONObject.containsKey("singleData")) {
            Map map2 = (Map) jSONObject.get("singleData");
            if (map2.size() == 1 && map2.containsKey(JmConst.Form_Constant.JM_RECORD_ID)) {
                m1445a = null;
            } else {
                m1445a = JimuFormUtils.processFormData(map, (Map<String, Object>) map2);
            }
            submitData.setSingleData(m1445a);
        }
        if (jSONObject.containsKey("listData")) {
            submitData.setListData((List) ((List) jSONObject.get("listData")).stream().filter(list -> {
                List listAsList = (List) list;
                if (listAsList.size() == 1) {
                    Map map3 = (Map) listAsList.get(0);
                    return (map3.size() == 1 && map3.containsKey(JmConst.Form_Constant.JM_RECORD_ID)) ? false : true;
                }
                return true;
            }).map(list2 -> {
                List list2AsList = (List) list2;
                return (List) list2AsList.stream().map(map3 -> {
                    return JimuFormUtils.processFormData((Map<String, JSONObject>) map, (Map<String, Object>) map3);
                }).collect(Collectors.toList());
            }).collect(Collectors.toList()));
        }
        if (jSONObject.containsKey("delIds")) {
            submitData.setDelIds((Map) jSONObject.get("delIds"));
        }
        return submitData;
    }

    /* renamed from: a */
    private List<String> m1424a(List<JSONObject> list, Map<String, JSONObject> map, List<List<Map<String, Object>>> list2, String str) {
        ArrayList arrayList = new ArrayList();
        boolean isNotEmpty = OkConvertUtils.isNotEmpty(str);
        Iterator<List<Map<String, Object>>> it = list2.iterator();
        while (it.hasNext()) {
            for (Map<String, Object> map2 : it.next()) {
                for (JSONObject jSONObject : list) {
                    Boolean bool = jSONObject.getBoolean(JmConst.Form_Constant.IS_MAIN);
                    if (!isNotEmpty || (!bool.booleanValue() && !OkConvertUtils.isEmpty(jSONObject.getString(JmConst.Form_Constant.FK_FIELD)))) {
                        String m1426a = m1426a(jSONObject, map, map2, str);
                        if ((!isNotEmpty && OkConvertUtils.isNotEmpty(m1426a)) || bool.booleanValue()) {
                            arrayList.add(m1426a);
                        }
                    }
                }
            }
        }
        return arrayList;
    }

    /* renamed from: a */
    private void m1425a(JSONObject jSONObject, List<JSONObject> list, Map<String, List<String>> map, String str) {
        Map<String, JimuFormUtils.SubmitDataFromQuery> m1447c = JimuFormUtils.getSubTableOrCollection(jSONObject);
        HashMap hashMap = new HashMap();
        map.forEach((str2, list2) -> {
            if (m1447c.containsKey(str2)) {
                Map<String, JSONObject> formSettings = ((JimuFormUtils.SubmitDataFromQuery) m1447c.get(str2)).getFormSettings();
                if (formSettings.isEmpty()) {
                    return;
                }
                Optional findFirst = formSettings.values().stream().filter(jSONObject2 -> {
                    return jSONObject2.containsKey(JmConst.Form_Constant.DB_FIELD_BIND);
                }).flatMap(jSONObject3 -> {
                    return jSONObject3.getJSONArray(JmConst.Form_Constant.DB_FIELD_BIND).stream();
                }).filter(Objects::nonNull).map(obj -> {
                    return (JSONObject) obj;
                }).findFirst();
                if (findFirst.isPresent()) {
                    String[] split = ((JSONObject) findFirst.get()).getString(JmConst.Form_Constant.DB_TABLE).split(JmConst.COMMA);
                    hashMap.put(split[0] + split[1], list2);
                }
            }
        });
        boolean isNotEmpty = OkConvertUtils.isNotEmpty(str);
        for (JSONObject jSONObject2 : list) {
            String string = jSONObject2.getString(JmConst.Form_Constant.DB_TABLE);
            String string2 = jSONObject2.getString(JmConst.Form_Constant.DB_SOURCE);
            String string3 = jSONObject2.getString(JmConst.Form_Constant.ID_FIELD);
            List list3 = (List) hashMap.get(string2 + string);
            if (!OkConvertUtils.isEmpty(list3)) {
                StringBuilder sb = new StringBuilder(String.format("delete from %s where %s in (:delIds) ", string, string3));
                HashMap<String, Object> hashMap2 = new HashMap<>();
                hashMap2.put("delIds", list3);
                if (isNotEmpty) {
                    String string4 = jSONObject2.getString(JmConst.Form_Constant.FK_FIELD);
                    if (!OkConvertUtils.isEmpty(string4)) {
                        sb.append(String.format(" and %s = :%s", string4, string4));
                        hashMap2.put(string4, str);
                    }
                }
                this.jmreportDynamicDbUtil.m1345a(string2, sb.toString(), hashMap2);
            }
        }
    }

    /* renamed from: a */
    private String m1426a(JSONObject jSONObject, Map<String, JSONObject> map, Map<String, Object> map2, String str) {
        if (OkConvertUtils.isEmpty(map2)) {
            return null;
        }
        String string = jSONObject.getString(JmConst.Form_Constant.DB_TABLE);
        String string2 = jSONObject.getString(JmConst.Form_Constant.DB_SOURCE);
        String m213b = CommonUtils.getDatabaseTypeByDataSourceId(string2);
        String string3 = jSONObject.getString(JmConst.Form_Constant.ID_FIELD);
        String string4 = jSONObject.getString(JmConst.Form_Constant.ID_STRATEGY);
        Boolean bool = jSONObject.getBoolean(JmConst.Form_Constant.IS_MAIN);
        String string5 = bool.booleanValue() ? JmConst.STRING_EMPTY : jSONObject.getString(JmConst.Form_Constant.FK_FIELD);
        if (OkConvertUtils.isEmpty(string4)) {
            string4 = "ASSIGN_ID";
        }
        ArrayList<Map> arrayList = new ArrayList();
        HashMap<String, Object> hashMap = new HashMap<>();
        map.forEach((str2, jSONObject2) -> {
            JSONArray jSONArray = jSONObject2.getJSONArray(JmConst.Form_Constant.DB_FIELD_BIND);
            if (null != jSONArray) {
                jSONArray.stream().filter(Objects::nonNull).map(obj -> {
                    return (JSONObject) obj;
                }).filter(_jSONObject2 -> {
                    String string6 = _jSONObject2.getString(JmConst.Form_Constant.DB_TABLE);
                    String[] split = string6.split(JmConst.COMMA);
                    if (split.length < 2) {
                        return string6.equals(string);
                    }
                    return split[0].equals(string2) && split[1].equals(string);
                }).forEach(jSONObject3 -> {
                    String string6 = jSONObject3.getString("dbField");
                    Object obj2 = map2.get(str2);
                    if (obj2 instanceof Collection) {
                        obj2 = ((Collection) obj2).stream().map((v0) -> {
                            return v0.toString();
                        }).collect(Collectors.joining(JmConst.COMMA));
                    }
                    hashMap.put(string6, obj2);
                    HashMap hashMap2 = new HashMap();
                    hashMap2.put("dbField", string6);
                    hashMap2.put(JmConst.Form_Constant.COMPONENT_FLAG, jSONObject2.getString(JmConst.Form_Constant.COMPONENT_FLAG));
                    arrayList.add(hashMap2);
                });
            }
        });
        boolean z = false;
        Iterator<Object> it = hashMap.values().iterator();
        while (true) {
            if (!it.hasNext()) {
                break;
            }
            if (OkConvertUtils.isNotEmpty(it.next())) {
                z = true;
                break;
            }
        }
        if (!z) {
            return null;
        }
        boolean z2 = true;
        Object obj = map2.get(JmConst.Form_Constant.JM_RECORD_ID);
        if (OkConvertUtils.isEmpty(obj)) {
            z2 = false;
            String str3 = JmConst.STRING_EMPTY;
            if (string4.equals("ASSIGN_ID")) {
                str3 = String.valueOf(SnowflakeIdWorker.generateId());
            } else if (string4.equals("ASSIGN_UUID")) {
                str3 = RandomUtil.getInstance().generateUUIDWithoutHyphens();
            }
            if (!bool.booleanValue() && OkConvertUtils.isNotEmpty(str)) {
                if (OkConvertUtils.isNotEmpty(string5)) {
                    hashMap.put(string5, str);
                    arrayList.add(Collections.singletonMap("dbField", string5));
                } else {
                    str3 = str;
                }
            }
            if (OkConvertUtils.isEmpty(str3) && !"ATOMIC".equalsIgnoreCase(string4)) {
                throw new JimuReportException("请设置表[" + string + "]的主键策略");
            }
            if (!"ATOMIC".equalsIgnoreCase(string4)) {
                hashMap.put(string3, str3);
                if (arrayList.stream().filter(map3 -> {
                    return ((String) map3.get("dbField")).equals(string3);
                }).count() < 1) {
                    arrayList.add(Collections.singletonMap("dbField", string3));
                }
            }
        } else if (bool.booleanValue()) {
            hashMap.put(string3, obj);
        } else if (OkConvertUtils.isNotEmpty(string5) && OkConvertUtils.isNotEmpty(str)) {
            hashMap.put(string5, str);
            if (!obj.equals(str)) {
                hashMap.put(string3, obj);
            }
        } else {
            hashMap.put(string3, obj);
        }
        if (z2) {
            StringBuilder sb = new StringBuilder();
            String str4 = string3;
            if (hashMap.containsKey(string3)) {
                str4 = string3;
            } else if (hashMap.containsKey(string5)) {
                str4 = string5;
            }
            for (Map map4 : arrayList) {
                String str5 = (String) map4.get("dbField");
                if (!str5.equalsIgnoreCase(string3)) {
                    String m1448a = JimuFormUtils.formatSqlParameter(m213b, map4, hashMap);
                    if (OkConvertUtils.isNotEmpty(m1448a)) {
                        if (OkConvertUtils.isNotEmpty(sb)) {
                            sb.append(JmConst.COMMA);
                        }
                        sb.append(str5).append("=").append(m1448a);
                    }
                }
            }
            this.jmreportDynamicDbUtil.m1345a(string2, "UPDATE  " + string + " SET " + ((Object) sb) + " WHERE " + str4 + " = :" + str4, hashMap);
        } else {
            StringBuilder sb2 = new StringBuilder();
            StringBuilder sb3 = new StringBuilder();
            for (Map map5 : arrayList) {
                String m1448a2 = JimuFormUtils.formatSqlParameter(m213b, map5, hashMap);
                if (OkConvertUtils.isNotEmpty(m1448a2)) {
                    if (OkConvertUtils.isNotEmpty(sb2)) {
                        sb2.append(JmConst.COMMA);
                        sb3.append(JmConst.COMMA);
                    }
                    sb2.append((String) map5.get("dbField"));
                    sb3.append(m1448a2);
                }
            }
            this.jmreportDynamicDbUtil.m1346a(string2, "INSERT INTO " + string + "(" + ((Object) sb2) + ") VALUES(" + ((Object) sb3) + JmConst.RIGHT_BRACKET, hashMap, string3);
        }
        return String.valueOf(hashMap.get(string3));
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v10, types: [java.util.List] */
    /* renamed from: a */
    private List<String> m1427a(JSONObject jSONObject, SubmitData submitData) {
        Result<?> m1443a = JimuFormUtils.callApiSubmitHandler(jSONObject.getString(JmConst.Form_Constant.API_URL), "1", JSONObject.parseObject(JSONObject.toJSONString(submitData)), this.jmBaseConfig.getApiBasePath());
        ArrayList arrayList = new ArrayList();
        if (m1443a != null) {
            arrayList = (ArrayList) m1443a.getResult();
        }
        return arrayList;
    }

    /* renamed from: b */
    private List<String> m1428b(JSONObject jSONObject, SubmitData submitData) {
        new ArrayList();
        try {
            Result<List<String>> doSubmit = JimuFormUtils.getSubmitHandler(jSONObject.getString(JmConst.Form_Constant.JAVA_TYPE), jSONObject.getString(JmConst.Form_Constant.JAVA_VALUE)).doSubmit(submitData);
            if (doSubmit.isSuccess()) {
                return doSubmit.getResult();
            }
            throw new JimuReportException(doSubmit.getMessage());
        } catch (Throwable th) {
            log.error(th.getMessage(), th);
            throw new JimuReportException(th.getMessage());
        }
    }
}
