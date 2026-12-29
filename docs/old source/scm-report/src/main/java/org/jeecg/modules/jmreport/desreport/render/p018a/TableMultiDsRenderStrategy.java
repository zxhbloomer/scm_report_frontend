package org.jeecg.modules.jmreport.desreport.render.p018a;

import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportLink;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;
import org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/* compiled from: TableMultiDsRenderStrategy.java */
@Component("tableMultiDsRenderStrategy")
/* renamed from: org.jeecg.modules.jmreport.desreport.render.a.d */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/a/d.class */
public class TableMultiDsRenderStrategy extends TableRenderStrategy {

    /* renamed from: a */
    private static final Logger f571a = LoggerFactory.getLogger(TableMultiDsRenderStrategy.class);

    /* renamed from: b */
    private static final String f572b = "@@#@@";

    /* renamed from: c */
    private ThreadLocal<Map<String, List<String>>> f573c = new ThreadLocal<>();

    public Map<String, List<String>> getUsedSubFieldData() {
        return this.f573c.get();
    }

    public void setUsedSubFieldData(Map<String, List<String>> usedSubFieldData) {
        this.f573c.set(usedSubFieldData);
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.C0085e, org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public boolean mo689a(RenderInfo renderInfo, JSONObject jSONObject) {
        return RenderUtil.m871a(jSONObject.toJSONString()) > 1 && RenderUtil.m862b(jSONObject, ExpConstant.GROUP, ExpConstant.DYNAMIC).booleanValue();
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public JSONObject mo691a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num) {
        Map<String, Object> dataList = renderInfo.getReport().getDataList();
        setUsedSubFieldData(new HashMap());
        String m760b = m760b(jSONObject2.toString());
        ArrayList arrayList = (ArrayList) dataList.get(JmConst.JSON_LINK_DATA);
        if (null != arrayList && !arrayList.isEmpty()) {
//            Map map = (Map) arrayList.stream().filter(jimuReportLink -> {
//                return OkConvertUtils.isNotEmpty(jimuReportLink.getParameter());
//            }).map(jimuReportLink2 -> {
//                return JSONObject.parseObject(jimuReportLink2.getParameter().toString());
//            }).filter(jSONObject3 -> {
//                return jSONObject3.getString(JmConst.MAIN_CODE).equalsIgnoreCase(m760b);
//            }).collect(Collectors.groupingBy(jSONObject4 -> {
//                return jSONObject4.getString(JmConst.SUB_CODE);
//            }));
            Map map = (Map) arrayList.stream().filter(jimuReportLink -> {
                return OkConvertUtils.isNotEmpty(((JimuReportLink)jimuReportLink).getParameter());
            }).map(jimuReportLink2 -> {
                return JSONObject.parseObject(((JimuReportLink)jimuReportLink2).getParameter().toString());
            }).filter(jSONObject3 -> {
                return ((JSONObject)jSONObject3).getString(JmConst.MAIN_CODE).equalsIgnoreCase(m760b);
            }).collect(Collectors.groupingBy(jSONObject4 -> {
                return ((JSONObject)jSONObject4).getString(JmConst.SUB_CODE);
            }));
            jSONObject2.getJSONObject(JmConst.JSON_CELLS).forEach((_str, obj) -> {
                String string = ((JSONObject) obj).getString("text");
                String a = m789a(string);
                if (map.containsKey(a)) {
                    String m802a = RegexMatches.m802a(string, 2);
                    String str = a + f572b + m802a;
                    List list = (List) map.get(a);
                    List<String> arrayList2 = new ArrayList();
                    Iterator it = list.iterator();
                    while (it.hasNext()) {
                        arrayList2 = (List) ((JSONObject) it.next()).getJSONArray(JmConst.SUB_REPORT).stream().filter(Objects::nonNull).map(_obj -> {
                            return JSONObject.parseObject(_obj.toString());
                        }).map(jSONObject5 -> {
                            return jSONObject5.getString(JmConst.MAIN_FIELD);
                        }).collect(Collectors.toList());
                    }
                    getUsedSubFieldData().put(str, arrayList2);
                    ((JSONObject) obj).put("text", string.replaceAll(a + JmConst.DIAN + m802a, m760b + JmConst.DIAN + str.replace(f572b, CommonConstant.UNDERSCORE)));
                    return;
                }
                ((JSONObject) obj).put(JmConst.JSON_CELL_DYNAMICMERGE, "1");
            });
        }
        return jSONObject2;
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.C0085e, org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0095c
    /* renamed from: a */
    public Object mo692a(RenderInfo renderInfo, ReportDbInfo reportDbInfo) {
        List<Map<String, Object>> list = reportDbInfo.getList();
        Map map = (Map) renderInfo.getReport().getDataList().get(JmConst.SUB_DATA);
        ArrayList arrayList = new ArrayList();
        for (Map<String, Object> map2 : list) {
            ArrayList arrayList2 = new ArrayList();
            arrayList2.add(map2);
            Map map3 = (Map) JSONObject.parseObject(JSONObject.toJSONString(map2), Map.class);
            for (Map.Entry<String, List<String>> entry : getUsedSubFieldData().entrySet()) {
                String key = entry.getKey();
                List<String> value = entry.getValue();
                String[] split = key.split(f572b);
                String str = split[0];
                String str2 = split[1];
                Map map4 = (Map) arrayList2.get(0);
                StringBuilder sb = new StringBuilder(str);
                Iterator<String> it = value.iterator();
                while (it.hasNext()) {
                    sb.append(map4.get(it.next()).toString()).append(CommonConstant.UNDERSCORE);
                }
                List list2 = (List) map.get(sb.toString());
                if (null != list2 && !list2.isEmpty()) {
                    if (list2.size() > 1) {
                        for (int i = 0; i < list2.size(); i++) {
                            if (arrayList2.size() <= i) {
                                arrayList2.add(JSONObject.parseObject(JSONObject.toJSONString(map3), Map.class));
                            }
                            ((Map) arrayList2.get(i)).put(str + CommonConstant.UNDERSCORE + str2, ((JSONObject) list2.get(i)).getString(str2));
                        }
                    } else {
                        map4.put(str + CommonConstant.UNDERSCORE + str2, ((JSONObject) list2.get(0)).getString(str2));
                    }
                }
            }
            arrayList.addAll(arrayList2);
        }
        if (!arrayList.isEmpty()) {
            list = arrayList;
        }
        return list;
    }

    /* renamed from: b */
    private String m760b(String str) {
        String m803b = RegexMatches.m803b(str, 1);
        if (OkConvertUtils.isNotEmpty(m803b) && m803b.contains(ExpConstant.INDEX)) {
            m803b = m803b.substring(0, m803b.indexOf(ExpConstant.INDEX));
        }
        return m803b;
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.C0085e
    /* renamed from: a */
    protected boolean mo761a() {
        return true;
    }
}
