package org.jeecg.modules.jmreport.desreport.render.p018a.p019a;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.handler.CellsRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.handler.RowRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.handler.RowsRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.utils.FreeMarkerUtils;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;
import org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/* compiled from: BaseBaseRenderStrategy.java */
@Component("baseRenderStrategy")
/* renamed from: org.jeecg.modules.jmreport.desreport.render.a.a.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/a/a/b.class */
public class BaseBaseRenderStrategy extends AbstractBaseRenderStrategy {

    /* renamed from: a */
    private static final Logger f541a = LoggerFactory.getLogger(BaseBaseRenderStrategy.class);

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.p019a.AbstractC0076a, org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0090a
    /* renamed from: a */
    public boolean handleRender(RenderInfo renderInfo) {
        return isStrategyMatch(BaseBaseRenderStrategy.class, renderInfo);
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0090a
    /* renamed from: c */
    public JimuReport mo679c(RenderInfo renderInfo) {
        m681a();
        JSONObject m682b = m682b(renderInfo, m686a(renderInfo, getRows()));
        if (OkConvertUtils.isNotEmpty(getQrCodeList())) {
            m680a(m682b, getQrCodeList());
        }
        if (OkConvertUtils.isNotEmpty(getChartList())) {
        }
        if (OkConvertUtils.isNotEmpty(getImgList())) {
        }
        m682b.put("len", Integer.valueOf(m682b.size() + 20));
        getJsonObject().put(JmConst.JSON_ROWS, m682b);
        getJsonObject().put(JmConst.JSON_MERGES, renderInfo.getMerges());
        getCols().put("len", renderInfo.getLen());
        if (OkConvertUtils.isNotEmpty(renderInfo.getNewCols())) {
            getCols().putAll(renderInfo.getNewCols());
        }
        getJimuReport().setJsonStrJson(getJsonObject());
        return getJimuReport();
    }

    /* renamed from: a */
    private void m680a(JSONObject jSONObject, JSONArray jSONArray) {
        Iterator it = jSONArray.iterator();
        while (it.hasNext()) {
            JSONObject jSONObject2 = (JSONObject) it.next();
            Integer integer = jSONObject2.getInteger(JmConst.JSON_ROW);
            Integer integer2 = jSONObject2.getInteger(JmConst.JSON_COL);
            Integer valueOf = Integer.valueOf(OkConvertUtils.getInt(jSONObject2.getInteger(JmConst.COLSPAN), 0));
            String string = jSONObject2.getString(JmConst.LAYER_ID);
            if (integer2.intValue() >= getTagCount().intValue()) {
                JSONObject jSONObject3 = jSONObject.getJSONObject(integer.toString());
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    JSONObject jSONObject4 = jSONObject3.getJSONObject(JmConst.JSON_CELLS);
                    Integer valueOf2 = Integer.valueOf(valueOf.intValue() - 1 >= 0 ? valueOf.intValue() - 1 : valueOf.intValue());
                    for (int intValue = integer2.intValue(); intValue <= integer2.intValue() + valueOf2.intValue(); intValue++) {
                        JSONObject jSONObject5 = new JSONObject();
                        jSONObject5.put("text", JmConst.STRING_EMPTY);
                        jSONObject5.put("virtual", string);
                        jSONObject4.put(intValue + JmConst.STRING_EMPTY, jSONObject5);
                    }
                }
            }
        }
    }

    /* renamed from: a */
    private void m681a() {
        LinkedHashMap linkedHashMap = new LinkedHashMap(5);
        LinkedHashMap linkedHashMap2 = new LinkedHashMap(5);
        new ArrayList();
        for (Map.Entry<String, Object> entry : getDataList().entrySet()) {
            String key = entry.getKey();
            Object obj = getDataList().get(key);
            Object obj2 = getDataList().get(JmConst.JSON_EXP_DATA);
            if (OkConvertUtils.isNotEmpty(obj2)) {
                linkedHashMap2.putAll((Map) obj2);
            }
            if (obj instanceof ReportDbInfo) {
                List<Map<String, Object>> list = ((ReportDbInfo) obj).getList();
                if (OkConvertUtils.isNotEmpty(list)) {
                    linkedHashMap.put(key, list.get(0));
                } else {
                    linkedHashMap.put(key, new Object());
                }
            } else {
                linkedHashMap.put(key, entry.getValue());
            }
        }
        String jSONObject = getRows().toString();
        if (OkConvertUtils.isNotEmpty(linkedHashMap2)) {
//            for (Map.Entry entry2 : linkedHashMap2.entrySet()) {
            for (Map.Entry entry2 : ((Map<String, Object>) linkedHashMap2).entrySet()) {
                Object key2 = entry2.getKey();
                Object value = entry2.getValue();
                if (OkConvertUtils.isNotEmpty(value)) {
                    jSONObject = jSONObject.replace(key2.toString(), value.toString());
                } else {
                    jSONObject = jSONObject.replace(key2.toString(), JmConst.STRING_EMPTY);
                }
            }
        }
        setRows(JmReportUtil.sortJsonObject(JSONObject.parseObject(FreeMarkerUtils.m800a(jSONObject.replaceAll("#\\{", "☯{"), linkedHashMap).replaceAll("☯\\{", "\\${").replace("\"{\"", "{\"").replace("\"}\"", "\"}"))));
    }

    /* renamed from: b */
    private JSONObject m682b(RenderInfo renderInfo, JSONObject jSONObject) {
        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        Integer num = 0;
        Integer num2 = 0;
        Integer num3 = 0;
        Map hashMap = new HashMap(5);
        Boolean bool = true;
        Integer num4 = 0;
        for (Map.Entry entry : jSONObject.entrySet()) {
            Object value = entry.getValue();
            if (value instanceof JSONObject) {
                JSONObject jSONObject3 = (JSONObject) value;
                Object key = entry.getKey();
                if (!OkConvertUtils.isEmpty(key) && !"-1".equals(key)) {
                    Integer valueOf = Integer.valueOf(Integer.parseInt(key.toString()));
                    JSONObject jSONObject4 = jSONObject3.getJSONObject(JmConst.JSON_CELLS);
                    if (jSONObject4 != null && (jSONObject4 instanceof JSONObject)) {
                        for (Map.Entry entry2 : jSONObject4.clone().entrySet()) {
                            Object value2 = entry2.getValue();
                            if (value2 instanceof JSONObject) {
                                String obj = entry2.getKey().toString();
                                JSONObject jSONObject5 = (JSONObject) value2;
                                String string = jSONObject5.getString("text");
                                if (OkConvertUtils.isNotEmpty(string)) {
                                    Map m685a = m685a(renderInfo, jSONObject3, valueOf, jSONObject4, obj, jSONObject5, string, hashMap);
                                    if (OkConvertUtils.isNotEmpty(m685a)) {
                                        hashMap = m685a;
                                    }
                                }
                                if (OkConvertUtils.isNotEmpty(jSONObject5.getString("virtual")) && Integer.parseInt(obj) >= getTagCount().intValue()) {
                                    jSONObject2.put(num3.toString(), jSONObject3);
                                }
                                jSONObject4.putIfAbsent(obj, jSONObject5);
                            }
                        }
                        jSONObject3.put(JmConst.JSON_CELLS, jSONObject4);
                    }
                    if (num3.intValue() == 0) {
                        num3 = valueOf;
                    }
                    Boolean bool2 = false;
                    JSONObject mo684a = mo684a(renderInfo, jSONObject, jSONObject3, valueOf, num3, bool);
                    if (OkConvertUtils.isNotEmpty(mo684a) && mo684a.size() > 0) {
                        jSONObject2.putAll(mo684a);
                        bool2 = true;
                        num = valueOf;
                        num2 = Integer.valueOf(num2.intValue() + mo684a.size());
                        num3 = Integer.valueOf(num3.intValue() + mo684a.size());
                        bool = false;
                        num4 = valueOf;
                        m683a(renderInfo, valueOf, mo684a.size());
                    }
                    if (!bool2.booleanValue()) {
                        if (num.intValue() > 0) {
                            Integer valueOf2 = Integer.valueOf(num3.intValue() + ((valueOf.intValue() - num.intValue()) - 1));
                            num3 = valueOf2;
                            num2 = valueOf2;
                            num = 0;
                        }
                        if (num4.intValue() > 0) {
                            Integer valueOf3 = Integer.valueOf(valueOf.intValue() - num4.intValue());
                            if (valueOf3.intValue() > 1) {
                                num3 = Integer.valueOf(num3.intValue() + (valueOf3.intValue() - 2));
                            }
                        }
                        if (num3.intValue() < valueOf.intValue()) {
                            num3 = valueOf;
                        }
                        Integer num5 = num2;
                        JSONObject m856a = RenderUtil.m856a(jSONObject3, (Boolean) true, (jSONObject6, str) -> {
                            List<String> m811f = RegexMatches.m811f(str);
                            if (OkConvertUtils.isNotEmpty(m811f) && m811f.size() == 3) {
                                str = str.replace(m811f.get(0), m811f.get(0) + ":" + m811f.get(1) + num5.toString());
                            }
                            return str;
                        }, (String[]) ExpressUtil.FUNCTION_SET.toArray(new String[0]));
                        Integer valueOf4 = Integer.valueOf((valueOf.intValue() - num4.intValue()) + num3.intValue());
                        JSONObject m857a = RenderUtil.m857a(m856a, (Boolean) true, (jSONObject7, str2) -> {
                            String trim = str2.trim();
                            List<String> m811f = RegexMatches.m811f(trim);
                            if (OkConvertUtils.isNotEmpty(m811f) && m811f.size() % 3 == 0) {
                                for (int i = 0; i < m811f.size() / 3; i++) {
                                    int i2 = i * 3;
                                    trim = trim.replace(ExpConstant.DOUBLE_COLON + m811f.get(i2), m811f.get(i2 + 1) + valueOf4.toString());
                                }
                            }
                            return trim;
                        });
                        if (OkConvertUtils.isNotEmpty(m857a)) {
                            JSONObject jSONObject8 = m857a.getJSONObject(JmConst.JSON_CELLS);
                            Integer integer = m857a.getInteger("height");
                            if (OkConvertUtils.isNotEmpty(jSONObject8) || integer != null) {
                                jSONObject2.put(num3.toString(), m857a);
                            }
                        }
                        num4 = valueOf;
                        num3 = Integer.valueOf(num3.intValue() + 1);
                        if (valueOf.intValue() > num3.intValue()) {
                            num3 = valueOf;
                        }
                    }
                }
            }
        }
        return jSONObject2;
    }

    /* renamed from: a */
    private static void m683a(RenderInfo renderInfo, Integer num, int i) {
        JSONArray jSONArray;
        JSONObject jSONObject = renderInfo.getReport().getJsonStrJson().getJSONObject(JmConst.JSON_CELL_HIDDEN);
        if (OkConvertUtils.isNotEmpty(jSONObject) && jSONObject.containsKey(JmConst.JSON_ROWS) && null != (jSONArray = jSONObject.getJSONArray(JmConst.JSON_ROWS)) && !jSONArray.isEmpty()) {
            for (int i2 = 0; i2 < jSONArray.size(); i2++) {
                Object obj = jSONArray.get(i2);
                if (!OkConvertUtils.isEmpty(obj)) {
                    String obj2 = obj.toString();
                    if (obj2.contains(":")) {
                        String[] split = obj2.split(":");
                        int parseInt = Integer.parseInt(split[0]);
                        int parseInt2 = Integer.parseInt(split[1]);
                        if (parseInt > num.intValue()) {
                            parseInt += i - 1;
                            parseInt2 += i - 1;
                        } else if (parseInt == num.intValue()) {
                            parseInt2 += i - 1;
                        }
                        jSONArray.set(i2, parseInt + ":" + parseInt2);
                    }
                }
            }
        }
    }

    /* renamed from: a */
    public JSONObject mo684a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num, Integer num2, Boolean bool) {
        JSONObject jSONObject3;
        if (OkConvertUtils.isNotEmpty(this.rowRenderHandlerMap)) {
            for (RowRenderHandler rowRenderHandler : this.rowRenderHandlerMap.values()) {
                if (rowRenderHandler.mo689a(renderInfo, jSONObject2)) {
                    if (bool.booleanValue()) {
                        rowRenderHandler.mo690b(renderInfo, jSONObject);
                    }
                    JSONObject mo691a = rowRenderHandler.mo691a(renderInfo, jSONObject, jSONObject2, num);
                    if (OkConvertUtils.isNotEmpty(mo691a)) {
                        jSONObject2 = mo691a;
                    }
                    JSONObject mo708a = rowRenderHandler.mo708a(renderInfo, jSONObject, jSONObject2, num, num2);
                    if ((null == mo708a || mo708a.size() == 0) && null != (jSONObject3 = jSONObject2.getJSONObject(JmConst.JSON_CELLS)) && jSONObject3.size() > 0) {
                        for (Map.Entry entry : jSONObject3.entrySet()) {
                            entry.getKey().toString();
                            JSONObject jSONObject4 = (JSONObject) entry.getValue();
                            if (OkConvertUtils.isNotEmpty(jSONObject4)) {
                                String string = jSONObject4.getString("text");
                                if (OkConvertUtils.isNotEmpty(string) && string.indexOf(ExpConstant.DOLLAR_PLACEHOLDER) != -1) {
                                    jSONObject4.put("text", JmConst.STRING_EMPTY);
                                }
                            }
                        }
                    }
                    return mo708a;
                }
            }
            return null;
        }
        return null;
    }

    /* renamed from: a */
    public Map m685a(RenderInfo renderInfo, JSONObject jSONObject, Integer num, JSONObject jSONObject2, String str, JSONObject jSONObject3, String str2, Map map) {
        if (OkConvertUtils.isNotEmpty(this.cellsRenderHandlerMap)) {
            for (CellsRenderHandler cellsRenderHandler : this.cellsRenderHandlerMap.values()) {
                if (cellsRenderHandler.mo742a(jSONObject3, str2)) {
                    cellsRenderHandler.mo743a(renderInfo, jSONObject3, str2);
                    return cellsRenderHandler.mo744a(renderInfo, jSONObject, num, jSONObject2, jSONObject3, str, str2, map);
                }
            }
            return null;
        }
        return null;
    }

    /* renamed from: a */
    public JSONObject m686a(RenderInfo renderInfo, JSONObject jSONObject) {
        if (OkConvertUtils.isNotEmpty(this.rowsRenderHandlerMap)) {
            for (RowsRenderHandler rowsRenderHandler : this.rowsRenderHandlerMap.values()) {
                if (rowsRenderHandler.mo649a(renderInfo, jSONObject)) {
                    return rowsRenderHandler.mo651b(renderInfo, jSONObject);
                }
            }
        }
        return jSONObject;
    }
}
