package org.jeecg.modules.jmreport.desreport.render.p018a;

import com.alibaba.druid.support.json.JSONUtils;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;

import java.util.*;
import java.util.stream.Collectors;
import org.apache.commons.collections4.ListUtils;
import org.apache.commons.lang3.StringEscapeUtils;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportLink;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.handler.RowsRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.utils.FreeMarkerUtils;
import org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil;
import org.jeecg.modules.jmreport.desreport.util.DrillingUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/* compiled from: LoopBlockRenderStrategy.java */
@Component("loopBlockRenderStrategy")
/* renamed from: org.jeecg.modules.jmreport.desreport.render.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/a/a.class */
public class LoopBlockRenderStrategy implements RowsRenderHandler {

    /* renamed from: c */
    private static final Logger f525c = LoggerFactory.getLogger(LoopBlockRenderStrategy.class);

    /* renamed from: a */
    public static final String f526a = "subBeginEndRow";

    /* renamed from: b */
    public static final String f527b = "e3e3NcxzbUiGa53YYVXxWc8ADo5ISgQGx/gaZwERF91oAryDlivjqBv3wqRArgChupi+Y/Gg/swwGEyL0PuVFg==";

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0096d
    /* renamed from: a */
    public boolean mo649a(RenderInfo renderInfo, JSONObject jSONObject) {
        return OkConvertUtils.isNotEmpty(renderInfo.getLoopBlockList());
    }

    /* renamed from: a */
    private String m650a(JSONObject jSONObject, JSONObject jSONObject2, Integer num, Integer num2, List<Map<String, Object>> list) {
        Integer valueOf = Integer.valueOf((num2.intValue() - num.intValue()) + 1);
        Integer integer = jSONObject.getInteger(JmConst.JSON_SCI);
        Integer integer2 = jSONObject.getInteger(JmConst.JSON_ECI);
        Integer valueOf2 = Integer.valueOf(OkConvertUtils.getInt(jSONObject.getInteger(JmConst.JSON_LT), 1));
        StringBuilder sb = new StringBuilder();
        String string = jSONObject.getString(JmConst.JSON_DB);
        sb.append("{");
        sb.append(String.format("<#list list as %s>", string));
        boolean z = false;
        String str = JmConst.STRING_EMPTY;
        int intValue = num.intValue();
        int i = intValue;
        while (intValue <= num2.intValue()) {
            boolean z2 = false;
            Iterator<Map<String, Object>> it = list.iterator();
            while (true) {
                if (!it.hasNext()) {
                    break;
                }
                Map<String, Object> next = it.next();
                int[] iArr = (int[]) next.get(f526a);
                if (null != iArr && i == iArr[0]) {
                    String str2 = (String) next.get(JmConst.SUB_CODE);
                    sb.append(String.format("<#list %s as %s>", string + JmConst.DIAN + str2 + "List", str2));
                    sb.append(String.format("\"${(%s_index*%s)+%s+%s+(%s_index)%s}\":", string, valueOf, num, Integer.valueOf(intValue - num.intValue()), str2, str));
                    z2 = true;
                    z = true;
                    str = str + String.format("+%s.%ssubDataSize?default(0)", string, str2);
                    i = iArr[1];
                    break;
                }
            }
            if (!z2) {
                sb.append(String.format("<#assign rowNum=(%s_index*%s)+%s+%s", string, valueOf, num, Integer.valueOf(intValue - num.intValue())));
                if (z) {
                    sb.append(str);
                    sb.append("-1");
                }
                sb.append(" >");
                sb.append(String.format("<#if rowNum lt ((%s_index+1)*%s)+%s>", string, valueOf, num));
                sb.append("\"${rowNum}\":");
            }
            JSONObject jSONObject3 = (JSONObject) jSONObject2.get(Integer.valueOf(intValue));
//            JSONObject jSONObject4 = new JSONObject(new LinkedHashMap());
            JSONObject jSONObject4 = new JSONObject(new LinkedHashMap());
            JSONObject jSONObject5 = jSONObject3.getJSONObject(JmConst.JSON_CELLS);
            DrillingUtil.setJimuRowId(jSONObject3);
            if (OkConvertUtils.isNotEmpty(jSONObject5)) {
//                JSONObject jSONObject6 = new JSONObject(new LinkedHashMap());
                JSONObject jSONObject6 = new JSONObject(new LinkedHashMap());
                for (int intValue2 = integer.intValue(); intValue2 <= integer2.intValue(); intValue2++) {
                    if (OkConvertUtils.isNotEmpty(jSONObject5)) {
                        jSONObject6.put(intValue2 + JmConst.STRING_EMPTY, jSONObject5.getJSONObject(intValue2 + JmConst.STRING_EMPTY));
                    }
                }
                if (valueOf2.intValue() > 1) {
                    for (int i2 = 1; i2 <= valueOf2.intValue() - 1; i2++) {
                        JSONObject parseObject = JSONObject.parseObject(JSONObject.toJSONString(jSONObject5));
                        for (int intValue3 = integer.intValue(); intValue3 <= integer2.intValue(); intValue3++) {
                            JSONObject jSONObject7 = (JSONObject) parseObject.get(Integer.valueOf(intValue3));
                            String string2 = jSONObject7 == null ? JmConst.STRING_EMPTY : jSONObject7.getString("text");
                            int intValue4 = (((integer2.intValue() - integer.intValue()) + 1) * i2) + intValue3;
                            if (OkConvertUtils.isNotEmpty(string2) && string2.indexOf(ExpConstant.INDEX) <= -1 && string2.indexOf(ExpConstant.DOLLAR_PLACEHOLDER) > -1) {
                                jSONObject7.put("text", string2.replace("}", i2 + "}"));
                                jSONObject7.put(DrillingUtil.JIMU_ROW_ID, DrillingUtil.extractVariableName(string2) + DrillingUtil.JIMU_ROW_ID + i2 + "}");
                                jSONObject6.put(intValue4 + JmConst.STRING_EMPTY, jSONObject7);
                            } else {
                                jSONObject6.put(intValue4 + JmConst.STRING_EMPTY, jSONObject7);
                            }
                        }
                    }
                }
                jSONObject4.put(JmConst.JSON_CELLS, jSONObject6);
                Object obj = jSONObject3.get("height");
                if (OkConvertUtils.isNotEmpty(obj)) {
                    jSONObject4.put("height", obj);
                }
            }
            sb.append(JSONUtils.toJSONString(jSONObject4));
            if (intValue < num2.intValue()) {
                sb.append(JmConst.COMMA);
            }
            if (z2) {
                sb.append("</#list>");
            } else {
                sb.append("</#if>");
            }
            intValue++;
            i++;
        }
        sb.append(String.format("<#if %s_has_next>,</#if>", string));
        sb.append("</#list>");
        sb.append("}");
        return sb.toString();
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v330, types: [java.util.Map] */
    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0096d
    /* renamed from: b */
    public JSONObject mo651b(RenderInfo renderInfo, JSONObject jSONObject) {
//        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        Map<String, Object> dataList = renderInfo.getReport().getDataList();
        List list = (List) dataList.get(JmConst.JSON_LINK_DATA);
        HashMap hashMap = new HashMap();
//        if (null != list) {
//            hashMap = (Map) list.stream().filter(jimuReportLink -> {
//                return OkConvertUtils.isNotEmpty(jimuReportLink.getParameter());
//            }).map(jimuReportLink2 -> {
//                return JSONObject.parseObject(jimuReportLink2.getParameter().toString());
//            }).collect(Collectors.groupingBy(jSONObject3 -> {
//                return jSONObject3.getString(JmConst.MAIN_CODE);
//            }));
//        }
        if (null != list) {
            hashMap = (HashMap) list.stream().filter(jimuReportLink -> {
                return OkConvertUtils.isNotEmpty(((JimuReportLink)jimuReportLink).getParameter());
            }).map(jimuReportLink2 -> {
                return JSONObject.parseObject(((JimuReportLink)jimuReportLink2).getParameter().toString());
            }).collect(Collectors.groupingBy(jSONObject3 -> {
                return ((JSONObject)jSONObject3).getString(JmConst.MAIN_CODE);
            }));
        }
        JSONArray loopBlockList = renderInfo.getLoopBlockList();
        Iterator it = loopBlockList.iterator();
        while (it.hasNext()) {
            JSONObject jSONObject4 = (JSONObject) it.next();
            Integer integer = jSONObject4.getInteger(JmConst.JSON_SCI);
            Integer integer2 = jSONObject4.getInteger(JmConst.JSON_ECI);
            Integer integer3 = jSONObject4.getInteger(JmConst.JSON_SRI);
            Integer integer4 = jSONObject4.getInteger(JmConst.JSON_ERI);
            Integer valueOf = Integer.valueOf(OkConvertUtils.getInt(jSONObject4.getInteger(JmConst.JSON_LT), 1));
            if (integer3.intValue() > 0) {
                for (int i = 0; i < integer3.intValue(); i++) {
                    Object obj = jSONObject.get(Integer.valueOf(i));
                    if (OkConvertUtils.isNotEmpty(obj)) {
                        jSONObject2.put(i + JmConst.STRING_EMPTY, obj);
                    }
                }
            }
            String string = jSONObject4.getString(JmConst.JSON_DB);
            List<Map<String, Object>> arrayList = new ArrayList();
            ReportDbInfo reportDbInfo = (ReportDbInfo) dataList.get(string);
            if (OkConvertUtils.isNotEmpty(reportDbInfo)) {
                Object mo652a = mo652a(reportDbInfo);
                if (hashMap.containsKey(string)) {
                    Map map = (Map) dataList.get(JmConst.SUB_DATA);
//                    ((List) hashMap.get(string)).forEach(jSONObject5 -> {
//                        HashMap hashMap2 = new HashMap();
//                        String string2 = jSONObject5.getString(JmConst.SUB_CODE);
//                        List list2 = (List) jSONObject5.getJSONArray(JmConst.SUB_REPORT).stream().filter(Objects::nonNull).map(obj2 -> {
//                            return JSONObject.parseObject(obj2.toString());
//                        }).map(jSONObject5 -> {
//                            return jSONObject5.getString(JmConst.MAIN_FIELD);
//                        }).collect(Collectors.toList());
//                        hashMap2.put(JmConst.SUB_CODE, string2);
//                        hashMap2.put(JmConst.MAIN_FIELD, list2);
//                        arrayList.add(hashMap2);
//                    });
                    ((List) hashMap.get(string)).forEach(jSONObject5 -> {
                        HashMap hashMap2 = new HashMap();
                        String string2 = ((JSONObject) jSONObject5).getString(JmConst.SUB_CODE);
                        List list2 = (List) ((JSONObject) jSONObject5).getJSONArray(JmConst.SUB_REPORT).stream().filter(Objects::nonNull).map(obj2 -> {
                            return JSONObject.parseObject(obj2.toString());
                        }).map(jSONObject55 -> {
                            return jSONObject55.getString(JmConst.MAIN_FIELD);
                        }).collect(Collectors.toList());
                        hashMap2.put(JmConst.SUB_CODE, string2);
                        hashMap2.put(JmConst.MAIN_FIELD, list2);
                        arrayList.add(hashMap2);
                    });
                    arrayList.forEach(map2 -> {
                        int[] iArr = {-1, -1};
                        for (Map.Entry entry : jSONObject.entrySet()) {
                            int parseInt = Integer.parseInt((String) entry.getKey());
                            if (RenderUtil.m859a((JSONObject) entry.getValue(), ((HashMap)map2).get(JmConst.SUB_CODE) + JmConst.DIAN).booleanValue()) {
                                iArr[0] = parseInt;
                                iArr[1] = parseInt;
                            }
                        }
                        ((HashMap)map2).put(f526a, iArr);
                    });
                    int i2 = 0;
                    for (int intValue = integer4.intValue(); intValue > integer3.intValue(); intValue--) {
                        JSONObject jSONObject6 = ((JSONObject) jSONObject.get(Integer.valueOf(intValue))).getJSONObject(JmConst.JSON_CELLS);
                        ArrayList arrayList2 = new ArrayList();
                        jSONObject6.forEach((str, obj2) -> {
                            int parseInt = Integer.parseInt(str);
                            if (parseInt >= integer.intValue() && parseInt <= integer2.intValue()) {
                                arrayList2.add((JSONObject) obj2);
                            }
                        });
                        if (!arrayList2.stream().allMatch(jSONObject7 -> {
                            return OkConvertUtils.isEmpty(((JSONObject)jSONObject7).getString("text")) || OkConvertUtils.isEmpty(((JSONObject)jSONObject7).getString("text").trim());
                        })) {
                            break;
                        }
                        i2++;
                    }
                    int size = i2 / arrayList.size();
                    int i3 = 0;
                    while (i3 < arrayList.size()) {
                        int[] iArr = (int[]) arrayList.get(i3).get(f526a);
                        iArr[0] = iArr[0] + (size * i3);
                        iArr[1] = iArr[1] + (size * i3) + size + (i3 == 0 ? 1 : 0);
                        i3++;
                    }
                    if (OkConvertUtils.isNotEmpty(arrayList) && OkConvertUtils.isNotEmpty(map)) {
                        ArrayList arrayList3 = new ArrayList();
                        for (Object jSONObject8 : (List) mo652a) {
                            ArrayList arrayList4 = new ArrayList();
                            for (Map<String, Object> map3 : arrayList) {
                                String str2 = (String) map3.get(JmConst.SUB_CODE);
                                List list2 = (List) map3.get(JmConst.MAIN_FIELD);
                                StringBuilder sb = new StringBuilder(str2);
                                Iterator it2 = list2.iterator();
                                while (it2.hasNext()) {
//                                    sb.append(jSONObject8.get((String) it2.next()).toString()).append(InterfaceC0018a.f125B);
                                    sb.append(((JSONObject)jSONObject8).get((String) it2.next()).toString()).append(CommonConstant.UNDERSCORE);
                                }
                                List list3 = (List) map.get(sb.toString());
                                if (null == list3 || list3.isEmpty()) {
                                    list3 = new ArrayList(1);
                                    list3.add(new JSONObject());
                                }
                                int[] iArr2 = (int[]) map3.get(f526a);
                                int i4 = iArr2[1] - iArr2[0];
                                if (i4 > list3.size()) {
                                    JSONObject jSONObject9 = !arrayList4.isEmpty() ? (JSONObject) arrayList4.get(0) : null;
                                    if (null == jSONObject9) {
//                                        jSONObject9 = OkConvertUtils.jsonDeepClone(jSONObject8);
                                        jSONObject9 = OkConvertUtils.jsonDeepClone((JSONObject)jSONObject8);
                                    }
                                    jSONObject9.put(str2 + "List", list3);
                                    jSONObject9.put(str2 + "subDataSize", Integer.valueOf(list3.size()));
                                    if (arrayList4.isEmpty()) {
                                        arrayList4.add(0, jSONObject9);
                                    } else {
                                        arrayList4.set(0, jSONObject9);
                                    }
                                    if (arrayList4.size() > 1) {
                                        for (int i5 = 1; i5 < arrayList4.size(); i5++) {
                                            JSONObject jSONObject10 = (JSONObject) arrayList4.get(i5);
                                            jSONObject10.put(str2 + "subDataSize", 1);
                                            jSONObject10.put(str2 + "List", Collections.singletonList(new JSONObject()));
                                        }
                                    }
                                } else {
                                    List partition = ListUtils.partition(list3, i4);
                                    int i6 = 0;
                                    while (i6 < partition.size()) {
                                        List list4 = (List) partition.get(i6);
                                        JSONObject jSONObject11 = arrayList4.size() > i6 ? (JSONObject) arrayList4.get(i6) : null;
                                        if (null == jSONObject11) {
//                                            jSONObject11 = OkConvertUtils.jsonDeepClone(jSONObject8);
                                            jSONObject11 = OkConvertUtils.jsonDeepClone((JSONObject) jSONObject8);
                                        }
                                        jSONObject11.put(str2 + "subDataSize", Integer.valueOf(list4.size()));
                                        jSONObject11.put(str2 + "List", list4);
                                        if (arrayList4.size() > i6) {
                                            arrayList4.set(i6, jSONObject11);
                                        } else {
                                            arrayList4.add(jSONObject11);
                                        }
                                        i6++;
                                    }
                                    if (partition.size() < arrayList4.size()) {
                                        for (int size2 = partition.size(); size2 < arrayList4.size(); size2++) {
                                            JSONObject jSONObject12 = (JSONObject) arrayList4.get(size2);
                                            jSONObject12.put(str2 + "subDataSize", 1);
                                            jSONObject12.put(str2 + "List", Collections.singletonList(new JSONObject()));
                                        }
                                    }
                                }
                            }
                            arrayList3.addAll(arrayList4);
                        }
                        mo652a = arrayList3;
                    }
                }
                HashMap hashMap2 = new HashMap(5);
                if (OkConvertUtils.isNotEmpty(mo652a) && (mo652a instanceof List)) {
                    List<JSONObject> list5 = (List) mo652a;
                    if (valueOf.intValue() > 1) {
                        List list6 = (List) arrayList.stream().map(map4 -> {
                            return ((String) map4.get(JmConst.SUB_CODE)) + "List";
                        }).collect(Collectors.toList());
                        int i7 = 0;
                        ArrayList arrayList5 = new ArrayList();
                        JSONObject jSONObject13 = new JSONObject();
                        for (JSONObject jSONObject14 : list5) {
                            if (i7 % valueOf.intValue() == 0) {
                                jSONObject13 = new JSONObject();
                                jSONObject13.put("idx", Integer.valueOf(i7 + 1));
                                jSONObject13.putAll(jSONObject14);
                                arrayList5.add(jSONObject13);
                            } else {
                                for (Map.Entry entry : jSONObject14.entrySet()) {
                                    String obj3 = entry.getKey().toString();
                                    if (list6.contains(obj3)) {
                                        List list7 = (List) jSONObject13.get(obj3);
                                        List list8 = (List) entry.getValue();
                                        for (int i8 = 0; i8 < list8.size(); i8++) {
                                            JSONObject jSONObject15 = (JSONObject) list8.get(i8);
                                            JSONObject jSONObject16 = new JSONObject();
                                            if (list7.size() > i8) {
                                                jSONObject16 = (JSONObject) list7.get(i8);
                                            } else {
                                                list7.add(jSONObject16);
                                            }
                                            for (Map.Entry entry2 : jSONObject15.entrySet()) {
                                                String obj4 = entry2.getKey().toString();
                                                jSONObject16.put("idx" + (i7 % valueOf.intValue()), Integer.valueOf(i7 + 1));
                                                jSONObject16.put(obj4 + (i7 % valueOf.intValue()), entry2.getValue());
                                            }
                                        }
                                        jSONObject13.put(obj3.substring(0, obj3.indexOf("List")) + "subDataSize", Integer.valueOf(list7.size()));
                                    } else {
                                        jSONObject13.put("idx" + (i7 % valueOf.intValue()), Integer.valueOf(i7 + 1));
                                        jSONObject13.put(obj3 + (i7 % valueOf.intValue()), entry.getValue());
                                    }
                                }
                            }
                            i7++;
                        }
                        mo652a = arrayList5;
                    }
                    hashMap2.put("list", mo652a);
                }
                jSONObject4.put(JmConst.LOOP_BLOCK_ROWS, JSONObject.parseObject(StringEscapeUtils.unescapeJson(FreeMarkerUtils.m800a(m650a(jSONObject4, jSONObject, integer3, integer4, arrayList), hashMap2))));
            }
        }
        if (loopBlockList != null && loopBlockList.size() > 0) {
            return m657a(loopBlockList, jSONObject);
        }
        return jSONObject;
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0096d
    /* renamed from: a */
    public Object mo652a(ReportDbInfo reportDbInfo) {
        return reportDbInfo.getList();
    }

    /* renamed from: a */
    private void m653a(JSONArray jSONArray) {
        Collections.sort(jSONArray, new Comparator<Object>() { // from class: org.jeecg.modules.jmreport.desreport.render.a.a.1
            @Override // java.util.Comparator
            public int compare(Object o1, Object o2) {
                return ((JSONObject) o1).getInteger(JmConst.JSON_SRI).intValue() - ((JSONObject) o2).getInteger(JmConst.JSON_SRI).intValue();
            }
        });
    }

    /* renamed from: a */
    private List<String> m654a(JSONObject jSONObject) {
        return (List) jSONObject.keySet().stream().sorted(new Comparator<String>() { // from class: org.jeecg.modules.jmreport.desreport.render.a.a.2
            @Override // java.util.Comparator
            /* renamed from: a, reason: merged with bridge method [inline-methods] */
            public int compare(String str, String str2) {
                try {
                    return Integer.valueOf(Integer.parseInt(str)).intValue() - Integer.valueOf(Integer.parseInt(str2)).intValue();
                } catch (Exception e) {
                    LoopBlockRenderStrategy.f525c.error(e.getMessage(), e);
                    return 1;
                }
            }
        }).collect(Collectors.toList());
    }

    /* renamed from: a */
    private int m655a(JSONObject jSONObject, JSONObject jSONObject2, int i) {
        JSONObject jSONObject3 = jSONObject2.getJSONObject(JmConst.LOOP_BLOCK_ROWS);
        if (null == jSONObject3) {
            return 0;
        }
        for (String str : jSONObject3.keySet()) {
            jSONObject.put(String.valueOf(Integer.valueOf(Integer.parseInt(str)).intValue() + i), jSONObject3.get(str));
        }
        Integer integer = jSONObject2.getInteger(JmConst.JSON_SRI);
        Integer integer2 = jSONObject2.getInteger(JmConst.JSON_ERI);
        jSONObject2.remove(JmConst.LOOP_BLOCK_ROWS);
        return jSONObject3.size() - ((integer2.intValue() - integer.intValue()) + 1);
    }

    /* renamed from: b */
    private Integer m656b(String str) {
        Integer num = -1;
        try {
            num = Integer.valueOf(Integer.parseInt(str));
        } catch (Exception e) {
            f525c.error(e.getMessage(), e);
        }
        return num;
    }

    /* renamed from: a */
    private JSONObject m657a(JSONArray jSONArray, JSONObject jSONObject) {
//        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        m653a(jSONArray);
        List<String> m654a = m654a(jSONObject);
        int i = 0;
        int i2 = -1;
        for (int i3 = 0; i3 < jSONArray.size(); i3++) {
            JSONObject jSONObject3 = jSONArray.getJSONObject(i3);
            Integer integer = jSONObject3.getInteger(JmConst.JSON_SRI);
            for (int i4 = 0; i4 < m654a.size(); i4++) {
                String str = m654a.get(i4);
                Integer m656b = m656b(str);
                if (m656b.intValue() <= i2 || m656b.intValue() >= integer.intValue()) {
                    if (m656b.intValue() > integer.intValue()) {
                        break;
                    }
                } else {
                    Object obj = jSONObject.get(str);
                    if (OkConvertUtils.isNotEmpty(obj)) {
                        jSONObject2.put(String.valueOf(m656b.intValue() + i), obj);
                    }
                }
            }
            i += m655a(jSONObject2, jSONObject3, i);
            i2 = jSONObject3.getInteger(JmConst.JSON_ERI).intValue();
        }
        for (int i5 = 0; i5 < m654a.size(); i5++) {
            String str2 = m654a.get(i5);
            Integer m656b2 = m656b(str2);
            if (m656b2.intValue() > i2) {
                Object obj2 = jSONObject.get(str2);
                if (OkConvertUtils.isNotEmpty(obj2)) {
                    jSONObject2.put(String.valueOf(m656b2.intValue() + i), obj2);
                }
            }
        }
        return jSONObject2;
    }
}
