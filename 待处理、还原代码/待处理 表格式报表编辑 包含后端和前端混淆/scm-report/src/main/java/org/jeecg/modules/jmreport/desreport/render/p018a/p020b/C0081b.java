package org.jeecg.modules.jmreport.desreport.render.p018a.p020b;

import com.alibaba.fastjson2.JSONObject;

import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.handler.CellsRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.p021b.GroupColumn;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;
import org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil;
import org.jeecg.modules.jmreport.desreport.render.utils.ReportUtil;
import org.jeecg.modules.jmreport.desreport.util.DrillingUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/* compiled from: CustomGroupRenderStrategy.java */
@Component("tableGroupRightRenderStrategy")
/* renamed from: org.jeecg.modules.jmreport.desreport.render.a.b.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/a/b/b.class */
public class C0081b implements CellsRenderHandler {

    /* renamed from: a */
    private static final Logger f564a = LoggerFactory.getLogger(C0081b.class);

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0094b
    /* renamed from: a */
    public boolean mo742a(JSONObject jSONObject, String str) {
        return str.indexOf(JmConst.JSON_DIRECTION_CUSTOM) != -1;
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0094b
    /* renamed from: a */
    public void mo743a(RenderInfo renderInfo, JSONObject jSONObject, String str) {
        jSONObject.put("text", str.replace(ExpConstant.HASH_PLACEHOLDER, JmConst.STRING_EMPTY).replace(ExpConstant.DOLLAR_PLACEHOLDER, JmConst.STRING_EMPTY).replace("}", JmConst.STRING_EMPTY));
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0094b
    /* renamed from: a */
    public Map mo744a(RenderInfo renderInfo, JSONObject jSONObject, Integer num, JSONObject jSONObject2, JSONObject jSONObject3, String str, String str2, Map map) {
        Map<String, Object> dataList = renderInfo.getReport().getDataList();
        String m802a = RegexMatches.m802a(str2, 1);
        String replace = RegexMatches.m809c(RegexMatches.m802a(str2, 2), 2).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
        ReportDbInfo reportDbInfo = (ReportDbInfo) dataList.get(m802a);
        List<GroupColumn> m907a = ReportUtil.m907a(jSONObject, num, RegexMatches.f599b);
        if (OkConvertUtils.isNotEmpty(reportDbInfo)) {
            AtomicReference<Integer> atomicReference = new AtomicReference<>(Integer.valueOf(Integer.parseInt(str)));
            if (OkConvertUtils.isEmpty(map) || OkConvertUtils.isEmpty(map.get(m802a))) {
                Map m833c = RenderUtil.m833c(RenderUtil.m823a(reportDbInfo.getList(), renderInfo.getCustGroupColumns(m802a)), replace);
                if (m833c == null || m833c.size() == 0) {
                    JSONObject jSONObject4 = jSONObject2.getJSONObject(atomicReference.toString());
                    jSONObject4.put("text", " ");
                    jSONObject2.put(atomicReference.toString(), jSONObject4);
                } else {
                    m747a(m833c, jSONObject2, jSONObject3, atomicReference);
                }
                HashMap hashMap = new HashMap(5);
                hashMap.put(m802a, m833c);
                return hashMap;
            }
            Map map2 = (Map) map.get(m802a);
            RenderUtil.m818a(map2, m907a.get(0));
            m747a(map2, jSONObject2, jSONObject3, atomicReference);
            return map;
        }
        return null;
    }

    /* renamed from: a */
    public void m747a(Map map, JSONObject jSONObject, JSONObject jSONObject2, AtomicReference<Integer> atomicReference) {
        map.forEach((obj, obj2) -> {
            if (obj2 instanceof ArrayList) {
                JSONObject jSONObject3 = new JSONObject(new LinkedHashMap());
                jSONObject3.putAll(jSONObject2);
                jSONObject3.put("text", obj);
                List list = (List) obj2;
                String string = jSONObject2.getString("text");
                if (string.contains(ExpConstant.CUSTOM_GROUP)) {
                    string = string.substring(string.indexOf(ExpConstant.CUSTOM_GROUP) + 12, string.lastIndexOf(JmConst.RIGHT_BRACKET));
                }
                String str = string;
                AtomicInteger atomicInteger = new AtomicInteger(0);
                list.forEach(item -> {
                    JSONObject jSONObject4 = (JSONObject) item;
                    if (jSONObject4.containsKey(str)) {
                        if (obj == jSONObject4.get(str) && atomicInteger.get() == 0) {
                            jSONObject3.put(DrillingUtil.JIMU_ROW_ID, jSONObject4.get(DrillingUtil.JIMU_ROW_ID));
                        }
                        atomicInteger.getAndIncrement();
                    }
                });
                atomicInteger.addAndGet(0);
                if (OkConvertUtils.isNotEmpty(list)) {
                    jSONObject3.put(JmConst.JSON_MERGE, new Integer[]{0, Integer.valueOf(list.size() - 1)});
                }
                jSONObject.put(atomicReference.toString(), jSONObject3);
                atomicReference.getAndSet(Integer.valueOf(((((Integer) atomicReference.get()).intValue() + 1) + list.size()) - 1));
                return;
            }
            m747a((Map) obj2, jSONObject, jSONObject2, atomicReference);
        });
    }
}
