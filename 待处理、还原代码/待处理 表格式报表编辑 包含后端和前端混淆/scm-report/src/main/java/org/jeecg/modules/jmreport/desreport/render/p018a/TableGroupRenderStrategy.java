package org.jeecg.modules.jmreport.desreport.render.p018a;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.p021b.FuncField;
import org.jeecg.modules.jmreport.desreport.render.p021b.GroupColumn;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;
import org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/* compiled from: TableGroupRenderStrategy.java */
@Component("tableGroupRenderStrategy")
/* renamed from: org.jeecg.modules.jmreport.desreport.render.a.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/a/c.class */
public class TableGroupRenderStrategy extends TableRenderStrategy {

    /* renamed from: a */
    private static final Logger f566a = LoggerFactory.getLogger(TableGroupRenderStrategy.class);

    /* renamed from: b */
    private final ThreadLocal<List<GroupColumn>> f567b = new ThreadLocal<>();

    /* renamed from: c */
    private final ThreadLocal<List<String>> f568c = new ThreadLocal<>();

    /* renamed from: d */
    private final ThreadLocal<List<FuncField>> f569d = new ThreadLocal<>();

    /* renamed from: e */
    private final ThreadLocal<Map<String, String>> f570e = new ThreadLocal<>();

    public List<GroupColumn> getGroupNames() {
        return this.f567b.get();
    }

    public void setGroupNames(List<GroupColumn> groupNames) {
        this.f567b.set(groupNames);
    }

    public List<String> getSubtotalGroupField() {
        return this.f568c.get();
    }

    public void setSubtotalGroupField(List<String> subtotalGroupField) {
        this.f568c.set(subtotalGroupField);
    }

    public List<FuncField> getSubtotalFieldList() {
        return this.f569d.get();
    }

    public void setSubtotalFieldList(List<FuncField> subtotalFieldList) {
        this.f569d.set(subtotalFieldList);
    }

    public void setCalculationRulesMap(Map<String, String> calculationRulesMap) {
        this.f570e.set(calculationRulesMap);
    }

    public Map<String, String> getCalculationRulesMap() {
        return this.f570e.get();
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.C0085e, org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public boolean mo689a(RenderInfo renderInfo, JSONObject jSONObject) {
        return !RegexMatches.m815a(renderInfo.getReport().getJsonStrJson()) && RenderUtil.m861a(jSONObject, new String[]{ExpConstant.GROUP}, new String[]{ExpConstant.DYNAMIC}).booleanValue();
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public JSONObject mo691a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num) {
        Object obj;
        setGroupNames(RenderUtil.m837a(jSONObject2));
        JimuReport report = renderInfo.getReport();
        if (OkConvertUtils.isNotEmpty(report)) {
            obj = report.getDataList().get("numberFieldList");
        } else {
            obj = null;
        }
        Object obj2 = obj;
        getGroupNames().forEach(c0089d -> {
            String sort = c0089d.getSort();
            if (OkConvertUtils.isEmpty(sort) || JmConst.JSON_CELL_SORT_DEFAULT.equals(sort)) {
                c0089d.setSort("asc");
            }
            if (OkConvertUtils.isNotEmpty(obj2) && (obj2 instanceof List) && ((List) obj2).contains(c0089d.getColumn())) {
                c0089d.setWidgetType("number");
            }
        });
        setSubtotalGroupField(RenderUtil.m844h(jSONObject2));
        setSubtotalFieldList(RenderUtil.m846j(jSONObject2));
        setCalculationRulesMap(RenderUtil.m869r(jSONObject2));
        return RenderUtil.m855a(jSONObject2, (jSONObject3, str) -> {
            return str.replace(ExpConstant.GROUP, JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
        }, ExpConstant.GROUP);
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.C0085e, org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public Object mo692a(RenderInfo renderInfo, ReportDbInfo reportDbInfo) {
        List<Map<String, Object>> list = reportDbInfo.getList();
        Collections.reverse(getGroupNames());
        List<Map<String, Object>> m823a = RenderUtil.m823a(list, getGroupNames());
        if (OkConvertUtils.isNotEmpty(m823a) && OkConvertUtils.isNotEmpty(getSubtotalGroupField())) {
            Collections.reverse(getSubtotalGroupField());
            Iterator<String> it = getSubtotalGroupField().iterator();
            while (it.hasNext()) {
                m823a = m751a(m823a, it.next());
            }
        }
        return m823a;
    }

    /* renamed from: a */
    private List<Map<String, Object>> m751a(List<Map<String, Object>> list, String str) {
        ArrayList arrayList = new ArrayList();
        HashMap hashMap = new HashMap(5);
        Map hashMap2 = new HashMap(5);
        int i = 0;
        ArrayList arrayList2 = new ArrayList();
        for (Map<String, Object> map : list) {
            Map jSONObject = new JSONObject();
            String str2 = "key";
            Iterator<GroupColumn> it = getGroupNames().iterator();
            while (it.hasNext()) {
                String noSuffixColumn = it.next().getNoSuffixColumn();
                Object obj = map.get(noSuffixColumn);
                str2 = str2 + obj;
                jSONObject.put(noSuffixColumn, obj);
                if (noSuffixColumn.equals(str)) {
                    break;
                }
            }
            Object obj2 = hashMap.get(str2);
            if (i > 0 && OkConvertUtils.isEmpty(obj2)) {
                m752a(arrayList, (Map<String, Object>) hashMap2, hashMap, str, arrayList2);
                if (OkConvertUtils.isNotEmpty(getSubtotalFieldList())) {
                    for (FuncField funcField : getSubtotalFieldList()) {
                        arrayList2.clear();
                    }
                }
            }
            if (OkConvertUtils.isNotEmpty(getSubtotalFieldList()) && OkConvertUtils.isEmpty(map.get(JmConst.JEECG_TOTAL))) {
                arrayList2.add(map);
            }
            hashMap2 = jSONObject;
            arrayList.add(map);
            if (i == list.size() - 1) {
                m752a(arrayList, (Map<String, Object>) hashMap2, hashMap, str, arrayList2);
            }
            i++;
            hashMap.put(str2, true);
        }
        return arrayList;
    }

    /* renamed from: a */
    private void m752a(List<Map<String, Object>> list, Map<String, Object> map, Map<String, Object> map2, String str, List<Map<String, Object>> list2) {
        if (OkConvertUtils.isNotEmpty(getSubtotalFieldList())) {
            for (FuncField funcField : getSubtotalFieldList()) {
                map2.put(funcField.getFieldName(), m772a(getSubtotalFieldList(), list2, funcField, JmConst.STRING_EMPTY, getCalculationRulesMap()));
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
        list.add(jSONObject);
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.C0085e, org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: b */
    public JSONObject mo706b(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num) {
        return m753a(m770c(renderInfo, jSONObject2));
    }

    /* renamed from: a */
    private static JSONObject m753a(JSONObject jSONObject) {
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
}
