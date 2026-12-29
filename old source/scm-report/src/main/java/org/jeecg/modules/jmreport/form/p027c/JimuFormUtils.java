package org.jeecg.modules.jmreport.form.p027c;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.ParseException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.stream.Collectors;
import org.jeecg.modules.jmreport.api.data.ISubmitHandler;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.jeecg.modules.jmreport.dyndb.util.JmreportSqlUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.NoSuchBeanDefinitionException;

/* compiled from: JimuFormUtils.java */
/* renamed from: org.jeecg.modules.jmreport.form.c.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/form/c/a.class */
public class JimuFormUtils {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuFormUtils.class);

    /* renamed from: b */
    private static JmReportTokenClient jimuTokenClient;

    private static JmReportTokenClient getJimuTokenClient() {
        if (jimuTokenClient == null) {
            jimuTokenClient = (JmReportTokenClient) JimuSpringContextUtils.getBean(JmReportTokenClient.class);
        }
        return jimuTokenClient;
    }

    /**
     * 获取提交处理器
     * @param str
     * @param str2
     * @return
     */
    /* renamed from: a */
    public static ISubmitHandler getSubmitHandler(String str, String str2) {
        try {
            Object m1167c = JmReportUtil.getObject(str, str2);
            if (m1167c instanceof ISubmitHandler) {
                return (ISubmitHandler) m1167c;
            }
            throw new RuntimeException("java填报处理器需要实现接口ISubmitHandler");
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            String str3 = null;
            if (e instanceof NoSuchBeanDefinitionException) {
                str3 = "找不到填报处理器，请确保[" + str2 + "]存在。";
            }
            if (null != e.getCause() && ((e.getCause() instanceof NoSuchBeanDefinitionException) || (e.getCause() instanceof ClassNotFoundException))) {
                str3 = "找不到填报处理器，请确保[" + str2 + "]存在。";
            }
            if (OkConvertUtils.isEmpty(str3)) {
                str3 = e.getMessage();
            }
            throw new JimuReportException(str3);
        }
    }

    /**
     * 调用API提交处理器
     * @param str
     * @param str2
     * @param jSONObject
     * @param str3
     * @return
     */
    /* JADX WARN: Multi-variable type inference failed */
    /* renamed from: a */
    public static Result<?> callApiSubmitHandler(String str, String str2, JSONObject jSONObject, String str3) {
        String m1163a;
        if (OkConvertUtils.isEmpty(str) || OkConvertUtils.isEmpty(str2)) {
            return null;
        }
        Map hashMap = new HashMap(5);
        String token = getJimuTokenClient().getToken();
        if (OkConvertUtils.isNotEmpty(token)) {
            hashMap = getJimuTokenClient().getUserInfo(token);
        }
        StringBuilder sb = new StringBuilder(new StringBuilder(JmReportUtil.getFullUrl(new StringBuilder(JmReportUtil.replaceDomainUrl(str, (Map<String, Object>) hashMap, str3)).toString())).toString().replaceAll("\\$\\{.*}", JmConst.STRING_EMPTY));
        if ("0".equals(str2)) {
            for (String str4 : jSONObject.keySet()) {
                String string = jSONObject.getString(str4);
                if (!sb.toString().contains(str4 + "=")) {
                    if (sb.indexOf(JmConst.API_QUESTION_MARK) > 0) {
                        sb.append(JmConst.ALSO).append(str4).append("=").append(string);
                    } else {
                        sb.append(JmConst.API_QUESTION_MARK).append(str4).append("=").append(string);
                    }
                } else if (OkConvertUtils.isNotEmpty(string)) {
                    int indexOf = sb.indexOf(str4 + "=");
                    int indexOf2 = sb.indexOf(JmConst.ALSO, indexOf);
                    if (indexOf2 > 0) {
                        sb = new StringBuilder(sb.toString().replace(sb.substring(indexOf, indexOf2), str4 + "=" + string));
                    } else {
                        sb = new StringBuilder(sb.toString().replace(sb.substring(indexOf), str4 + "=" + string));
                    }
                }
            }
            m1163a = JmReportUtil.getApiResponse(new StringBuilder(JmReportUtil.encodeUrlParams(sb.toString())).toString(), token);
        } else {
            m1163a = JmReportUtil.postJsonResponse(sb.toString(), token, jSONObject);
        }
        if (OkConvertUtils.isNotEmpty(m1163a)) {
            Result<?> result = (Result) JSONObject.parseObject(m1163a, Result.class);
            if (OkConvertUtils.isNotEmpty(result) && result.isSuccess()) {
                return result;
            }
            throw new JimuReportException("调用Api填报接口失败:" + result.getMessage());
        }
        throw new JimuReportException("调用Api填报接口失败");
    }

    /**
     * 获取提交处理器列表
     * @param jSONObject
     * @return
     */
    /* renamed from: a */
    public static List<JSONObject> getSubmitHandlers(JSONObject jSONObject) {
        JSONArray jSONArray = jSONObject.getJSONArray(JmConst.Form_Constant.SUBMIT_HANDLERS);
        if (OkConvertUtils.isEmpty(jSONArray)) {
            return null;
        }
        return (List) jSONArray.stream().filter(Objects::nonNull).map(obj -> {
            return (JSONObject) obj;
        }).sorted((jSONObject2, jSONObject3) -> {
            Boolean bool = jSONObject2.getBoolean(JmConst.Form_Constant.IS_MAIN);
            Boolean bool2 = jSONObject3.getBoolean(JmConst.Form_Constant.IS_MAIN);
            if (bool == null) {
                bool = false;
            }
            if (bool2 == null) {
                bool2 = false;
            }
            return Boolean.compare(bool2.booleanValue(), bool.booleanValue());
        }).collect(Collectors.toList());
    }

    /**
     * 处理表单数据
     * @param map
     * @param map2
     * @return
     */
    /* renamed from: a */
    public static Map<String, Object> processFormData(Map<String, JSONObject> map, Map<String, Object> map2) {
        map2.forEach((str, obj) -> {
            JSONObject jSONObject = (JSONObject) map.get(str);
            if (OkConvertUtils.isNotEmpty(jSONObject) && OkConvertUtils.isNotEmpty(jSONObject.getString(JmConst.Form_Constant.COMPONENT_FLAG)) && OkConvertUtils.isNotEmpty(obj)) {
                if (obj instanceof Collection) {
                    obj = ((Collection) obj).stream().filter(Objects::nonNull).map((v0) -> {
                        return v0.toString();
                    }).collect(Collectors.joining(JmConst.COMMA));
                }
                switch (jSONObject.getString(JmConst.Form_Constant.COMPONENT_FLAG)) {
                    case "input-text":
                    case "input-textarea":
                        obj = obj.toString();
                        break;
                    case "InputNumber":
                    case "JMoney":
                        Integer integer = jSONObject.getInteger(JmConst.Form_Constant.PRECISION);
                        if (null == integer || integer.intValue() <= 0) {
                            obj = Integer.valueOf(obj.toString());;
                            break;
                        } else {
                            obj = new BigDecimal(obj.toString()).setScale(integer.intValue(), RoundingMode.HALF_UP);
                            break;
                        }
                    case "DatePicker-date":
                    case "DatePicker-time":
                        try {
                            obj = DateUtils.parseDateWithPattern(obj.toString(), jSONObject.getString(JmConst.Form_Constant.DATE_FORMAT));
                            break;
                        } catch (ParseException e) {
                            log.warn(e.getMessage(), e);
                            break;
                        }
                }
            }
            map2.put(str, obj);
        });
        return map2;
    }

    /**
     * 提取表单字段
     * @param jSONObject
     * @return
     */
    /* renamed from: b */
    public static Map<String, JSONObject> extractFormFields(JSONObject jSONObject) {
        HashMap hashMap = new HashMap();
        jSONObject.values().stream().filter(Objects::nonNull).filter(obj -> {
            return obj instanceof JSONObject;
        }).map(obj2 -> {
            return (JSONObject) obj2;
        }).filter(jSONObject2 -> {
            return jSONObject2.containsKey(JmConst.JSON_CELLS);
        }).forEach(jSONObject3 -> {
            jSONObject3.getJSONObject(JmConst.JSON_CELLS).values().stream().filter(Objects::nonNull).map(obj3 -> {
                return (JSONObject) obj3;
            }).filter(_jSONObject3 -> {
                return _jSONObject3.containsKey(JmConst.Form_Constant.FILL_FORM);
            }).forEach(_jSONObject4 -> {
                String string = _jSONObject4.getString("text");
                JSONObject jSONObject4 = _jSONObject4.getJSONObject(JmConst.Form_Constant.FILL_FORM);
                if (OkConvertUtils.isNotEmpty(string)) {
                    jSONObject4.put(JmConst.Form_Constant.DEFAULT_VALUE, string.trim());
                    jSONObject4.put("text", JmConst.STRING_EMPTY);
                }
                hashMap.put(jSONObject4.getString(JmConst.Form_Constant.FIELD), jSONObject4);
            });
        });
        return hashMap;
    }

    /**
     * 获取子表或集合
     * @param jSONObject
     * @return
     */
    /* renamed from: c */
    public static Map<String, SubmitDataFromQuery> getSubTableOrCollection(JSONObject jSONObject) {
        LinkedHashMap linkedHashMap = new LinkedHashMap();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.Form_Constant.RECORD_SUB_TABLE_OR_COLLECTION);
        if (OkConvertUtils.isNotEmpty(jSONObject2)) {
            JSONArray jSONArray = jSONObject2.getJSONArray("group");
            jSONObject2.put(JmConst.Form_Constant.RECORD, new JSONArray());
            for (int i = 0; i < jSONArray.size(); i++) {
                linkedHashMap.put(i + JmConst.STRING_EMPTY, new SubmitDataFromQuery(i, (JSONObject) jSONArray.get(i)));
            }
        }
        SubmitDataFromQuery submitDataFromQueryVar = new SubmitDataFromQuery(0, 0, 0, 0);
        jSONObject.getJSONObject(JmConst.JSON_ROWS).forEach((str, obj) -> {
            if (null != obj && (obj instanceof JSONObject)) {
                JSONObject jSONObject3 = (JSONObject) obj;
                if (jSONObject3.containsKey(JmConst.JSON_CELLS)) {
                    jSONObject3.getJSONObject(JmConst.JSON_CELLS).forEach((_str, _obj) -> {
                        if (null == _obj) {
                            return;
                        }
                        JSONObject jSONObject4 = (JSONObject) _obj;
                        if (!jSONObject4.containsKey(JmConst.Form_Constant.FILL_FORM)) {
                            return;
                        }
                        JSONObject jSONObject5 = jSONObject4.getJSONObject(JmConst.Form_Constant.FILL_FORM);
                        AtomicBoolean atomicBoolean = new AtomicBoolean(true);
                        linkedHashMap.values().forEach(aVar2 -> {
                            if (((SubmitDataFromQuery)aVar2).m1465a(Integer.parseInt(_str), Integer.parseInt(_str))) {
                                ((SubmitDataFromQuery)aVar2).formSettings.put(jSONObject5.getString(JmConst.Form_Constant.FIELD), jSONObject5);
                                atomicBoolean.set(false);
                            }
                        });
                        if (atomicBoolean.get()) {
                            submitDataFromQueryVar.formSettings.put(jSONObject5.getString(JmConst.Form_Constant.FIELD), jSONObject5);
                        }
                    });
                }
            }
        });
        linkedHashMap.put("-1", submitDataFromQueryVar);
        return linkedHashMap;
    }

    /**
     * 提交数据查询类
     */
    /* compiled from: JimuFormUtils.java */
    /* renamed from: org.jeecg.modules.jmreport.form.c.a$a */
    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/form/c/a$a.class */
    public static class SubmitDataFromQuery {

        /* renamed from: a */
        int ix;

        /* renamed from: b */
        int[][] group;

        /* renamed from: c */
        Map<String, JSONObject> formSettings;

        public void setIx(int ix) {
            this.ix = ix;
        }

        public void setFormSettings(Map<String, JSONObject> formSettings) {
            this.formSettings = formSettings;
        }

        public boolean equals(Object o) {
            if (o == this) {
                return true;
            }
            if (!(o instanceof SubmitDataFromQuery)) {
                return false;
            }
            SubmitDataFromQuery submitDataFromQueryVar = (SubmitDataFromQuery) o;
            if (!submitDataFromQueryVar.getInstance(this) || getIx() != submitDataFromQueryVar.getIx() || !Arrays.deepEquals(getGroup(), submitDataFromQueryVar.getGroup())) {
                return false;
            }
            Map<String, JSONObject> formSettings = getFormSettings();
            Map<String, JSONObject> formSettings2 = submitDataFromQueryVar.getFormSettings();
            return formSettings == null ? formSettings2 == null : formSettings.equals(formSettings2);
        }

        /* renamed from: a */
        protected boolean getInstance(Object obj) {
            return obj instanceof SubmitDataFromQuery;
        }

        public int hashCode() {
            int ix = (((1 * 59) + getIx()) * 59) + Arrays.deepHashCode(getGroup());
            Map<String, JSONObject> formSettings = getFormSettings();
            return (ix * 59) + (formSettings == null ? 43 : formSettings.hashCode());
        }

        public String toString() {
            return "JimuFormUtils.SubmitDataFromQuery(ix=" + getIx() + ", group=" + Arrays.deepToString(getGroup()) + ", formSettings=" + getFormSettings() + JmConst.RIGHT_BRACKET;
        }

        public int getIx() {
            return this.ix;
        }

        public int[][] getGroup() {
            return this.group;
        }

        public Map<String, JSONObject> getFormSettings() {
            return this.formSettings;
        }

        public SubmitDataFromQuery(int i, JSONObject jSONObject) {
            this.group = new int[2][2];
            this.formSettings = new HashMap();
            setGroup(jSONObject);
            this.ix = i;
        }

        public SubmitDataFromQuery(int i, int i2, int i3, int i4) {
            this.group = new int[2][2];
            this.formSettings = new HashMap();
            m1464a(i, i2, i3, i4);
        }

        public void setGroup(JSONObject group) {
            m1464a(group.getIntValue(JmConst.JSON_SRI), group.getIntValue(JmConst.JSON_SCI), group.getIntValue(JmConst.JSON_ERI), group.getIntValue(JmConst.JSON_ECI));
        }

        /* renamed from: a */
        public void m1464a(int i, int i2, int i3, int i4) {
            this.group[0][0] = i;
            this.group[0][1] = i2;
            this.group[1][0] = i3;
            this.group[1][1] = i4;
        }

        /* renamed from: a */
        public boolean m1465a(int i, int i2) {
            return i >= this.group[0][0] && i <= this.group[1][0] && i2 >= this.group[0][1] && i2 <= this.group[1][1];
        }

        /* renamed from: a */
        public void m1466a(int i) {
            this.group[0][0] = this.group[0][0] + i;
            this.group[1][0] = this.group[1][0] + i;
        }
    }

    /**
     * 格式化SQL参数
     * @param str
     * @param map
     * @param map2
     * @return
     */
    /* renamed from: a */
    public static String formatSqlParameter(String str, Map<String, String> map, Map<String, Object> map2) {
        String obj;
        String obj2;
        String str2 = map.get("dbField");
        String str3 = map.get(JmConst.Form_Constant.COMPONENT_FLAG);
        Object obj3 = map2.get(str2);
        if (OkConvertUtils.isEmpty(obj3)) {
            return null;
        }
        if ("DatePicker-date".equals(str3)) {
            if (obj3 instanceof Date) {
                obj2 = DateUtils.formatGivenDate((Date) obj3, DateUtils.YYYY_MM_DD);
            } else {
                obj2 = obj3.toString();
            }
            map2.put(str2, obj2);
            if (JmreportSqlUtils.m1404b(str)) {
                return "to_date(:" + str2 + ",'yyyy-MM-dd')";
            }
            if (JmreportSqlUtils.m1406d(str)) {
                return "CAST(:" + str2 + " as DATE)";
            }
            return ":" + str2;
        }
        if ("DatePicker-time".equals(str3)) {
            if (obj3 instanceof Date) {
                obj = DateUtils.formatGivenDate((Date) obj3, DateUtils.YYYY_MM_DD_HH_MM_SS);
            } else {
                obj = obj3.toString();
            }
            map2.put(str2, obj);
            if (JmreportSqlUtils.m1404b(str)) {
                return "to_date(:" + str2 + ",'yyyy-MM-dd HH24:mi:ss')";
            }
            if (JmreportSqlUtils.m1406d(str)) {
                return "CAST(:" + str2 + " as TIMESTAMP)";
            }
            return ":" + str2;
        }
        return ":" + str2;
    }

    /**
     * 获取查询表单ID列表
     * @param jimuReport
     * @return
     */
    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v37, types: [java.util.List] */
    /* renamed from: a */
    public static List<String> getQueryFormIds(JimuReport jimuReport) {
        ArrayList arrayList = new ArrayList();
        JSONObject jsonStrJson = jimuReport.getJsonStrJson();
        if (jsonStrJson.containsKey(JmConst.Form_Constant.QUERY_FORM_SETTING)) {
            JSONObject jSONObject = jsonStrJson.getJSONObject(JmConst.Form_Constant.QUERY_FORM_SETTING);
            if (jSONObject.getBooleanValue(JmConst.Form_Constant.USE_QUERY_FORM)) {
                String string = jSONObject.getString("dbKey");
                String string2 = jSONObject.getString(JmConst.Form_Constant.ID_FIELD);
                if (OkConvertUtils.isNotEmpty(string) && OkConvertUtils.isNotEmpty(string2) && jimuReport.getDataList().containsKey(string)) {
                    Object obj = jimuReport.getDataList().get(string);
                    if (obj instanceof ReportDbInfo) {
                        List<Map<String, Object>> list = ((ReportDbInfo) obj).getList();
                        if (OkConvertUtils.isNotEmpty(list)) {
                            arrayList = (ArrayList) list.stream().map(map -> {
                                return map.get(string2) + JmConst.STRING_EMPTY;
                            }).collect(Collectors.toList());
                            if (OkConvertUtils.isNotEmpty(arrayList)) {
                                jSONObject.put("idValue", (String) arrayList.get(0));
                                jsonStrJson.put(JmConst.Form_Constant.QUERY_FORM_SETTING, jSONObject);
                            }
                        }
                    }
                }
            }
        }
        return arrayList;
    }
}
