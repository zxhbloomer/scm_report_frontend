package org.jeecg.modules.jmreport.desreport.render.utils;

import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicReference;
import java.util.stream.Collectors;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.render.handler.p022a.GroupHandler;
import org.jeecg.modules.jmreport.desreport.render.handler.p022a.RecursionHandler;
import org.jeecg.modules.jmreport.desreport.render.p021b.GroupColumn;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/utils/ReportDataUtil.class */
public class ReportDataUtil {
    /* renamed from: a */
    public static Map<String, Object> m893a(List<Map<String, Object>> list, List<GroupColumn> list2) {
        GroupColumn groupColumn = list2.get(0);
        Map<String, Object> m894a = m894a(list, groupColumn);
        LinkedHashMap linkedHashMap = new LinkedHashMap(5);
        if (list2.size() > 1) {
            GroupColumn groupColumn2 = list2.get(1);
            for (Map.Entry<String, Object> entry : m894a.entrySet()) {
                String key = entry.getKey();
                Map<String, Object> m894a2 = m894a((List<Map<String, Object>>) entry.getValue(), groupColumn2);
                groupColumn.getChildSize().add(Integer.valueOf(m894a2.size()));
                linkedHashMap.put(key.toString(), m894a2);
            }
            m894a = linkedHashMap;
            LinkedHashMap linkedHashMap2 = new LinkedHashMap(5);
            if (list2.size() > 2) {
                for (Map.Entry<String, Object> entry2 : m894a.entrySet()) {
                    String key2 = entry2.getKey();
                    Object value = entry2.getValue();
                    if (value instanceof HashMap) {
                        HashMap hashMap = new HashMap(5);
//                        for (Map.Entry entry3 : ((Map) value).entrySet()) {
                        for (Map.Entry<String, Object> entry3 : ((Map<String, Object>) value).entrySet()) {
                            Map<String, Object> m894a3 = m894a((List<Map<String, Object>>) entry3.getValue(), list2.get(2));
                            groupColumn2.getChildSize().add(Integer.valueOf(m894a3.size()));
                            hashMap.put(entry3.getKey().toString(), m894a3);
                        }
                        linkedHashMap2.put(key2.toString(), hashMap);
                    }
                }
                m894a = linkedHashMap2;
                if (list2.size() > 3) {
                }
            }
        }
        return m894a;
    }

    /* renamed from: a */
    private static Map<String, Object> m894a(List<Map<String, Object>> list, GroupColumn groupColumn) {
        LinkedHashMap linkedHashMap = new LinkedHashMap(5);
        String noSuffixColumn = groupColumn.getNoSuffixColumn();
        List<String> values = groupColumn.getValues();
        LinkedList linkedList = new LinkedList();
        for (int i = 0; i < list.size(); i++) {
            Map<String, Object> map = list.get(i);
            List list2 = (List) linkedHashMap.get(map.get(noSuffixColumn));
            if (list2 == null) {
                ArrayList arrayList = new ArrayList();
                arrayList.add(map);
                linkedList.add(map.get(noSuffixColumn).toString());
                linkedHashMap.put(map.get(noSuffixColumn).toString(), arrayList);
            } else {
                list2.add(map);
            }
        }
        RenderUtil.m829a(linkedList, groupColumn);
        values.addAll(linkedList);
        groupColumn.setValues(values);
        LinkedHashMap linkedHashMap2 = new LinkedHashMap(5);
        for (String str : values) {
            if (linkedHashMap.containsKey(str)) {
                linkedHashMap2.put(str, linkedHashMap.get(str));
            }
        }
        return linkedHashMap2;
    }

    /* renamed from: b */
    public static Map m895b(List<Map<String, Object>> list, List<GroupColumn> list2) {
        if (OkConvertUtils.isNotEmpty(list2)) {
            LinkedList linkedList = new LinkedList(list2);
            Map map = (Map) list.stream().collect(Collectors.groupingBy(map2 -> {
                return map2.get(((GroupColumn) linkedList.get(0)).getNoSuffixColumn());
            }));
            linkedList.remove(0);
            Iterator it = linkedList.iterator();
            while (it.hasNext()) {
                m896a(map, (GroupColumn) it.next());
            }
            return map;
        }
        return null;
    }

    /* renamed from: a */
    public static void m896a(Map map, GroupColumn groupColumn) {
        m897a(map, groupColumn, (GroupHandler) null, (Boolean) false);
    }

    /* renamed from: a */
    public static void m897a(Map map, GroupColumn groupColumn, GroupHandler groupHandler, Boolean bool) {
        map.forEach((obj, obj2) -> {
            if (obj2 instanceof ArrayList) {
                try {
//                    map.put(obj, (Map) ((List) obj2).stream().filter(jSONObject -> {
//                        return OkConvertUtils.isNotEmpty(jSONObject.getString(c0089d.getNoSuffixColumn()));
//                    }).collect(Collectors.groupingBy(jSONObject2 -> {
//                        return jSONObject2.get(c0089d.getNoSuffixColumn());
//                    })));
                    map.put(obj, (Map) ((List) obj2).stream().filter(jSONObject -> {
                        return OkConvertUtils.isNotEmpty(((JSONObject)jSONObject).getString(groupColumn.getNoSuffixColumn()));
                    }).collect(Collectors.groupingBy(jSONObject2 -> {
                        return ((JSONObject)jSONObject2).get(groupColumn.getNoSuffixColumn());
                    })));
                    return;
                } catch (Exception e) {
                    e.printStackTrace();
                    return;
                }
            }
            m897a((Map) obj2, groupColumn, groupHandler, (Boolean) false);
        });
        if (OkConvertUtils.isNotEmpty(groupHandler) && bool.booleanValue()) {
            groupHandler.m786a(map, groupColumn);
        }
    }

    /* renamed from: c */
    public static List<Map<String, Object>> m898c(List<Map<String, Object>> list, List<GroupColumn> list2) {
        for (GroupColumn groupColumn : list2) {
            list = (List) list.stream().sorted(Comparator.comparing(map -> {
                return map.get(groupColumn.getNoSuffixColumn()).toString();
            })).collect(Collectors.toList());
        }
        return list;
    }

    /* renamed from: a */
    public static void m899a(Map map, RecursionHandler recursionHandler, JSONObject jSONObject, String str) {
        AtomicReference atomicReference = new AtomicReference(new JSONObject());
        map.forEach((_obj, obj2) -> {
            String obj = _obj.toString();
            if (obj2 instanceof ArrayList) {
                List<JSONObject> list = (List) obj2;
                String str2 = str;
                if (OkConvertUtils.isNotEmpty(str)) {
                    str2 = str + CommonConstant.UNDERSCORE;
                }
                Iterator<JSONObject> it = recursionHandler.mo741a(obj, list, jSONObject, str2 + obj).iterator();
                while (it.hasNext()) {
                    JSONObject m788a = recursionHandler.m788a(obj, it.next(), jSONObject);
                    if (OkConvertUtils.isNotEmpty(jSONObject)) {
                        m788a.putAll(jSONObject);
                    }
                }
                return;
            }
            if (OkConvertUtils.isNotEmpty(str)) {
                obj = str + CommonConstant.UNDERSCORE + obj.toString();
            }
            new LinkedList();
            atomicReference.set(recursionHandler.m787a(obj, (Map) obj2, (JSONObject) atomicReference.get()));
            m899a((Map) obj2, recursionHandler, (JSONObject) atomicReference.get(), obj);
        });
    }

    public static void main(String[] args) {
    }
}
