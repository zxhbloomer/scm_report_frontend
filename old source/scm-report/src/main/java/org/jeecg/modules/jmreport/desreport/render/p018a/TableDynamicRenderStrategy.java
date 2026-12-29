package org.jeecg.modules.jmreport.desreport.render.p018a;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.io.UnsupportedEncodingException;
import java.net.URLEncoder;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.apache.commons.lang3.StringEscapeUtils;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.handler.p022a.RecursionHandler;
import org.jeecg.modules.jmreport.desreport.render.p021b.DynamicColumn;
import org.jeecg.modules.jmreport.desreport.render.p021b.FuncField;
import org.jeecg.modules.jmreport.desreport.render.p021b.GroupColumn;
import org.jeecg.modules.jmreport.desreport.render.utils.ExcelColumn;
import org.jeecg.modules.jmreport.desreport.render.utils.FreeMarkerUtils;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;
import org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil;
import org.jeecg.modules.jmreport.desreport.render.utils.ReportDataUtil;
import org.jeecg.modules.jmreport.desreport.render.utils.ReportUtil;
import org.jeecg.modules.jmreport.desreport.util.DrillingUtil;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/* compiled from: TableDynamicRenderStrategy.java */
@Component("tableDynamicRenderStrategy")
/* renamed from: org.jeecg.modules.jmreport.desreport.render.a.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/a/b.class */
public class TableDynamicRenderStrategy extends TableRenderStrategy {

    /* renamed from: a */
    private static final Logger f543a = LoggerFactory.getLogger(TableDynamicRenderStrategy.class);

    /* renamed from: b */
    private final ThreadLocal<List<DynamicColumn>> f544b = new ThreadLocal<>();

    /* renamed from: c */
    private final ThreadLocal<Integer[]> f545c = new ThreadLocal<>();

    /* renamed from: d */
    private final ThreadLocal<List<GroupColumn>> f546d = new ThreadLocal<>();

    /* renamed from: e */
    private final ThreadLocal<List<String>> f547e = new ThreadLocal<>();

    /* renamed from: f */
    private final ThreadLocal<List<FuncField>> f548f = new ThreadLocal<>();

    /* renamed from: g */
    private final ThreadLocal<Integer> f549g = ThreadLocal.withInitial(() -> {
        return 0;
    });

    /* renamed from: h */
    private final ThreadLocal<Map<String, Object>> f550h = new ThreadLocal<>();

    /* renamed from: i */
    private final ThreadLocal<List<String>> f551i = new ThreadLocal<>();

    /* renamed from: j */
    private final ThreadLocal<Integer> f552j = ThreadLocal.withInitial(() -> {
        return 0;
    });

    /* renamed from: k */
    private final ThreadLocal<List<String>> f553k = ThreadLocal.withInitial(LinkedList::new);

    /* renamed from: l */
    private final ThreadLocal<List<String>> f554l = ThreadLocal.withInitial(LinkedList::new);

    /* renamed from: m */
    private final ThreadLocal<List<Integer>> f555m = ThreadLocal.withInitial(LinkedList::new);

    /* renamed from: n */
    private final ThreadLocal<List<Integer>> f556n = ThreadLocal.withInitial(LinkedList::new);

    /* renamed from: o */
    private final ThreadLocal<Map<String, List<Integer>>> f557o = new ThreadLocal<>();

    /* renamed from: p */
    private final ThreadLocal<Map<String, String>> f558p = new ThreadLocal<>();

    public List<DynamicColumn> getDynamicColumns() {
        return this.f544b.get();
    }

    public void setDynamicColumns(List<DynamicColumn> dynamicColumns) {
        this.f544b.set(dynamicColumns);
    }

    public Integer[] getDynamicCellRange() {
        return this.f545c.get();
    }

    public void setDynamicCellRange(Integer[] dynamicCellRange) {
        this.f545c.set(dynamicCellRange);
    }

    public List<GroupColumn> getGroupNames() {
        return this.f546d.get();
    }

    public void setGroupNames(List<GroupColumn> groupNames) {
        this.f546d.set(groupNames);
    }

    public List<String> getSubtotalGroupField() {
        return this.f547e.get();
    }

    public void setSubtotalGroupField(List<String> subtotalGroupField) {
        this.f547e.set(subtotalGroupField);
    }

    public List<FuncField> getSubtotalFieldList() {
        return this.f548f.get();
    }

    public void setSubtotalFieldList(List<FuncField> subtotalFieldList) {
        this.f548f.set(subtotalFieldList);
    }

    public void setCalculationRulesMap(Map<String, String> calculationRulesMap) {
        this.f558p.set(calculationRulesMap);
    }

    public Map<String, String> getCalculationRulesMap() {
        return this.f558p.get();
    }

    public int getCount() {
        return this.f549g.get().intValue();
    }

    public void setCount(int count) {
        this.f549g.set(Integer.valueOf(count));
    }

    public Map<String, Object> getMapData() {
        return this.f550h.get();
    }

    public void setMapData(Map<String, Object> mapData) {
        this.f550h.set(mapData);
    }

    public List<String> getGroupRightIndex() {
        return this.f551i.get();
    }

    public void setGroupRightIndex(List<String> groupRightIndex) {
        this.f551i.set(groupRightIndex);
    }

    public int getDynamicCellIndex() {
        return this.f552j.get().intValue();
    }

    public void setDynamicCellIndex(int dynamicCellIndex) {
        this.f552j.set(Integer.valueOf(dynamicCellIndex));
    }

    public List<String> getKey2() {
        return this.f553k.get();
    }

    public void setKey2(List<String> key2) {
        this.f553k.set(key2);
    }

    public List<String> getKey3() {
        return this.f554l.get();
    }

    public void setKey3(List<String> key3) {
        this.f554l.set(key3);
    }

    public List<Integer> getMerge2() {
        return this.f555m.get();
    }

    public void setMerge2(List<Integer> merge2) {
        this.f555m.set(merge2);
    }

    public List<Integer> getMerge3() {
        return this.f556n.get();
    }

    public void setMerge3(List<Integer> merge3) {
        this.f556n.set(merge3);
    }

    public Map<String, List<Integer>> getGroupFieldList() {
        return this.f557o.get();
    }

    public void setGroupFieldList(Map<String, List<Integer>> groupFieldList) {
        this.f557o.set(groupFieldList);
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.C0085e, org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public boolean mo689a(RenderInfo renderInfo, JSONObject jSONObject) {
        return CommonUtils.containsKeywordsInJson(jSONObject, ExpConstant.DYNAMIC, ExpConstant.GROUP_RIGHT) && !RegexMatches.m815a(renderInfo.getReport().getJsonStrJson());
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: b */
    public JSONObject mo690b(RenderInfo renderInfo, JSONObject jSONObject) {
        if (OkConvertUtils.isNotEmpty(renderInfo.getGroupRightColumn())) {
            RenderUtil.m858b(jSONObject, (jSONObject2, str) -> {
                String replace = RegexMatches.m802a(str, 2).replace(ExpConstant.GROUP_RIGHT, JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                renderInfo.addEachRow(replace, jSONObject2);
                return replace;
            }, ExpConstant.GROUP_RIGHT);
        }
        setGroupRightIndex(new LinkedList());
        return jSONObject;
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public JSONObject mo691a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num) {
        setDynamicColumns(RenderUtil.m848l(jSONObject2));
        setDynamicCellRange(RenderUtil.m850n(jSONObject2));
        setGroupNames(RenderUtil.m837a(jSONObject2));
        Collections.reverse(getGroupNames());
        setSubtotalGroupField(RenderUtil.m844h(jSONObject2));
        setSubtotalFieldList(RenderUtil.m845i(jSONObject2));
        setCalculationRulesMap(RenderUtil.m869r(jSONObject2));
        f543a.debug("动态列", getDynamicColumns());
        return RenderUtil.m855a(jSONObject2, (jSONObject3, str) -> {
            return str.replace(ExpConstant.DYNAMIC, JmConst.STRING_EMPTY).replace(ExpConstant.GROUP, JmConst.STRING_EMPTY).replace(")}", "}");
        }, ExpConstant.GROUP, ExpConstant.DYNAMIC);
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.C0085e, org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public Object mo692a(RenderInfo renderInfo, ReportDbInfo reportDbInfo) {
        setCount(0);
        setGroupFieldList(new TreeMap());
        List<GroupColumn> groupRightColumn = renderInfo.getGroupRightColumn();
        List<GroupColumn> groupUpColumn = renderInfo.getGroupUpColumn();
        List<Map<String, Object>> list = reportDbInfo.getList();
        LinkedList linkedList = new LinkedList();
        if (OkConvertUtils.isNotEmpty(groupUpColumn)) {
            linkedList.addAll(groupUpColumn);
        }
        if (OkConvertUtils.isNotEmpty(groupRightColumn)) {
            linkedList.addAll(groupRightColumn);
        }
        List<Map<String, Object>> m823a = RenderUtil.m823a(m719a(RenderUtil.m823a(list, linkedList), groupRightColumn, groupUpColumn), linkedList);
        setGroupRightIndex(m695a(m823a, groupRightColumn));
        LinkedList linkedList2 = new LinkedList();
        linkedList2.addAll(groupUpColumn);
        if (OkConvertUtils.isEmpty(linkedList2)) {
            linkedList2.addAll(groupRightColumn);
        }
        Map<String, Object> m851d = RenderUtil.m851d(m823a, linkedList2);
        final LinkedHashMap linkedHashMap = new LinkedHashMap(5);
        setMapData(m851d);
        RenderUtil.m821a(new LinkedList(), m851d, new RecursionHandler() { // from class: org.jeecg.modules.jmreport.desreport.render.a.b.1
            @Override // org.jeecg.modules.jmreport.desreport.render.handler.p022a.InterfaceC0093c
            /* renamed from: a */
            public List<JSONObject> mo741a(String str, List<JSONObject> list2, JSONObject jSONObject, String str2) {
                JSONArray jSONArray = OkConvertUtils.isNotEmpty(linkedHashMap.get(str2)) ? (JSONArray) linkedHashMap.get(str2) : new JSONArray();
                Iterator<JSONObject> it = list2.iterator();
                while (it.hasNext()) {
                    jSONArray.add(it.next());
                }
                linkedHashMap.put(str2, jSONArray);
                return list2;
            }
        }, (JSONObject) null, JmConst.STRING_EMPTY);
        LinkedList linkedList3 = new LinkedList();
        List<JSONObject> linkedList4 = new LinkedList();
        JSONObject jSONObject = new JSONObject();
        if (OkConvertUtils.isNotEmpty(groupRightColumn)) {
            if (OkConvertUtils.isEmpty(groupUpColumn)) {
                new LinkedList();
                for (GroupColumn groupColumn : groupRightColumn) {
                    HashSet hashSet = new HashSet();
                    linkedHashMap.forEach((str, jSONArray) -> {
                        str.toString().split(CommonConstant.UNDERSCORE);
//                        Iterator it = jSONArray.iterator();
                        Iterator it = ((JSONArray)jSONArray).iterator();
                        while (it.hasNext()) {
                            String obj = ((JSONObject) it.next()).get(groupColumn.getNoSuffixColumn()).toString();
                            if (OkConvertUtils.isNotEmpty(obj)) {
                                hashSet.add(obj);
                            }
                        }
                    });
                }
                m711a(renderInfo, jSONObject, m851d, JmConst.STRING_EMPTY);
                setCount(jSONObject.size());
                renderInfo.setLen(Integer.valueOf(jSONObject.size()));
                linkedList4.add(jSONObject);
                Collections.reverse(linkedList3);
            } else {
                ReportDataUtil.m893a(m823a, groupRightColumn);
                linkedList4 = m709a(renderInfo, linkedHashMap);
            }
        }
        Collections.reverse(groupUpColumn);
        List<JSONObject> m824b = RenderUtil.m824b(linkedList4, linkedList);
        for (GroupColumn groupColumn2 : groupUpColumn) {
            if (OkConvertUtils.isNotEmpty(m824b)) {
                renderInfo.setLen(Integer.valueOf(m824b.get(0).size()));
            }
        }
        if (OkConvertUtils.isNotEmpty(getSubtotalGroupField()) && OkConvertUtils.isNotEmpty(getSubtotalFieldList())) {
            Iterator<String> it = getSubtotalGroupField().iterator();
            while (it.hasNext()) {
                m824b = m693a(m824b, it.next());
            }
            return m824b;
        }
        return m824b;
    }

    /* renamed from: a */
    private List<JSONObject> m693a(List<JSONObject> list, String str) {
        LinkedList linkedList = new LinkedList();
        HashMap hashMap = new HashMap(10);
        Map hashMap2 = new HashMap(10);
        if (OkConvertUtils.isNotEmpty(list)) {
            int i = 0;
            ArrayList arrayList = new ArrayList();
            for (JSONObject jSONObject : list) {
                Map jSONObject2 = new JSONObject();
                String str2 = "key";
                Iterator<GroupColumn> it = getGroupNames().iterator();
                while (it.hasNext()) {
                    String noSuffixColumn = it.next().getNoSuffixColumn();
                    Object obj = jSONObject.get(noSuffixColumn);
                    str2 = str2 + obj;
                    jSONObject2.put(noSuffixColumn, obj);
                    if (noSuffixColumn.equals(str)) {
                        break;
                    }
                }
                Object obj2 = hashMap.get(str2);
                if (i > 0 && OkConvertUtils.isEmpty(obj2)) {
                    m694a(linkedList, (Map<String, Object>) hashMap2, hashMap, str, arrayList);
                    for (int i2 = 0; i2 < getGroupRightIndex().size(); i2++) {
                        if (OkConvertUtils.isNotEmpty(getSubtotalFieldList())) {
                            for (FuncField funcField : getSubtotalFieldList()) {
                                arrayList.clear();
                            }
                        }
                    }
                }
                if (OkConvertUtils.isNotEmpty(getSubtotalFieldList()) && OkConvertUtils.isEmpty(jSONObject.get(JmConst.JEECG_TOTAL))) {
                    arrayList.add(jSONObject);
                }
                hashMap2 = jSONObject2;
                linkedList.add(jSONObject);
                if (i == list.size() - 1) {
                    m694a(linkedList, (Map<String, Object>) hashMap2, hashMap, str, arrayList);
                }
                i++;
                hashMap.put(str2, true);
            }
        }
        return linkedList;
    }

    /* renamed from: a */
    private void m694a(List<JSONObject> list, Map<String, Object> map, Map<String, Object> map2, String str, List<Map<String, Object>> list2) {
        for (int i = 0; i < getGroupRightIndex().size(); i++) {
            if (OkConvertUtils.isNotEmpty(getSubtotalFieldList())) {
                for (FuncField funcField : getSubtotalFieldList()) {
                    map2.put(funcField.getFieldName() + CommonConstant.UNDERSCORE + getGroupRightIndex().get(i), m772a(getSubtotalFieldList(), list2, funcField, CommonConstant.UNDERSCORE + getGroupRightIndex().get(i), getCalculationRulesMap()));
                }
            }
        }
        JSONObject jSONObject = new JSONObject();
        jSONObject.putAll(map);
        jSONObject.putAll(map2);
        Boolean bool = false;
        for (GroupColumn groupColumn : getGroupNames()) {
            String noSuffixColumn = groupColumn.getNoSuffixColumn();
            if (noSuffixColumn.equals(str)) {
                bool = true;
            }
            if (bool.booleanValue()) {
                jSONObject.put(noSuffixColumn, map.get(str) + JmConst.JSON_CELL_TOTAL_SEPARATE + OkConvertUtils.getString(groupColumn.getTotalText(), "合计"));
                bool = false;
            }
        }
        jSONObject.put(JmConst.JEECG_TOTAL, true);
        int i2 = 0;
        Iterator<GroupColumn> it = getGroupNames().iterator();
        while (it.hasNext()) {
            String string = jSONObject.getString(it.next().getNoSuffixColumn());
            if (OkConvertUtils.isNotEmpty(string) && string.contains(JmConst.JSON_CELL_TOTAL_SEPARATE)) {
                i2++;
            }
        }
        if (i2 <= 1) {
            list.add(jSONObject);
        }
    }

    /* renamed from: a */
    private List<String> m695a(List<Map<String, Object>> list, List<GroupColumn> list2) {
        LinkedList linkedList = new LinkedList();
        if (OkConvertUtils.isNotEmpty(list2)) {
            for (GroupColumn groupColumn : list2) {
                GroupColumn groupColumn2 = new GroupColumn();
                groupColumn2.setColumn(groupColumn.getColumn());
                groupColumn2.setSort(groupColumn.getSort());
                groupColumn2.setSuffixText(groupColumn.getSuffixText());
                linkedList.add(groupColumn2);
            }
        }
        Map m851d = RenderUtil.m851d(list, linkedList);
        LinkedList linkedList2 = new LinkedList();
//        for (Map.Entry entry : m851d.entrySet()) {
        for (Map.Entry<String, Object> entry : ((Map<String, Object>) m851d).entrySet()) {
            String str = JmConst.STRING_EMPTY;
            Object key = entry.getKey();
            if (key != null) {
                str = key.toString();
            }
            Object value = entry.getValue();
            if (value instanceof HashMap) {
//                for (Map.Entry entry2 : ((HashMap) value).entrySet()) {
                for (Map.Entry<String, Object> entry2 : ((HashMap<String, Object>) value).entrySet()) {
                    String m710b = m710b((String) entry2.getKey());
                    str = m710b(str);
                    Object value2 = entry2.getValue();
                    if (value2 instanceof HashMap) {
//                        for (Map.Entry entry3 : ((HashMap) value2).entrySet()) {
                        for (Map.Entry<String, Object> entry3 : ((HashMap<String, Object>) value2).entrySet()) {
                            String m710b2 = m710b((String) entry3.getKey());
                            Object value3 = entry3.getValue();
                            if (value3 instanceof ArrayList) {
                                if (((ArrayList) value3).size() >= 1) {
                                    linkedList2.add(str + CommonConstant.UNDERSCORE + m710b + CommonConstant.UNDERSCORE + m710b(m710b2));
                                } else {
                                    linkedList2.add(str + CommonConstant.UNDERSCORE + m710b);
                                }
                            }
                        }
                    } else {
                        linkedList2.add(str + CommonConstant.UNDERSCORE + m710b);
                    }
                }
            }
            if (value instanceof ArrayList) {
                linkedList2.add(m710b(str));
            }
        }
        return linkedList2;
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Type inference failed for: r0v276, types: [java.util.List] */
    /* renamed from: a */
    private String m696a(RenderInfo renderInfo, String str, Integer num, String str2, JSONObject jSONObject, JSONObject jSONObject2, List<JSONObject> list) {
        List<GroupColumn> groupUpColumn = renderInfo.getGroupUpColumn();
        StringBuilder sb = new StringBuilder();
        sb.append("{");
        sb.append(String.format("<#list list as %s>", str2));
        sb.append(String.format("\"${%s_index+%s}\":", str2, num));
        JSONObject parseObject = JSONObject.parseObject(str);
        DrillingUtil.setJimuRowId(parseObject);
        JSONObject jSONObject3 = parseObject.getJSONObject(JmConst.JSON_CELLS);
        JSONObject parseObject2 = JSONObject.parseObject(jSONObject3.toString());
        JSONObject m865p = RenderUtil.m865p(jSONObject2);
        JSONObject cols = renderInfo.getCols();
        Integer num2 = 0;
        LinkedList<JSONObject> linkedList = new LinkedList();
        HashMap hashMap = new HashMap();
        LinkedList linkedList2 = new LinkedList();
        if (OkConvertUtils.isNotEmpty(groupUpColumn)) {
            for (int i = 0; i < getGroupRightIndex().size(); i++) {
                for (Map.Entry entry : jSONObject3.entrySet()) {
                    Integer valueOf = Integer.valueOf(Integer.parseInt(entry.getKey().toString()));
                    JSONObject jSONObject4 = (JSONObject) entry.getValue();
                    String string = jSONObject4.getString("text");
                    String string2 = jSONObject4.getString(DrillingUtil.JIMU_ROW_ID);
                    String m802a = RegexMatches.m802a(string, 2);
                    if (OkConvertUtils.isNotEmpty(m802a)) {
                        if (getDynamicColumns().stream().filter(dynamicColumn -> {
                            return dynamicColumn.getName().equals(m802a);
                        }).findFirst().isPresent()) {
                            if (i == 0) {
                                JSONObject jSONObject5 = (JSONObject) parseObject2.get(valueOf);
                                jSONObject5.put("text", m699a(string, (Object) (CommonConstant.UNDERSCORE + getGroupRightIndex().get(i))));
                                jSONObject5.put(DrillingUtil.JIMU_ROW_ID, m699a(string2, (Object) (CommonConstant.UNDERSCORE + getGroupRightIndex().get(i))));
                            } else {
                                Integer valueOf2 = Integer.valueOf((getDynamicColumns().size() * i) + valueOf.intValue());
                                JSONObject jSONObject6 = cols.getJSONObject((valueOf2.intValue() - (getDynamicColumns().size() * i)) + JmConst.STRING_EMPTY);
                                if (OkConvertUtils.isNotEmpty(jSONObject6)) {
                                    renderInfo.addCols(valueOf2 + JmConst.STRING_EMPTY, JSONObject.parseObject(JSONObject.toJSONString(jSONObject6)));
                                }
                                JSONObject jSONObject7 = new JSONObject();
                                jSONObject7.putAll(jSONObject4);
                                jSONObject7.put("text", m699a(jSONObject7.getString("text"), (Object) (CommonConstant.UNDERSCORE + getGroupRightIndex().get(i))));
                                jSONObject7.put(DrillingUtil.JIMU_ROW_ID, m699a(jSONObject7.getString(DrillingUtil.JIMU_ROW_ID), (Object) (CommonConstant.UNDERSCORE + getGroupRightIndex().get(i))));
                                JSONObject jSONObject8 = parseObject2.getJSONObject(valueOf2.toString());
                                if (OkConvertUtils.isNotEmpty(jSONObject8)) {
                                    linkedList.add(jSONObject8);
                                }
                                parseObject2.put(valueOf2.toString(), jSONObject7);
                                if (OkConvertUtils.isNotEmpty(m865p)) {
                                    JSONObject jSONObject9 = m865p.getJSONObject(valueOf.toString());
                                    if (OkConvertUtils.isNotEmpty(jSONObject9)) {
                                        JSONObject parseObject3 = JSONObject.parseObject(jSONObject9.toString());
                                        JSONObject jSONObject10 = m865p.getJSONObject(valueOf2.toString());
                                        if (OkConvertUtils.isNotEmpty(jSONObject10)) {
                                            linkedList2.add(jSONObject10);
                                        }
                                        m865p.put(valueOf2.toString(), parseObject3);
                                    }
                                }
                                if (OkConvertUtils.isNotEmpty(list)) {
                                    for (int i2 = 0; i2 < list.size(); i2++) {
                                        JSONObject jSONObject11 = list.get(i2);
                                        JSONObject jSONObject12 = jSONObject11.getJSONObject(JmConst.JSON_CELLS);
                                        if (OkConvertUtils.isEmpty(jSONObject12)) {
                                            break;
                                        }
                                        JSONObject jSONObject13 = jSONObject12.getJSONObject(valueOf.toString());
                                        if (!OkConvertUtils.isEmpty(jSONObject13)) {
                                            JSONObject jSONObject14 = jSONObject12.getJSONObject(valueOf2.toString());
                                            if (OkConvertUtils.isNotEmpty(jSONObject14)) {
                                                LinkedList linkedList3 = new LinkedList();
                                                if (jSONObject11.containsKey(JmConst.JSON_CELL_TEMP_LINE_END)) {
                                                    linkedList3 = (LinkedList) jSONObject11.get(JmConst.JSON_CELL_TEMP_LINE_END);
                                                } else {
                                                    jSONObject11.put(JmConst.JSON_CELL_TEMP_LINE_END, linkedList3);
                                                }
                                                linkedList3.add(jSONObject14);
                                            }
                                            JSONObject parseObject4 = JSONObject.parseObject(jSONObject13.toString());
                                            RenderUtil.m854a(parseObject4, valueOf2);
                                            jSONObject12.put(valueOf2.toString(), parseObject4);
                                        }
                                    }
                                }
                                num2 = valueOf2;
                            }
                        }
                    } else if (OkConvertUtils.isNotEmpty(string) && valueOf.intValue() < getDynamicCellRange()[0].intValue()) {
                        hashMap.put(valueOf, jSONObject4);
                    }
                }
                if (i == getGroupRightIndex().size() - 1) {
                    int i3 = i;
                    if (OkConvertUtils.isNotEmpty(hashMap)) {
                        hashMap.forEach((num3, jSONObject15) -> {
                            m698a(str2, (JSONObject) jSONObject15, i3);
                            parseObject2.put(num3.toString(), jSONObject15);
                        });
                    }
                    if (OkConvertUtils.isNotEmpty(linkedList)) {
                        Integer valueOf3 = Integer.valueOf(num2.intValue() + 1);
                        for (JSONObject jSONObject16 : linkedList) {
                            m698a(str2, jSONObject16, i3);
                            parseObject2.put(valueOf3.toString(), jSONObject16);
                            valueOf3 = Integer.valueOf(valueOf3.intValue() + 1);
                        }
                    } else {
                        Integer[] dynamicCellRange = getDynamicCellRange();
                        if (OkConvertUtils.isNotEmpty(dynamicCellRange) && dynamicCellRange.length == 2) {
                            Integer num4 = dynamicCellRange[1];
                            if (OkConvertUtils.isNotEmpty(num4)) {
                                for (Integer valueOf4 = Integer.valueOf(num4.intValue() + 1); parseObject2.containsKey(valueOf4.toString()); valueOf4 = Integer.valueOf(valueOf4.intValue() + 1)) {
                                    JSONObject jSONObject17 = parseObject2.getJSONObject(valueOf4.toString());
                                    m698a(str2, jSONObject17, i3);
                                    parseObject2.put(valueOf4.toString(), jSONObject17);
                                }
                            }
                        }
                    }
                    if (OkConvertUtils.isNotEmpty(linkedList2)) {
                        Integer valueOf5 = Integer.valueOf(num2.intValue() + 1);
                        Iterator it = linkedList2.iterator();
                        while (it.hasNext()) {
                            m865p.put(valueOf5.toString(), (JSONObject) it.next());
                            valueOf5 = Integer.valueOf(valueOf5.intValue() + 1);
                        }
                    }
                    if (OkConvertUtils.isNotEmpty(list)) {
                        for (JSONObject jSONObject18 : list) {
                            if (jSONObject18.containsKey(JmConst.JSON_CELL_TEMP_LINE_END)) {
                                JSONObject jSONObject19 = jSONObject18.getJSONObject(JmConst.JSON_CELLS);
                                List<JSONObject> list2 = (List) jSONObject18.get(JmConst.JSON_CELL_TEMP_LINE_END);
                                Integer valueOf6 = Integer.valueOf(num2.intValue() + 1);
                                for (JSONObject jSONObject20 : list2) {
                                    String string3 = jSONObject20.getString("text");
                                    if (OkConvertUtils.isNotEmpty(string3) && Arrays.stream(ExpConstant.COMMON_FUNCTIONS).anyMatch(str3 -> {
                                        return string3.toUpperCase().contains(str3);
                                    })) {
                                        RenderUtil.m854a(jSONObject20, valueOf6);
                                    }
                                    jSONObject19.put(valueOf6.toString(), jSONObject20);
                                    valueOf6 = Integer.valueOf(valueOf6.intValue() + 1);
                                }
                                jSONObject18.remove(JmConst.JSON_CELL_TEMP_LINE_END);
                            }
                        }
                    }
                }
            }
        } else {
            setDynamicCellIndex(0);
            m714a(renderInfo, jSONObject3, parseObject2, m865p, list, getMapData());
        }
        RenderUtil.m867a(renderInfo, getDynamicCellRange(), getGroupRightIndex().size() - 1);
        parseObject.put(JmConst.JSON_CELLS, parseObject2);
        sb.append(parseObject.toString());
        sb.append(String.format("<#if %s_has_next>,</#if>", str2));
        sb.append("</#list>");
        sb.append("}");
        return sb.toString();
    }

    /* renamed from: a */
    private boolean m697a(int i, JSONObject jSONObject) {
        if (i > 1) {
            JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
            Integer[] dynamicCellRange = getDynamicCellRange();
            for (int intValue = dynamicCellRange[0].intValue(); intValue <= dynamicCellRange[1].intValue(); intValue++) {
                if (!OkConvertUtils.isEmpty(jSONObject2)) {
                    JSONObject jSONObject3 = jSONObject2.getJSONObject(String.valueOf(intValue));
                    if (OkConvertUtils.isEmpty(jSONObject3)) {
                        continue;
                    } else {
                        String string = jSONObject3.getString(JmConst.JSON_CELL_RIGHT_FOLLOW_EXTEN);
                        if (OkConvertUtils.isNotEmpty(string) && !string.equals(JmConst.JSON_CELL_SORT_DEFAULT)) {
                            return true;
                        }
                    }
                }
            }
            return false;
        }
        return true;
    }

    /* renamed from: a */
    private void m698a(String str, JSONObject jSONObject, int i) {
        String m1189g;
        String string = jSONObject.getString("text");
        if (OkConvertUtils.isNotEmpty(string) && Arrays.stream(ExpConstant.COMMON_FUNCTIONS).anyMatch(str2 -> {
            return string.toUpperCase().contains(str2);
        })) {
            for (int i2 = 1; i2 <= i; i2++) {
                m718a(jSONObject, getDynamicColumns().size() * i2);
            }
            m1189g = jSONObject.getString("text");
            List<String> m811f = RegexMatches.m811f(m1189g);
            if (OkConvertUtils.isNotEmpty(m811f)) {
                for (int i3 = 0; i3 < m811f.size(); i3 += 3) {
                    m1189g = m1189g.replace(m811f.get(i3), m811f.get(i3 + 1) + "${ " + m811f.get(i3 + 2) + " + " + str + "_index }");
                }
            }
            jSONObject.put(JmConst.JSON_CELL_CALCFUNC, true);
        } else {
            m1189g = JmReportUtil.replaceCellReferences(string, String.format("${%s_index+%s}", str, "%s"));
        }
        jSONObject.put("text", m1189g);
    }

    /* renamed from: a */
    private String m699a(String str, Object obj) {
        String format;
        String replaceFirst;
        List<String> m812a = RegexMatches.m812a(str, RegexMatches.f598a);
        if (RenderUtil.m863b(str, ExpConstant.SCRIPT_FUNCTIONS).booleanValue()) {
            if (OkConvertUtils.isNotEmpty(m812a) && m812a.size() > 1) {
                String m802a = RegexMatches.m802a(str, 1);
                int i = 0;
                for (String str2 : m812a) {
                    if (i == 0) {
                        format = String.format(str2 + "%s?number", obj);
                    } else {
                        format = String.format(m802a + JmConst.DIAN + str2 + "%s?number", obj);
                    }
                    if (str.indexOf(JmConst.DIAN + str2) > -1) {
                        replaceFirst = str.replaceFirst(JmConst.DIAN + str2, JmConst.DIAN + format);
                    } else {
                        replaceFirst = str.replaceFirst("\\+" + str2, "\\+" + format);
                    }
                    str = replaceFirst;
                    i++;
                }
            } else {
                String m802a2 = RegexMatches.m802a(str, 2);
                str = str.replace(m802a2, m802a2 + obj);
            }
        }
        return m700a(str, obj.toString());
    }

    /* renamed from: a */
    private String m700a(String str, String str2) {
        if (RenderUtil.m860a(str, ExpConstant.SCRIPT_FUNCTIONS).booleanValue()) {
            RegexMatches.m802a(str, 1);
            List<String> m808d = RegexMatches.m808d(RegexMatches.m802a(str, 2));
            if (OkConvertUtils.isNotEmpty(m808d)) {
                m808d.get(1);
                String str3 = m808d.get(2);
                if (OkConvertUtils.isNotEmpty(str3)) {
                    String[] split = str3.split(JmConst.COMMA)[2].split(JmConst.COMMA);
                    String str4 = JmConst.STRING_EMPTY;
                    int i = 0;
                    if (OkConvertUtils.isNotEmpty(getDynamicColumns())) {
                        for (DynamicColumn dynamicColumn : getDynamicColumns()) {
                            if (OkConvertUtils.isNotEmpty(dynamicColumn.getName()) && !RenderUtil.m860a(dynamicColumn.getName(), ExpConstant.SCRIPT_FUNCTIONS).booleanValue()) {
                                str = str.replace(dynamicColumn.getName(), dynamicColumn.getName() + str2);
                            }
                        }
                    } else {
                        for (String str5 : split) {
                            str4 = str4 + str5.replace("'", JmConst.STRING_EMPTY) + str2;
                            i++;
                            if (i < split.length) {
                                str4 = str4 + JmConst.COMMA;
                            }
                        }
                    }
                    f543a.debug("单元格公式：" + str);
                }
            }
        }
        return str;
    }

    /* renamed from: a */
    private void m701a(JSONObject jSONObject, Integer num, JSONObject jSONObject2) {
        for (Map.Entry entry : jSONObject.entrySet()) {
            Integer valueOf = Integer.valueOf(Integer.parseInt(entry.getKey().toString()));
            if (valueOf.intValue() > num.intValue()) {
                jSONObject.put(Integer.valueOf(valueOf.intValue() + 1).toString(), entry.getValue());
            }
        }
        jSONObject.put(num.toString(), jSONObject2);
    }

    /* renamed from: b */
    private void m702b(JSONObject jSONObject, Integer num, JSONObject jSONObject2) {
        for (Map.Entry entry : jSONObject.entrySet()) {
            Integer valueOf = Integer.valueOf(Integer.parseInt(entry.getKey().toString()));
            if (valueOf.intValue() > num.intValue()) {
                jSONObject.put(Integer.valueOf(valueOf.intValue() + 1).toString(), entry.getValue());
            }
        }
        jSONObject.put(num.toString(), jSONObject2);
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* renamed from: d */
    private void m703d(RenderInfo renderInfo, JSONObject jSONObject) {
        int parseInt;
        JSONObject jSONObject2;
        JSONArray jSONArray;
        int intValue;
        Integer integer;
        JSONArray jSONArray2;
        if (OkConvertUtils.isNotEmpty(renderInfo.getEachRowObj())) {
            Integer num = 0;
            String str = JmConst.STRING_EMPTY;
            Map<String, JSONObject> eachRowObj = renderInfo.getEachRowObj();
            List<GroupColumn> groupRightColumn = renderInfo.getGroupRightColumn();
            HashMap hashMap = new HashMap();
            int i = 0;
            for (Map.Entry<String, JSONObject> entry : eachRowObj.entrySet()) {
                LinkedList<JSONObject> linkedList = new LinkedList();
                String key = entry.getKey();
                Integer num2 = 0;
                int i2 = 0;
                JSONObject jSONObject3 = null;
                JSONObject value = entry.getValue();
                JSONObject jSONObject4 = value.getJSONObject(JmConst.JSON_CELLS);
                JSONObject jSONObject5 = new JSONObject();
                for (Map.Entry entry2 : jSONObject4.entrySet()) {
                    JSONObject jSONObject6 = (JSONObject) entry2.getValue();
                    String string = jSONObject6.getString("text");
                    Object key2 = entry2.getKey();
                    if (OkConvertUtils.isNotEmpty(string)) {
                        jSONObject5.put(key2.toString(), jSONObject6);
                    }
                }
                if (OkConvertUtils.isNotEmpty(jSONObject5)) {
                    jSONObject5 = JmReportUtil.sortJsonObject(jSONObject5);
                }
                List linkedList2 = new LinkedList();
                new LinkedList();
                getDynamicColumns().size();
                String m864o = RenderUtil.m864o(jSONObject5);
                String str2 = JmConst.STRING_EMPTY;
                if (OkConvertUtils.isNotEmpty(m864o)) {
                    linkedList2 = groupRightColumn.get(num.intValue()).getValues();
                    getGroupFieldList().get(num.toString());
                    str2 = groupRightColumn.get(num.intValue()).getSuffixText();
                    str = groupRightColumn.get(num.intValue()).getRowKey();
                }
                Integer num3 = 0;
                Integer num4 = 0;
                for (int i3 = 0; i3 < linkedList2.size(); i3++) {
                    Integer num5 = 1;
                    eachRowObj.size();
                    for (int intValue2 = num.intValue(); intValue2 < eachRowObj.size(); intValue2++) {
                        List<Integer> childSize = groupRightColumn.get(intValue2).getChildSize();
                        if (OkConvertUtils.isNotEmpty(childSize)) {
                            num5 = Integer.valueOf(num5.intValue() * childSize.get(i3).intValue());
                        } else if (getDynamicColumns().size() > 1) {
                            num5 = Integer.valueOf(num5.intValue() * getDynamicColumns().size());
                        }
                    }
                    for (Map.Entry entry3 : jSONObject5.entrySet()) {
                        String obj = entry3.getKey().toString();
                        JSONObject jSONObject7 = (JSONObject) entry3.getValue();
                        Object obj2 = jSONObject7.get(JmConst.JSON_MERGE);
                        String string2 = jSONObject7.getString(JmConst.JSON_DIRECTION);
                        String string3 = jSONObject7.getString("text");
                        if (!OkConvertUtils.isEmpty(string3)) {
                            if (OkConvertUtils.isEmpty(obj2) && OkConvertUtils.isNotEmpty(string2)) {
                                JSONArray jSONArray3 = new JSONArray();
                                jSONArray3.set(0, 0);
                                jSONArray3.set(1, 0);
                                jSONObject7.put(JmConst.JSON_MERGE, jSONArray3);
                                obj2 = jSONObject7.get(JmConst.JSON_MERGE);
                            }
                            if (OkConvertUtils.isNotEmpty(obj2)) {
                                JSONArray jSONArray4 = (JSONArray) obj2;
                                if (getGroupFieldList().isEmpty()) {
                                }
                                if (ReportUtil.m908a(string3, renderInfo.getGroupRightColumn()).booleanValue()) {
                                    jSONObject7.put("text", ((String) linkedList2.get(i3)) + str2);
                                    jSONArray4.set(1, Integer.valueOf(num5.intValue() - 1));
                                    if (i2 == 0) {
                                        jSONObject3 = jSONObject7;
                                        num2 = (Integer) jSONArray4.get(1);
                                        num3 = Integer.valueOf(Integer.parseInt(obj));
                                    }
                                }
                            }
                        }
                    }
                    if (i2 == 0) {
                        m704a(jSONObject5, Integer.valueOf(num3.intValue() + 1), linkedList);
                    }
                    if (i2 > 0) {
                        JSONObject jSONObject8 = new JSONObject();
                        if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                            jSONObject8.putAll(jSONObject3);
                            JSONArray jSONArray5 = new JSONArray();
                            if (jSONObject8.getJSONArray(JmConst.JSON_MERGE) != null && (jSONArray2 = jSONObject8.getJSONArray(JmConst.JSON_MERGE)) != null && jSONArray2.size() == 2) {
                                jSONArray5.set(0, jSONArray2.get(0));
                            }
                            if (num5.intValue() >= 1) {
                                jSONArray5.set(1, Integer.valueOf(num5.intValue() - 1));
                                jSONObject8.put(JmConst.JSON_MERGE, jSONArray5);
                                num3 = Integer.valueOf(num3.intValue() + num4.intValue());
                                num2 = (Integer) jSONArray5.get(1);
                            } else {
                                num3 = Integer.valueOf(num3.intValue() + 1);
                            }
                            jSONObject8.put("text", ((String) linkedList2.get(i3)) + str2);
                            try {
                                if (num5.intValue() == 1) {
                                    boolean z = true;
                                    JSONArray jSONArray6 = jSONObject8.getJSONArray(JmConst.JSON_MERGE);
                                    if (jSONArray6 != null && jSONArray6.size() == 2 && (integer = jSONArray6.getInteger(0)) != null && integer.intValue() > 0) {
                                        z = false;
                                    }
                                    if (z) {
                                        jSONObject8.remove(JmConst.JSON_MERGE);
                                    }
                                }
                                m701a(jSONObject5, num3, jSONObject8);
                            } catch (Exception e) {
                                e.printStackTrace();
                            }
                        }
                    }
                    i2++;
                    if (i2 == linkedList2.size()) {
                        Integer valueOf = Integer.valueOf(num3.intValue() + num2.intValue() + 1);
                        if (OkConvertUtils.isNotEmpty(linkedList)) {
                            int parseInt2 = Integer.parseInt(str);
                            for (JSONObject jSONObject9 : linkedList) {
                                Map map = (Map) hashMap.get(Integer.valueOf(parseInt2));
                                if (OkConvertUtils.isNotEmpty(map)) {
                                    Iterator it = map.keySet().iterator();
                                    while (it.hasNext()) {
                                        Integer num6 = (Integer) it.next();
                                        if (num6.intValue() <= valueOf.intValue()) {
                                            valueOf = Integer.valueOf(valueOf.intValue() + ((Integer) map.get(num6)).intValue());
                                            it.remove();
                                        }
                                    }
                                }
                                jSONObject5.put(valueOf.toString(), jSONObject9);
                                JSONArray jSONArray7 = jSONObject9.getJSONArray(JmConst.JSON_MERGE);
                                if (OkConvertUtils.isNotEmpty(jSONArray7) && (intValue = jSONArray7.getIntValue(0)) > 0) {
                                    int intValue3 = jSONArray7.getIntValue(1);
                                    for (int i4 = 1; i4 <= intValue; i4++) {
                                        int i5 = parseInt2 + i4;
                                        Map map2 = (Map) hashMap.get(Integer.valueOf(i5));
                                        if (null == map2) {
                                            map2 = new HashMap();
                                        }
                                        map2.put(valueOf, Integer.valueOf(intValue3 + 1));
                                        hashMap.put(Integer.valueOf(i5), map2);
                                    }
                                    valueOf = Integer.valueOf(valueOf.intValue() + intValue3);
                                }
                                valueOf = Integer.valueOf(valueOf.intValue() + 1);
                            }
                        }
                        i = valueOf.intValue() > i ? valueOf.intValue() : i;
                    }
                    num4 = num5;
                }
                if (linkedList2.size() == 0) {
                    Iterator it2 = jSONObject5.entrySet().iterator();
                    while (it2.hasNext()) {
                        JSONObject jSONObject10 = (JSONObject) ((Map.Entry) it2.next()).getValue();
                        jSONObject10.get(JmConst.JSON_MERGE);
                        jSONObject10.getString(JmConst.JSON_DIRECTION);
                        if (jSONObject10.getString("text").equals(key.toString())) {
                            jSONObject10.put("text", JmConst.STRING_EMPTY);
                        }
                    }
                }
                value.put(JmConst.JSON_CELLS, jSONObject5);
                m705a(renderInfo, jSONObject5, (Object) str);
                num = Integer.valueOf(num.intValue() + 1);
            }
            if (OkConvertUtils.isNotEmpty(groupRightColumn) && (parseInt = Integer.parseInt(groupRightColumn.get(0).getRowKey())) > 0) {
                JSONObject jSONObject11 = jSONObject.getJSONObject((parseInt - 1) + JmConst.STRING_EMPTY);
                if (jSONObject11 != null && null != (jSONObject2 = jSONObject11.getJSONObject(JmConst.JSON_CELLS))) {
                    ArrayList arrayList = new ArrayList(jSONObject2.keySet());
                    for (int size = arrayList.size() - 1; size >= 0; size--) {
                        String str3 = (String) arrayList.get(size);
                        if (Integer.parseInt(str3) < i) {
                            JSONObject jSONObject12 = jSONObject2.getJSONObject(str3);
                            if (!OkConvertUtils.isEmpty(jSONObject12.getString("text"))) {
                                int parseInt3 = (i - Integer.parseInt(str3)) - 1;
                                if (jSONObject12.getJSONArray(JmConst.JSON_MERGE) != null) {
                                    jSONArray = jSONObject12.getJSONArray(JmConst.JSON_MERGE);
                                } else {
                                    jSONArray = new JSONArray();
                                    jSONArray.set(0, 0);
                                }
                                jSONArray.set(1, Integer.valueOf(parseInt3));
                                jSONObject12.put(JmConst.JSON_MERGE, jSONArray);
                                return;
                            }
                        }
                    }
                }
            }
        }
    }

    /* renamed from: a */
    private static void m704a(JSONObject jSONObject, Integer num, List<JSONObject> list) {
        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        jSONObject2.putAll(jSONObject);
        jSONObject2.keySet().forEach(str -> {
            if (OkConvertUtils.isNotEmpty(str) && Integer.parseInt(str) >= num.intValue()) {
                JSONObject jSONObject3 = jSONObject.getJSONObject(str);
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    list.add(jSONObject3);
                }
                jSONObject.remove(str);
            }
        });
    }

    /* renamed from: a */
    private void m705a(RenderInfo renderInfo, JSONObject jSONObject, Object obj) {
        HashMap hashMap = new HashMap(5);
        if (OkConvertUtils.isNotEmpty(jSONObject)) {
            for (Map.Entry entry : jSONObject.entrySet()) {
                Object key = entry.getKey();
                JSONObject jSONObject2 = (JSONObject) entry.getValue();
                Object obj2 = jSONObject2.get(JmConst.JSON_MERGE);
                JSONObject jSONObject3 = new JSONObject();
                if (OkConvertUtils.isNotEmpty(obj2)) {
                    jSONObject3.put(JmConst.JSON_MERGE, obj2);
                    jSONObject3.put(JmConst.JSON_CELL_INDEX, key);
                    jSONObject3.put(JmConst.JSON_ROW_INDEX, obj);
                    hashMap.put(key.toString(), jSONObject3);
                    JSONArray jSONArray = (JSONArray) obj2;
                    int intValue = jSONArray.getInteger(0).intValue();
                    int intValue2 = jSONArray.getInteger(1).intValue();
                    if (intValue == 0 && intValue2 == 0) {
                        jSONObject2.remove(JmConst.JSON_MERGE);
                    }
                }
            }
            renderInfo.addMerges(RenderUtil.m853b(hashMap));
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.C0085e, org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: b */
    public JSONObject mo706b(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num) {
        setKey2(new LinkedList());
        setKey3(new LinkedList());
        setMerge2(new LinkedList());
        setMerge3(new LinkedList());
        setGroupFieldList(new LinkedHashMap(5));
        return m707a(m770c(renderInfo, jSONObject2));
    }

    /* renamed from: a */
    private static JSONObject m707a(JSONObject jSONObject) {
        jSONObject.values().stream().map(obj -> {
            return (JSONObject) obj;
        }).forEach(jSONObject2 -> {
            jSONObject2.forEach((str, obj2) -> {
                if (obj2 instanceof JSONObject) {
                    JSONObject[] jSONObjectArr = {null};
                    ((JSONObject) obj2).forEach((_str, _obj2) -> {
                        JSONObject _jSONObject2 = (JSONObject) _obj2;
                        if (OkConvertUtils.isNotEmpty(_jSONObject2)) {
                            String string = _jSONObject2.getString("text");
                            if (OkConvertUtils.isNotEmpty(string) && OkConvertUtils.isNotEmpty(string.trim())) {
                                if (string.contains(JmConst.JSON_CELL_TOTAL_SEPARATE)) {
                                    _jSONObject2.put("text", string.substring(string.indexOf(JmConst.JSON_CELL_TOTAL_SEPARATE) + JmConst.JSON_CELL_TOTAL_SEPARATE.length()));
                                    jSONObjectArr[0] = _jSONObject2;
                                    return;
                                } else {
                                    if (null != jSONObjectArr[0]) {
                                        jSONObjectArr[0] = null;
                                        return;
                                    }
                                    return;
                                }
                            }
                            String string2 = jSONObject2.getString(JmConst.JSON_AGGREGATE);
                            if ((OkConvertUtils.isNotEmpty(string2) && "group".equals(string2.toString())) && null != jSONObjectArr[0]) {
                                JSONArray jSONArray = jSONObjectArr[0].getJSONArray(JmConst.JSON_MERGE);
                                if (OkConvertUtils.isEmpty(jSONArray)) {
                                    jSONObjectArr[0].put(JmConst.JSON_MERGE, new Integer[]{0, 1});
                                    return;
                                }
                                Integer[] numArr = (Integer[]) jSONArray.toArray(new Integer[0]);
                                Integer num = numArr[1];
                                numArr[1] = Integer.valueOf(numArr[1].intValue() + 1);
                                jSONObjectArr[0].put(JmConst.JSON_MERGE, numArr);
                            }
                        }
                    });
                }
            });
        });
        return jSONObject;
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.C0085e, org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public JSONObject mo708a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num, Integer num2) {
        int parseInt;
        Map<String, Object> dataList = renderInfo.getReport().getDataList();
        String jSONObject3 = jSONObject2.toString();
        HashMap hashMap = new HashMap(5);
        JSONObject jSONObject4 = (JSONObject) jSONObject.get(Integer.valueOf(num.intValue() - 1));
        ArrayList arrayList = new ArrayList();
        for (Map.Entry entry : jSONObject.entrySet()) {
            String str = (String) entry.getKey();
            Object value = entry.getValue();
            if (null != str && (parseInt = Integer.parseInt(str)) > num.intValue()) {
                if (!m697a(parseInt - num.intValue(), (JSONObject) value)) {
                    break;
                }
                arrayList.add((JSONObject) value);
            }
        }
        String a = m789a(jSONObject3);
        if (OkConvertUtils.isNotEmpty(a)) {
            ReportDbInfo reportDbInfo = (ReportDbInfo) dataList.get(a);
            if (OkConvertUtils.isNotEmpty(reportDbInfo)) {
                hashMap.put("list", (List) mo692a(renderInfo, reportDbInfo));
                String m696a = m696a(renderInfo, jSONObject2.toString(), num2, a, jSONObject2, jSONObject4, arrayList);
                f543a.debug("模版：" + m696a);
                JSONObject parseObject = JSONObject.parseObject(StringEscapeUtils.unescapeJson(FreeMarkerUtils.m800a(m696a, hashMap)));
                m703d(renderInfo, jSONObject);
                mo706b(renderInfo, jSONObject2, parseObject, num2);
                return parseObject;
            }
            return jSONObject2;
        }
        return null;
    }

    /* renamed from: a */
    private List<JSONObject> m709a(RenderInfo renderInfo, Map<String, JSONArray> map) {
        List<GroupColumn> groupUpColumn = renderInfo.getGroupUpColumn();
        Collections.reverse(groupUpColumn);
        HashMap hashMap = new HashMap(5);
        LinkedHashSet linkedHashSet = new LinkedHashSet();
        List<GroupColumn> groupRightColumn = renderInfo.getGroupRightColumn();
        new LinkedList();
        map.forEach((str, jSONArray) -> {
            String[] split = str.split(CommonConstant.UNDERSCORE);
            JSONObject jSONObject = (JSONObject) hashMap.get(str);
            if (OkConvertUtils.isEmpty(jSONObject)) {
                jSONObject = new JSONObject();
            }
            for (int i = 0; i < groupUpColumn.size(); i++) {
//                String str = JmConst.STRING_EMPTY;
//                if (split.length >= i + 1) {
//                    str = split[i];
//                }
//                jSONObject.put(((C0089d) groupUpColumn.get(i)).getNoSuffixColumn(), str);
                String _str = JmConst.STRING_EMPTY;
                if (split.length >= i + 1) {
                    _str = split[i];
                }
                jSONObject.put(((GroupColumn) groupUpColumn.get(i)).getNoSuffixColumn(), _str);
            }
            int i2 = 0;
            Iterator it = jSONArray.iterator();
            while (it.hasNext()) {
                JSONObject jSONObject2 = (JSONObject) it.next();
                String str2 = JmConst.STRING_EMPTY;
                int i3 = 0;
                jSONObject.putAll(jSONObject2);
                Iterator it2 = groupRightColumn.iterator();
                while (it2.hasNext()) {
                    str2 = str2 + m710b(jSONObject2.getString(((GroupColumn) it2.next()).getNoSuffixColumn()));
                    i3++;
                    if (i3 < groupRightColumn.size()) {
                        str2 = str2 + CommonConstant.UNDERSCORE;
                    }
                }
                for (Map.Entry entry : jSONObject2.entrySet()) {
                    String obj = entry.getKey().toString();
                    if (getDynamicColumns().stream().filter(dynamicColumn -> {
                        return dynamicColumn.getName().equals(obj);
                    }).findFirst().isPresent()) {
                        jSONObject.put(entry.getKey().toString() + CommonConstant.UNDERSCORE + str2, entry.getValue());
                    }
                    if (obj.contains(DrillingUtil.JIMU_ROW_ID)) {
                        jSONObject.put(entry.getKey().toString() + CommonConstant.UNDERSCORE + str2, entry.getValue());
                    }
                }
                for (DynamicColumn dynamicColumn2 : getDynamicColumns()) {
                    if (OkConvertUtils.isNotEmpty(getGroupRightIndex())) {
                        String style = dynamicColumn2.getStyle();
                        for (String str3 : getGroupRightIndex()) {
                            if (OkConvertUtils.isEmpty(jSONObject.get(dynamicColumn2.getName() + CommonConstant.UNDERSCORE + str3))) {
                                jSONObject.put(dynamicColumn2.getName() + CommonConstant.UNDERSCORE + str3, JmConst.STRING_EMPTY);
                                if (JmConst.CELL_FORMAT_NORMAL.equals(style)) {
                                    jSONObject.put(dynamicColumn2.getName() + CommonConstant.UNDERSCORE + str3, JmConst.STRING_EMPTY);
                                }
                            }
                        }
                    }
                }
                i2++;
            }
            if (i2 >= getCount()) {
                setCount(i2);
            }
            hashMap.put(str, jSONObject);
            linkedHashSet.add(jSONObject);
        });
        return new LinkedList(linkedHashSet);
    }

    /* renamed from: b */
    private String m710b(String str) {
        try {
            str = URLEncoder.encode(str, "UTF-8");
        } catch (UnsupportedEncodingException e) {
            e.printStackTrace();
        }
        for (String str2 : new String[]{JmConst.PDF_RIDE, "+", CommonConstant.UNDERSCORE, JmConst.DIAN, "%", "-"}) {
            if (str.indexOf(str2) > -1) {
                str = str.replace(str2, JmConst.STRING_EMPTY);
            }
        }
        return str;
    }

    /* renamed from: a */
    private void m711a(RenderInfo renderInfo, JSONObject jSONObject, Map<String, Object> map, String str) {
        int i = 0;
        for (Map.Entry<String, Object> entry : map.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof ArrayList) {
            }
            if (value instanceof HashMap) {
                m712a(renderInfo, i, jSONObject, (Map<String, Object>) value, key);
            }
            i++;
        }
    }

    /* renamed from: a */
    private void m712a(RenderInfo renderInfo, int i, JSONObject jSONObject, Map<String, Object> map, String str) {
        int i2 = 0;
        for (Map.Entry<String, Object> entry : map.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println(value);
            if (value instanceof ArrayList) {
                for (Map.Entry entry2 : ((JSONObject) ((List) value).get(0)).entrySet()) {
                    String obj = entry2.getKey().toString();
                    if (!ReportUtil.m908a(obj, renderInfo.getGroupRightColumn()).booleanValue()) {
                        jSONObject.put(obj + CommonConstant.UNDERSCORE + i + CommonConstant.UNDERSCORE + i2, entry2.getValue());
                    }
                }
                i2++;
            }
            if (value instanceof HashMap) {
                m713a(renderInfo, i, i2, jSONObject, (Map<String, Object>) value, key);
                i2++;
            }
        }
    }

    /* renamed from: a */
    private void m713a(RenderInfo renderInfo, int i, int i2, JSONObject jSONObject, Map<String, Object> map, String str) {
        int i3 = 0;
        for (Map.Entry<String, Object> entry : map.entrySet()) {
            entry.getKey();
            Object value = entry.getValue();
            System.out.println(value);
            if (value instanceof ArrayList) {
                for (Map.Entry entry2 : ((JSONObject) ((List) value).get(0)).entrySet()) {
                    String obj = entry2.getKey().toString();
                    if (!ReportUtil.m908a(obj, renderInfo.getGroupRightColumn()).booleanValue()) {
                        jSONObject.put(obj + CommonConstant.UNDERSCORE + i + CommonConstant.UNDERSCORE + i2 + CommonConstant.UNDERSCORE + i3, entry2.getValue());
                    }
                }
                i3++;
            }
        }
    }

    /* renamed from: a */
    private void m714a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, JSONObject jSONObject3, List<JSONObject> list, Map<String, Object> map) {
        int i = 0;
        LinkedList linkedList = new LinkedList();
        LinkedList linkedList2 = new LinkedList();
        GroupColumn groupColumn = renderInfo.getGroupRightColumn().get(0);
        for (Map.Entry<String, Object> entry : map.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            linkedList.add(key);
            if (value instanceof HashMap) {
                linkedList2.add(Integer.valueOf(((HashMap) value).size()));
                getGroupFieldList().put("0", linkedList2);
                groupColumn.setChildSize(linkedList2);
                m715a(renderInfo, i, jSONObject, jSONObject2, jSONObject3, list, (Map<String, Object>) value);
            }
            i++;
        }
        groupColumn.setValues(linkedList);
        groupColumn.setChildSize(linkedList2);
    }

    /* renamed from: a */
    private void m715a(RenderInfo renderInfo, int i, JSONObject jSONObject, JSONObject jSONObject2, JSONObject jSONObject3, List<JSONObject> list, Map<String, Object> map) {
        int i2 = 0;
        List<GroupColumn> groupRightColumn = renderInfo.getGroupRightColumn();
        for (Map.Entry<String, Object> entry : map.entrySet()) {
            if (groupRightColumn.size() > 1) {
                String key = entry.getKey();
                getKey2().add(key.toString());
                renderInfo.getGroupRightColumn().get(1).m783a(key);
            }
            Object value = entry.getValue();
            if (value instanceof ArrayList) {
                if (groupRightColumn.size() > 1) {
                    getMerge2().add(Integer.valueOf(getDynamicColumns().size()));
                    getGroupFieldList().put("1", getMerge2());
                    renderInfo.getGroupRightColumn().get(1).m782a(Integer.valueOf(getDynamicColumns().size()));
                }
                m717a(renderInfo, jSONObject, jSONObject2, jSONObject3, list, i + CommonConstant.UNDERSCORE + i2);
            }
            if (value instanceof HashMap) {
                getMerge2().add(Integer.valueOf(((HashMap) value).size()));
                getGroupFieldList().put("1", getMerge2());
                renderInfo.getGroupRightColumn().get(1).m782a(Integer.valueOf(((HashMap) value).size()));
                m716a(renderInfo, i, i2, jSONObject, jSONObject2, jSONObject3, list, (Map) value);
            }
            i2++;
        }
    }

    /* renamed from: a */
    private void m716a(RenderInfo renderInfo, int i, int i2, JSONObject jSONObject, JSONObject jSONObject2, JSONObject jSONObject3, List<JSONObject> list, Map<String, Object> map) {
        int i3 = 0;
        List<GroupColumn> groupRightColumn = renderInfo.getGroupRightColumn();
        for (Map.Entry<String, Object> entry : map.entrySet()) {
            if (groupRightColumn.size() > 2) {
                getKey3().add(entry.getKey().toString());
                renderInfo.getGroupRightColumn().get(2).setValues(getKey3());
            }
            Object value = entry.getValue();
            getMerge3().add(Integer.valueOf(1 * getDynamicColumns().size()));
            getGroupFieldList().put("2", getMerge3());
            renderInfo.getGroupRightColumn().get(2).setChildSize(getMerge3());
            System.out.println(value);
            if (value instanceof ArrayList) {
                m717a(renderInfo, jSONObject, jSONObject2, jSONObject3, list, i + CommonConstant.UNDERSCORE + i2 + CommonConstant.UNDERSCORE + i3);
            }
            i3++;
        }
    }

    /* renamed from: a */
    private void m717a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, JSONObject jSONObject3, List<JSONObject> list, String str) {
        for (Map.Entry entry : jSONObject.entrySet()) {
            Integer valueOf = Integer.valueOf(Integer.parseInt(entry.getKey().toString()));
            if (valueOf.intValue() > getDynamicCellIndex() && valueOf.intValue() <= getDynamicCellRange()[1].intValue()) {
                setDynamicCellIndex(valueOf.intValue());
            }
            JSONObject jSONObject4 = (JSONObject) entry.getValue();
            String string = jSONObject4.getString("text");
            String m802a = RegexMatches.m802a(string, 2);
            JSONObject cols = renderInfo.getCols();
            if (OkConvertUtils.isNotEmpty(m802a)) {
                if (getDynamicColumns().stream().filter(dynamicColumn -> {
                    return dynamicColumn.getName().equals(m802a);
                }).findFirst().isPresent()) {
                    Integer valueOf2 = Integer.valueOf(getDynamicCellIndex());
                    JSONObject jSONObject5 = new JSONObject();
                    jSONObject5.putAll(jSONObject4);
                    jSONObject5.put("text", m699a(jSONObject5.getString("text"), (Object) (CommonConstant.UNDERSCORE + str)));
                    jSONObject5.put(DrillingUtil.JIMU_ROW_ID, m699a(jSONObject5.getString(DrillingUtil.JIMU_ROW_ID), (Object) (CommonConstant.UNDERSCORE + str)));
                    JSONObject jSONObject6 = cols.getJSONObject(valueOf + JmConst.STRING_EMPTY);
                    if (OkConvertUtils.isNotEmpty(jSONObject6)) {
                        renderInfo.addCols(valueOf2 + JmConst.STRING_EMPTY, JSONObject.parseObject(JSONObject.toJSONString(jSONObject6)));
                    }
                    jSONObject2.put(valueOf2.toString(), jSONObject5);
                    if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                        JSONObject jSONObject7 = jSONObject3.getJSONObject(valueOf.toString());
                        if (OkConvertUtils.isNotEmpty(jSONObject7)) {
                            JSONObject parseObject = JSONObject.parseObject(jSONObject7.toString());
                            jSONObject3.getJSONObject(valueOf2.toString());
                            jSONObject3.put(valueOf2.toString(), parseObject);
                        }
                    }
                    if (OkConvertUtils.isNotEmpty(list)) {
                        for (int i = 0; i < list.size(); i++) {
                            JSONObject jSONObject8 = list.get(i).getJSONObject(JmConst.JSON_CELLS);
                            if (OkConvertUtils.isEmpty(jSONObject8)) {
                                break;
                            }
                            JSONObject jSONObject9 = jSONObject8.getJSONObject(valueOf.toString());
                            if (!OkConvertUtils.isEmpty(jSONObject9)) {
                                JSONObject parseObject2 = JSONObject.parseObject(jSONObject9.toString());
                                RenderUtil.m854a(parseObject2, valueOf2);
                                if (valueOf2.intValue() == valueOf.intValue()) {
                                    jSONObject8.put(valueOf2.toString(), parseObject2);
                                } else {
                                    int size = jSONObject8.size() + 1;
                                    if (valueOf2.intValue() > size) {
                                        jSONObject8.put(valueOf2 + JmConst.STRING_EMPTY, parseObject2);
                                    } else {
                                        for (int intValue = valueOf2.intValue(); intValue <= size; intValue++) {
                                            JSONObject jSONObject10 = jSONObject8.getJSONObject(intValue + JmConst.STRING_EMPTY);
                                            jSONObject8.put(intValue + JmConst.STRING_EMPTY, parseObject2);
                                            parseObject2 = jSONObject10;
                                        }
                                    }
                                }
                            }
                        }
                    }
                    setDynamicCellIndex(getDynamicCellIndex() + 1);
                }
            } else if (OkConvertUtils.isNotEmpty(string)) {
                int dynamicCellIndex = getDynamicCellIndex();
                if (valueOf.intValue() < getDynamicCellRange()[0].intValue()) {
                    if (dynamicCellIndex - getDynamicCellRange()[0].intValue() < 0) {
                        dynamicCellIndex = getDynamicCellRange()[0].intValue() + 1;
                    } else {
                        dynamicCellIndex++;
                    }
                }
                m718a(jSONObject4, getDynamicColumns().size() * (((dynamicCellIndex - getDynamicCellRange()[0].intValue()) / getDynamicColumns().size()) - 1));
                int intValue2 = valueOf.intValue();
                if (valueOf.intValue() > getDynamicCellRange()[1].intValue()) {
                    intValue2 = ((valueOf.intValue() - getDynamicCellRange()[1].intValue()) + getDynamicCellIndex()) - 1;
                }
                jSONObject2.put(intValue2 + JmConst.STRING_EMPTY, jSONObject4);
            }
        }
    }

    /* renamed from: a */
    private void m718a(JSONObject jSONObject, int i) {
        String str;
        String string = jSONObject.getString("text");
        String str2 = string;
        if (jSONObject.containsKey("oriTxtBefArgUp")) {
            str2 = jSONObject.getString("oriTxtBefArgUp");
        } else {
            jSONObject.put("oriTxtBefArgUp", string);
        }
        String finalString = string;
        if (OkConvertUtils.isNotEmpty(string) && Arrays.stream(ExpConstant.COMMON_FUNCTIONS).anyMatch(str3 -> {
//            return string.toUpperCase().contains(str3);
            return finalString.toUpperCase().contains(str3);
        }) && i > 0) {
            Matcher matcher = Pattern.compile("=[A-Za-z]+\\(([^)]+)\\)").matcher(str2);
            while (matcher.find()) {
                String[] split = matcher.group(1).split(JmConst.COMMA);
                for (int i2 = 0; i2 < split.length; i2++) {
                    String str4 = split[i2];
                    Set<String> m807c = RegexMatches.m807c(str4);
                    if (null != m807c) {
                        String str5 = str4;
                        for (String str6 : m807c) {
                            String m794a = ExcelColumn.m794a(Integer.valueOf(ExcelColumn.m793a(str6, str6.length()) + i));
                            if (OkConvertUtils.isNotEmpty(RegexMatches.m811f(str4)) && OkConvertUtils.isNotEmpty(m794a)) {
                                str5 = str5.replace(str6, m794a);
                            }
                        }
                        if (i2 == 0) {
                            str = "(" + str4;
                        } else {
                            str = JmConst.COMMA + str4;
                        }
                        string = string.replace(str, str + JmConst.COMMA + str5);
                        jSONObject.put("text", string);
                    }
                }
            }
        }
    }

    /* renamed from: a */
    private List<Map<String, Object>> m719a(List<Map<String, Object>> list, List<GroupColumn> list2, List<GroupColumn> list3) {
        if (list2 == null || list2.size() == 0) {
            return list;
        }
        if (list == null || list.size() == 0) {
            return list;
        }
        if (list3 == null || list3.size() == 0) {
            return list;
        }
        String noSuffixColumn = list2.get(0).getNoSuffixColumn();
        Set<String> m722b = m722b(list, noSuffixColumn);
        String str = null;
        Set<String> set = null;
        if (list2.size() > 1) {
            str = list2.get(1).getNoSuffixColumn();
            set = m722b(list, str);
        }
        ArrayList<Map<String, Object>> arrayList = new ArrayList();
        for (String str2 : m722b) {
            HashMap hashMap = new HashMap();
            if (set == null || set.size() == 0) {
                hashMap.put(noSuffixColumn, str2);
            } else {
                for (String str3 : set) {
                    boolean z = false;
                    Iterator<Map<String, Object>> it = list.iterator();
                    while (true) {
                        if (!it.hasNext()) {
                            break;
                        }
                        Map<String, Object> next = it.next();
                        Object obj = next.get(noSuffixColumn);
                        Object obj2 = next.get(str);
                        if (obj != null && str2.equals(obj.toString()) && obj2 != null && str3.equals(obj2.toString())) {
                            z = true;
                            break;
                        }
                    }
                    if (z) {
                        hashMap.put(noSuffixColumn, str2);
                        hashMap.put(str, str3);
                    }
                }
            }
            arrayList.add(hashMap);
        }
        Map<String, Object> map = list.get(0);
        ArrayList arrayList2 = new ArrayList();
        for (Map<String, Object> map2 : list) {
            if (m721a(map, map2, list3)) {
                arrayList2.add(map2);
            }
        }
        for (Map<String, Object> map3 : arrayList) {
            if (!m720a(map3, arrayList2, noSuffixColumn, str)) {
                HashMap hashMap2 = new HashMap(map3);
                Iterator<GroupColumn> it2 = list3.iterator();
                while (it2.hasNext()) {
                    String noSuffixColumn2 = it2.next().getNoSuffixColumn();
                    hashMap2.put(noSuffixColumn2, map.get(noSuffixColumn2));
                }
                list.add((Map) JSON.toJSON(hashMap2));
            }
        }
        return list;
    }

    /* renamed from: a */
    private boolean m720a(Map<String, Object> map, List<Map<String, Object>> list, String str, String str2) {
        boolean z = false;
        if (str2 == null) {
            String obj = map.get(str).toString();
            Iterator<Map<String, Object>> it = list.iterator();
            while (true) {
                if (!it.hasNext()) {
                    break;
                }
                Object obj2 = it.next().get(str);
                if (obj2 != null && obj.equals(obj2.toString())) {
                    z = true;
                    break;
                }
            }
        } else {
            String obj3 = map.get(str).toString();
            String obj4 = map.get(str2).toString();
            Iterator<Map<String, Object>> it2 = list.iterator();
            while (true) {
                if (!it2.hasNext()) {
                    break;
                }
                Map<String, Object> next = it2.next();
                Object obj5 = next.get(str);
                Object obj6 = next.get(str2);
                if (obj5 != null && obj6 != null && obj3.equals(obj5.toString()) && obj4.equals(obj6.toString())) {
                    z = true;
                    break;
                }
            }
        }
        return z;
    }

    /* renamed from: a */
    private boolean m721a(Map<String, Object> map, Map<String, Object> map2, List<GroupColumn> list) {
        boolean z = true;
        Iterator<GroupColumn> it = list.iterator();
        while (it.hasNext()) {
            String noSuffixColumn = it.next().getNoSuffixColumn();
            Object obj = map.get(noSuffixColumn);
            Object obj2 = map2.get(noSuffixColumn);
            if (obj == null || obj2 == null || !obj.toString().equals(obj2.toString())) {
                z = false;
                break;
            }
        }
        return z;
    }

    /* renamed from: b */
    private Set<String> m722b(List<Map<String, Object>> list, String str) {
        HashSet hashSet = new HashSet();
        Iterator<Map<String, Object>> it = list.iterator();
        while (it.hasNext()) {
            Object obj = it.next().get(str);
            if (obj != null) {
                hashSet.add(obj.toString());
            }
        }
        return hashSet;
    }
}
