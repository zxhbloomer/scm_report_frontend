package org.jeecg.modules.jmreport.desreport.render.utils;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.Clob;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.p021b.GroupColumn;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.jeecg.modules.jmreport.desreport.util.PatternConst;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/utils/ReportUtil.class */
public class ReportUtil {

    /* renamed from: a */
    private static final Logger f616a = LoggerFactory.getLogger(ReportUtil.class);

    /* renamed from: a */
    public static List<GroupColumn> m906a(JSONObject jSONObject) {
        LinkedList linkedList = new LinkedList();
        for (Map.Entry entry : jSONObject.entrySet()) {
            Object value = entry.getValue();
            Object key = entry.getKey();
            if (value instanceof JSONObject) {
                List<GroupColumn> m907a = m907a((JSONObject) value, key, RegexMatches.f598a);
                if (OkConvertUtils.isNotEmpty(m907a)) {
                    linkedList.addAll(m907a);
                }
            }
        }
        return linkedList;
    }

    /* renamed from: a */
    public static List<GroupColumn> m907a(JSONObject jSONObject, Object obj, String str) {
        LinkedList linkedList = new LinkedList();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("text");
                    String string2 = OkConvertUtils.getString(jSONObject3.getString(JmConst.JSON_CELL_SORT), "asc");
                    if (OkConvertUtils.isNotEmpty(string)) {
                        String m804a = RegexMatches.m804a(string, 2, str);
                        if (OkConvertUtils.isNotEmpty(m804a)) {
                            Boolean valueOf = Boolean.valueOf(m804a.indexOf(ExpConstant.GROUP_RIGHT) != -1);
                            Boolean valueOf2 = Boolean.valueOf(m804a.indexOf(ExpConstant.GROUP) != -1);
                            Boolean valueOf3 = Boolean.valueOf(m804a.indexOf(ExpConstant.CUSTOM_GROUP) != -1);
                            if (valueOf.booleanValue() || valueOf2.booleanValue() || valueOf3.booleanValue()) {
                                GroupColumn groupColumn = new GroupColumn();
                                String replace = RegexMatches.m809c(m804a, 2).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY).replace("}", JmConst.STRING_EMPTY);
                                String substring = string.substring(string.lastIndexOf("}") + 1);
                                groupColumn.setDataSetKey(RegexMatches.m802a(string, 1));
                                groupColumn.setColumn(replace);
                                groupColumn.setSort(string2);
                                groupColumn.setSuffixText(substring);
                                if (valueOf2.booleanValue()) {
                                    groupColumn.setDirection(JmConst.JSON_DIRECTION_UP);
                                }
                                if (valueOf.booleanValue()) {
                                    groupColumn.setDirection("right");
                                }
                                if (valueOf3.booleanValue()) {
                                    groupColumn.setDirection(JmConst.JSON_DIRECTION_CUSTOM);
                                }
                                groupColumn.setRow(jSONObject);
                                groupColumn.setRowKey(obj.toString());
                                String string3 = jSONObject3.getString("textOrders");
                                if (OkConvertUtils.isNotEmpty(string3)) {
                                    groupColumn.setTextOrders(string3);
                                }
                                linkedList.add(groupColumn);
                            }
                        }
                    }
                }
            }
        }
        return linkedList;
    }

    /* renamed from: a */
    public static Boolean m908a(String str, List<GroupColumn> list) {
        Iterator<GroupColumn> it = list.iterator();
        while (it.hasNext()) {
            if (it.next().getNoSuffixColumn().equals(str)) {
                return true;
            }
        }
        return false;
    }

    /* renamed from: a */
    public static void m909a(Map<String, Object> map) {
        Iterator<Map.Entry<String, Object>> it = map.entrySet().iterator();
        while (it.hasNext()) {
            map.put(it.next().getKey(), "0");
        }
    }

    /* renamed from: a */
    public static List<Map<String, Object>> m910a(List<Map<String, Object>> list) {
        f616a.debug("----------调用方法 coverToJSONObject----------lise size: " + list.size());
        ArrayList arrayList = new ArrayList();
        if (OkConvertUtils.isNotEmpty(list)) {
            for (Map<String, Object> map : list) {
                JSONObject jSONObject = new JSONObject();
                map.forEach((str, obj) -> {
                    if (OkConvertUtils.isNotEmpty(obj)) {
                        if (obj instanceof Clob) {
                            obj = JmReportUtil.clobToString((Clob) obj);
                        } else if (obj instanceof byte[]) {
                            obj = new String((byte[]) obj);
                        } else if (obj instanceof Blob) {
                            if (obj != null) {
                                try {
                                    Blob blob = (Blob) obj;
                                    obj = new String(blob.getBytes(1L, (int) blob.length()), "UTF-8");
                                } catch (Exception e) {
                                    e.printStackTrace();
                                }
                            }
                        } else if (obj instanceof LocalDateTime) {
                            obj = JmReportUtil.formatLocalDateTime((LocalDateTime) obj);
                        } else if (obj instanceof Timestamp) {
                            obj = JmReportUtil.formatLocalDateTime(((Timestamp) obj).toLocalDateTime());
                        } else if (obj instanceof BigDecimal) {
                            obj = ((BigDecimal) obj).toPlainString();
                        }
                        jSONObject.put(str.toLowerCase(), obj.toString());
                        return;
                    }
                    jSONObject.put(str.toLowerCase(), JmConst.STRING_EMPTY);
                });
                arrayList.add(jSONObject);
            }
        }
        return arrayList;
    }

    /* renamed from: a */
    public static JSONObject m911a(Map<String, Object> map, JSONObject jSONObject) {
        JSONObject jSONObject2 = jSONObject.getJSONObject("displayConfig");
        if (jSONObject2 != null) {
            Iterator it = jSONObject2.keySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = jSONObject2.getJSONObject((String) it.next());
                jSONObject3.put("text", m912a(map, jSONObject3.getString("text")));
                jSONObject3.put("barcodeContent", m912a(map, jSONObject3.getString("barcodeContent")));
            }
        }
        JSONArray jSONArray = jSONObject.getJSONArray(JmConst.BARCODE_LIST);
        if (jSONArray != null && jSONArray.size() > 0) {
            for (int i = 0; i < jSONArray.size(); i++) {
                JSONObject jSONObject4 = jSONArray.getJSONObject(i);
                JSONObject parseObject = JSONObject.parseObject(jSONObject4.getString("jsonString"));
                parseObject.put("barcodeContent", m912a(map, parseObject.getString("barcodeContent")));
                jSONObject4.put("jsonString", parseObject.toJSONString());
            }
        }
        JSONArray jSONArray2 = jSONObject.getJSONArray("qrcodeList");
        if (jSONArray2 != null && jSONArray2.size() > 0) {
            for (int i2 = 0; i2 < jSONArray2.size(); i2++) {
                JSONObject jSONObject5 = jSONArray2.getJSONObject(i2);
                JSONObject parseObject2 = JSONObject.parseObject(jSONObject5.getString("jsonString"));
                parseObject2.put("text", m912a(map, parseObject2.getString("text")));
                jSONObject5.put("jsonString", parseObject2.toJSONString());
            }
        }
        return jSONObject;
    }

    /* renamed from: a */
    private static String m912a(Map<String, Object> map, String str) {
        if (str != null && !JmConst.STRING_EMPTY.equals(str)) {
            str = str.trim();
            Matcher matcher = Pattern.compile("^\\$\\{([0-9a-zA-z_]+)\\.([0-9a-zA-z_]+)}$").matcher(str);
            if (matcher.find()) {
                String group = matcher.group(1);
                String group2 = matcher.group(2);
                List<Map<String, Object>> list = ((ReportDbInfo) map.get(group)).getList();
                if (OkConvertUtils.isNotEmpty(list)) {
                    Object obj = list.get(0).get(group2);
                    if (obj == null) {
                        return JmConst.STRING_EMPTY;
                    }
                    return obj.toString();
                }
            }
        }
        return str;
    }

    public static void main(String[] args) {
    }

    /* renamed from: a */
    public static JSONObject m913a(JSONObject jSONObject, JSONObject jSONObject2) {
        JSONObject jSONObject3 = jSONObject.getJSONObject(JmConst.JSON_ROWS);
        for (String str : jSONObject3.keySet()) {
            if (!JmConst.JSON_CELLS.equals(str) && !JmConst.IS_DRAG.equals(str) && !"len".equals(str) && !JmConst.NAN.equals(str)) {
                JSONObject jSONObject4 = jSONObject3.getJSONObject(str).getJSONObject(JmConst.JSON_CELLS);
                for (String str2 : jSONObject4.keySet()) {
                    if (!"-1".equals(str2)) {
                        JSONObject jSONObject5 = jSONObject4.getJSONObject(str2);
                        if (jSONObject5.containsKey("text")) {
                            String string = jSONObject5.getString("text");
                            if (Pattern.compile("eval\\((.*)\\)").matcher(string).find()) {
                                throw new RuntimeException("存在XSS攻击，请检查设计页面");
                            }
                            if (string.trim().length() > 0) {
                                string = string.trim();
                            }
                            f616a.debug("param参数替换文本初始: " + string);
                            if (string.contains("${param.")) {
                                f616a.debug("param参数替换文本 = " + string);
                                String replaceAll = string.replaceAll("\\$\\{", "☯{").replaceAll("☯\\{param\\.", "\\${param.");
                                HashMap hashMap = new HashMap(5);
                                hashMap.put("param", jSONObject2);
                                String replaceAll2 = FreeMarkerUtils.m800a(replaceAll, hashMap).replaceAll("☯\\{", "\\${");
                                if (!replaceAll2.equals(string)) {
                                    f616a.debug("param参数替换之后文本 = " + replaceAll2);
                                    jSONObject5.put("text", replaceAll2);
                                }
                            }
                        } else {
                            continue;
                        }
                    }
                }
            }
        }
        return jSONObject;
    }

    /* renamed from: a */
    public static void m914a(JSONObject jSONObject, String str) {
        boolean z;
        if (PatternConst.f679l.matcher(str).find()) {
            Matcher matcher = PatternConst.f680m.matcher(str);
            ArrayList arrayList = new ArrayList();
            boolean z2 = false;
            while (true) {
                z = z2;
                if (!matcher.find()) {
                    break;
                }
                String str2 = JmConst.STRING_EMPTY;
                if (matcher.group(2) != null) {
                    str2 = matcher.group(2);
                }
                if (matcher.group(3) != null) {
                    str2 = matcher.group(3);
                }
                if (OkConvertUtils.isNotEmpty(str2) && !arrayList.contains(str2)) {
                    str = str.replace("{" + str2 + "}", "{((" + str2 + "!'')?length>0)?string((" + str2 + "!''),'nil')}");
                    arrayList.add(str2);
                }
                z2 = true;
            }
            f616a.debug("表达式替换后的文本：{}", str);
            if (z) {
                jSONObject.put("text", str);
            }
        }
    }
}
