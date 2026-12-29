package org.jeecg.modules.jmreport.desreport.render.p018a;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONException;
import com.alibaba.fastjson2.JSONObject;
import java.math.BigDecimal;
import java.util.*;

import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.handler.RowRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.p021b.FuncField;
import org.jeecg.modules.jmreport.desreport.render.utils.FreeMarkerUtils;
import org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil;
import org.jeecg.modules.jmreport.desreport.util.DrillingUtil;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.util.CollectionUtils;

/* compiled from: TableRenderStrategy.java */
@Component("tableRenderStrategy")
/* renamed from: org.jeecg.modules.jmreport.desreport.render.a.e */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/a/e.class */
public class TableRenderStrategy implements RowRenderHandler {

    /* renamed from: a */
    private static final Logger f574a = LoggerFactory.getLogger(TableRenderStrategy.class);

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public boolean mo689a(RenderInfo renderInfo, JSONObject jSONObject) {
        return RenderUtil.m861a(jSONObject, new String[]{ExpConstant.DOLLAR_PLACEHOLDER}, new String[]{ExpConstant.GROUP}).booleanValue();
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public String mo769a(String str, Integer num, String str2, JSONObject jSONObject, JSONObject jSONObject2) {
        return "{" + String.format("<#list list as %s>", str2) + String.format("\"${%s_index+%s}\":", str2, num) + str + String.format("<#if %s_has_next>,</#if>", str2) + "</#list>}";
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public JSONObject mo708a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num, Integer num2) {
        JSONObject parseObject;
        Map<String, Object> dataList = renderInfo.getReport().getDataList();
        String jSONObject3 = jSONObject2.toString();
        HashMap hashMap = new HashMap(5);
        String a = m789a(jSONObject3);
        JSONObject jSONObject4 = (JSONObject) jSONObject.get(Integer.valueOf(num.intValue() - 1));
        if (OkConvertUtils.isNotEmpty(a)) {
            ReportDbInfo reportDbInfo = (ReportDbInfo) dataList.get(a);
            if (OkConvertUtils.isNotEmpty(reportDbInfo)) {
                hashMap.put("list", mo692a(renderInfo, reportDbInfo));
                JSONObject m856a = RenderUtil.m856a(RenderUtil.m856a(jSONObject2, (Boolean) true, (jSONObject5, str) -> {
                    return JmReportUtil.updateFormulaReferences(str, String.format("${%s_index+%s}", a, "%s"));
                }, ExpConstant.FORMULA_FUNCTIONS), (Boolean) true, (jSONObject6, str2) -> {
                    return JmReportUtil.replaceCellReferences(str2, String.format("${%s_index+%s}", a, "%s"));
                }, "=");
                DrillingUtil.setJimuRowId(m856a);
                String m800a = FreeMarkerUtils.m800a(mo769a(m856a.toString(), num2, a, m856a, jSONObject4), hashMap);
                try {
                    parseObject = JSONObject.parseObject(m800a);
                } catch (JSONException e) {
                    if (m800a.indexOf(ExpConstant.BACKSLASH) > 0) {
                        parseObject = JSONObject.parseObject(m800a.replace(ExpConstant.BACKSLASH, "\\\\"));
                    } else {
                        throw new JimuReportException(e.getMessage());
                    }
                }
                JSONObject jSONObject7 = new JSONObject(new LinkedHashMap());
                Integer num3 = 0;
                if (OkConvertUtils.isNotEmpty(parseObject)) {
                    int i = 0;
                    for (Map.Entry entry : parseObject.entrySet()) {
                        Object value = entry.getValue();
                        if (value instanceof JSONObject) {
                            String obj = entry.getKey().toString();
                            if (i == 0) {
                                num3 = Integer.valueOf(Integer.parseInt(obj));
                            }
                            JSONObject jSONObject8 = (JSONObject) value;
                            Iterator it = jSONObject8.getJSONObject(JmConst.JSON_CELLS).entrySet().iterator();
                            while (true) {
                                if (!it.hasNext()) {
                                    break;
                                }
                                JSONObject jSONObject9 = (JSONObject) ((Map.Entry) it.next()).getValue();
                                if (OkConvertUtils.isNotEmpty(jSONObject9)) {
                                    JSONArray jSONArray = jSONObject9.getJSONArray(JmConst.JSON_MERGE);
                                    if (OkConvertUtils.isNotEmpty(jSONArray)) {
                                        Integer valueOf = Integer.valueOf(Integer.parseInt(jSONArray.get(0).toString()));
                                        if (valueOf.intValue() > 0 && i > 0) {
                                            num3 = Integer.valueOf(num3.intValue() + valueOf.intValue());
                                        }
                                    }
                                }
                            }
                            if (i > 0) {
                                num3 = Integer.valueOf(num3.intValue() + 1);
                            }
                            jSONObject7.put(num3 + JmConst.STRING_EMPTY, jSONObject8);
                        }
                        i++;
                    }
                }
                mo706b(renderInfo, m856a, jSONObject7, num2);
                return jSONObject7;
            }
            return jSONObject2;
        }
        return null;
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public Object mo692a(RenderInfo renderInfo, ReportDbInfo reportDbInfo) {
        return reportDbInfo.getList();
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v107, types: [java.util.Map] */
    /* renamed from: c */
    public JSONObject m770c(RenderInfo renderInfo, JSONObject jSONObject) {
        HashMap hashMap = new HashMap(5);
        HashMap hashMap2 = new HashMap();
        for (Map.Entry entry : jSONObject.entrySet()) {
            String obj = entry.getKey().toString();
            JSONObject jSONObject2 = (JSONObject) entry.getValue();
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                Object value = ((Map.Entry) it.next()).getValue();
                JSONObject jSONObject3 = new JSONObject();
                if (value instanceof JSONObject) {
                    JSONObject m866q = RenderUtil.m866q((JSONObject) value);
                    String str = JmConst.STRING_EMPTY;
                    for (Map.Entry entry2 : m866q.entrySet()) {
                        String obj2 = entry2.getKey().toString();
                        JSONObject jSONObject4 = (JSONObject) entry2.getValue();
                        if (OkConvertUtils.isNotEmpty(jSONObject4)) {
                            String string = jSONObject4.getString("text");
                            String string2 = jSONObject4.getString(JmConst.JSON_CELL_DYNAMICMERGE);
                            String string3 = jSONObject4.getString(JmConst.JSON_AGGREGATE);
                            boolean z = OkConvertUtils.isNotEmpty(string3) && "group".equals(string3.toString());
                            if (z || OkConvertUtils.isNotEmpty(string2)) {
                                if (z || mo761a()) {
                                    str = str + string + ":";
                                } else if (OkConvertUtils.isNotEmpty(string2)) {
                                    str = string + ":" + obj2 + ":" + obj;
                                    HashMap hashMap3 = new HashMap();
                                    if (hashMap2.containsKey(obj2)) {
                                        hashMap3 = (HashMap) hashMap2.get(obj2);
                                    }
                                    if (string.equals(hashMap3.get("text"))) {
                                        str = (String) hashMap3.get("cellKey");
                                    }
                                    hashMap3.put("text", string);
                                    hashMap3.put("cellKey", str);
                                    hashMap2.put(obj2, hashMap3);
                                }
                                JSONObject m771a = m771a(renderInfo, hashMap, jSONObject4, str, obj2, obj);
                                if (OkConvertUtils.isNotEmpty(m771a)) {
                                    jSONObject3.put(obj2, m771a);
                                }
                            } else {
                                jSONObject3.put(obj2, jSONObject4);
                            }
                        }
                    }
                    jSONObject2.put(JmConst.JSON_CELLS, jSONObject3);
                }
            }
            jSONObject.put(obj, jSONObject2);
        }
        renderInfo.addMerges(RenderUtil.m852a((Map<String, JSONObject>) hashMap));
        return jSONObject;
    }

    /* renamed from: a */
    protected boolean mo761a() {
        return false;
    }

    /* renamed from: a */
    private JSONObject m771a(RenderInfo renderInfo, Map<String, JSONObject> map, JSONObject jSONObject, String str, String str2, String str3) {
        JSONObject jSONObject2 = map.get(str);
        if (OkConvertUtils.isNotEmpty(jSONObject2)) {
            JSONArray jSONArray = jSONObject2.getJSONArray(JmConst.JSON_MERGE);
            jSONObject2.put(JmConst.JSON_CELL_INDEX, str2);
            jSONObject2.put(JmConst.JSON_ROW_INDEX, str3);
            if (OkConvertUtils.isEmpty(jSONArray)) {
                jSONObject2.put(JmConst.JSON_MERGE, new Integer[]{1, 0});
                map.put(str, jSONObject2);
                return null;
            }
            Integer[] numArr = (Integer[]) jSONArray.toArray(new Integer[0]);
            Integer num = numArr[0];
            numArr[0] = Integer.valueOf(numArr[0].intValue() + 1);
            jSONObject2.put(JmConst.JSON_MERGE, numArr);
            map.putIfAbsent(str, jSONObject2);
            jSONObject.clear();
            return null;
        }
        map.put(str, jSONObject);
        return jSONObject;
    }

    /* renamed from: a */
    public Object m772a(List<FuncField> list, List<Map<String, Object>> list2, FuncField funcField, String str, Map<String, String> map) {
        Object obj = null;
        if (OkConvertUtils.isNotEmpty(list)) {
            String funcName = funcField.getFuncName();
            if (OkConvertUtils.isNotEmpty(funcName) && !"-1".equals(funcName)) {
                obj = new BigDecimal("0");
                String str2 = "=" + funcField.getFuncName();
                Integer decimalPlaces = funcField.getDecimalPlaces();
                List<Map<String, Object>> m870b = RenderUtil.m870b(list2, map, funcField.getFieldName() + str);
                if (CollectionUtils.isEmpty(m870b)) {
                    return 0;
                }
                if (JmConst.SUM.equals(str2)) {
                    obj = new BigDecimal(Double.valueOf(m870b.stream().mapToDouble(map2 -> {
                        return Double.parseDouble(OkConvertUtils.isNotEmpty(map2.get(new StringBuilder().append(funcField.getFieldName()).append(str).toString())) ? map2.get(funcField.getFieldName() + str).toString() : "0");
                    }).sum()).doubleValue()).setScale(decimalPlaces.intValue(), 4);
                }
                if (JmConst.MAX.equals(str2)) {
                    obj = new BigDecimal(Double.valueOf(m870b.stream().mapToDouble(map3 -> {
                        return Double.parseDouble(OkConvertUtils.isNotEmpty(map3.get(new StringBuilder().append(funcField.getFieldName()).append(str).toString())) ? map3.get(funcField.getFieldName() + str).toString() : "0");
                    }).max().getAsDouble()).doubleValue()).setScale(decimalPlaces.intValue(), 4);
                }
                if (JmConst.MIN.equals(str2)) {
                    obj = new BigDecimal(Double.valueOf(m870b.stream().mapToDouble(map4 -> {
                        return Double.parseDouble(OkConvertUtils.isNotEmpty(map4.get(new StringBuilder().append(funcField.getFieldName()).append(str).toString())) ? map4.get(funcField.getFieldName() + str).toString() : "0");
                    }).min().getAsDouble()).doubleValue()).setScale(decimalPlaces.intValue(), 4);
                }
                if (JmConst.AVERAGE.equals(str2)) {
                    obj = new BigDecimal(Double.valueOf(m870b.stream().mapToDouble(map5 -> {
                        return Double.parseDouble(OkConvertUtils.isNotEmpty(map5.get(new StringBuilder().append(funcField.getFieldName()).append(str).toString())) ? map5.get(funcField.getFieldName() + str).toString() : "0");
                    }).average().getAsDouble()).doubleValue()).setScale(decimalPlaces.intValue(), 4);
                }
                if (JmConst.COUNT.equals(str2)) {
                    obj = Integer.valueOf(m870b.size());
                }
            }
        }
        return obj;
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: b */
    public JSONObject mo706b(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num) {
        return m770c(renderInfo, jSONObject2);
    }
}
