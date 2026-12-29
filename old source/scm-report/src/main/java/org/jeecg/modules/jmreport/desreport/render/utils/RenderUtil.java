package org.jeecg.modules.jmreport.desreport.render.utils;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import com.google.common.collect.Maps;
import java.math.BigDecimal;
import java.text.NumberFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeSet;
import java.util.concurrent.atomic.AtomicReference;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.render.handler.p022a.CellReplaceHandler;
import org.jeecg.modules.jmreport.desreport.render.handler.p022a.GroupHandler;
import org.jeecg.modules.jmreport.desreport.render.handler.p022a.RecursionHandler;
import org.jeecg.modules.jmreport.desreport.render.p021b.DynamicColumn;
import org.jeecg.modules.jmreport.desreport.render.p021b.FuncField;
import org.jeecg.modules.jmreport.desreport.render.p021b.GroupColumn;
import org.jeecg.modules.jmreport.desreport.util.PatternConst;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.util.CollectionUtils;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/utils/RenderUtil.class */
public class RenderUtil {

    /* renamed from: a */
    private static final Logger f613a = LoggerFactory.getLogger(RenderUtil.class);

    /* renamed from: a */
    public static void m818a(Map map, GroupColumn groupColumn) {
        m820a(map, groupColumn, (GroupHandler) null, (Boolean) false);
    }

    /* renamed from: a */
    private static List<JSONObject> m819a(Object obj) {
        ArrayList arrayList = (ArrayList) obj;
        boolean z = false;
        if (arrayList.size() > 0) {
            if (arrayList.get(0) instanceof Map) {
                z = true;
            }
            if (z) {
                ArrayList arrayList2 = new ArrayList();
                for (int i = 0; i < arrayList.size(); i++) {
                    arrayList2.add((JSONObject) JSON.toJSON(arrayList.get(i)));
                }
                return arrayList2;
            }
        }
        return (List) obj;
    }

    /* renamed from: a */
    public static void m820a(Map map, GroupColumn groupColumn, GroupHandler groupHandler, Boolean bool) {
        map.forEach((obj, obj2) -> {
            if (obj2 instanceof ArrayList) {
                List<JSONObject> m819a = m819a(obj2);
                try {
                    String sort = groupColumn.getSort();
                    if (OkConvertUtils.isNotEmpty(sort) && !JmConst.JSON_CELL_SORT_DEFAULT.equals(sort)) {
                        map.put(obj, (Map) m819a.stream().sorted(m825a(groupColumn)).collect(Collectors.groupingBy(jSONObject -> {
                            return jSONObject.get(groupColumn.getNoSuffixColumn());
                        }, LinkedHashMap::new, Collectors.toList())));
                    } else {
                        map.put(obj, (Map) m819a.stream().collect(Collectors.groupingBy(jSONObject2 -> {
                            return jSONObject2.get(groupColumn.getNoSuffixColumn());
                        }, LinkedHashMap::new, Collectors.toList())));
                    }
                    return;
                } catch (Exception e) {
                    e.printStackTrace();
                    return;
                }
            }
            m820a((Map) obj2, groupColumn, groupHandler, (Boolean) false);
        });
        if (OkConvertUtils.isNotEmpty(groupHandler) && bool.booleanValue()) {
            groupHandler.m785a(map, groupColumn.getNoSuffixColumn());
        }
    }

    /* renamed from: a */
    public static void m821a(List<JSONObject> list, Map map, RecursionHandler recursionHandler, JSONObject jSONObject, String str) {
        AtomicReference atomicReference = new AtomicReference(new JSONObject());
        map.forEach((obj, obj2) -> {
            if (obj2 instanceof ArrayList) {
                List<JSONObject> list2 = (List) obj2;
                String str2 = str;
                if (OkConvertUtils.isNotEmpty(str)) {
                    str2 = str + CommonConstant.UNDERSCORE;
                }
                Iterator<JSONObject> it = recursionHandler.mo741a(obj.toString(), list2, jSONObject, str2 + obj).iterator();
                while (it.hasNext()) {
                    JSONObject m788a = recursionHandler.m788a(obj.toString(), it.next(), jSONObject);
                    if (OkConvertUtils.isNotEmpty(jSONObject)) {
                        m788a.putAll(jSONObject);
                        list.add(m788a);
                    }
                }
                return;
            }
            if (OkConvertUtils.isNotEmpty(str)) {
                obj = str + CommonConstant.UNDERSCORE + obj.toString();
            }
            LinkedList linkedList = new LinkedList();
            atomicReference.set(recursionHandler.m787a(obj.toString(), (Map) obj2, (JSONObject) atomicReference.get()));
            m821a(linkedList, (Map) obj2, recursionHandler, (JSONObject) atomicReference.get(), obj.toString());
        });
    }

    /* renamed from: a */
    public static List<Map<String, Object>> m822a(List<Map<String, Object>> list, String str) {
        return (List) list.stream().sorted(Comparator.comparing(map -> {
            return map.get(str).toString();
        })).collect(Collectors.toList());
    }

    /* renamed from: a */
    public static List<Map<String, Object>> m823a(List<Map<String, Object>> list, List<GroupColumn> list2) {
        if (OkConvertUtils.isNotEmpty(list2)) {
            Comparator<Map> comparator = null;
            for (int i = 0; i < list2.size(); i++) {
                GroupColumn groupColumn = list2.get(i);
                if (OkConvertUtils.isNotEmpty(groupColumn.getSort()) && !JmConst.JSON_CELL_SORT_DEFAULT.equals(groupColumn.getSort())) {
                    Comparator<Map> m825a = m825a(groupColumn);
                    if (comparator != null) {
                        comparator = comparator.thenComparing(m825a);
                    } else {
                        comparator = m825a;
                    }
                }
            }
            if (null != comparator) {
                list.sort(comparator);
            }
        }
        return list;
    }

    /* renamed from: b */
    public static List<JSONObject> m824b(List<JSONObject> list, List<GroupColumn> list2) {
        if (OkConvertUtils.isNotEmpty(list2)) {
            LinkedList linkedList = new LinkedList();
            for (GroupColumn groupColumn : list2) {
                if (JmConst.JSON_CELL_SORT_DEFAULT.equals(groupColumn.getSort())) {
                    groupColumn.setSort("asc");
                }
                if (OkConvertUtils.isNotEmpty(groupColumn.getSort()) && !JmConst.JSON_CELL_SORT_DEFAULT.equals(groupColumn.getSort())) {
                    linkedList.add(groupColumn);
                }
            }
            if (linkedList.size() == 1) {
                list.sort(m825a((GroupColumn) linkedList.get(0)));
            }
            if (linkedList.size() == 2) {
                list.sort(m825a((GroupColumn) linkedList.get(0)).thenComparing(m825a((GroupColumn) linkedList.get(1))));
            }
            if (linkedList.size() == 3) {
                Comparator<Map> m825a = m825a((GroupColumn) linkedList.get(0));
                Comparator<Map> m825a2 = m825a((GroupColumn) linkedList.get(1));
                list.sort(m825a.thenComparing(m825a2).thenComparing(m825a((GroupColumn) linkedList.get(2))));
            }
            if (linkedList.size() == 4) {
                Comparator<Map> m825a3 = m825a((GroupColumn) linkedList.get(0));
                Comparator<Map> m825a4 = m825a((GroupColumn) linkedList.get(1));
                Comparator<Map> m825a5 = m825a((GroupColumn) linkedList.get(2));
                list.sort(m825a3.thenComparing(m825a4).thenComparing(m825a5).thenComparing(m825a((GroupColumn) linkedList.get(3))));
            }
            if (linkedList.size() == 5) {
                Comparator<Map> m825a6 = m825a((GroupColumn) linkedList.get(0));
                Comparator<Map> m825a7 = m825a((GroupColumn) linkedList.get(1));
                Comparator<Map> m825a8 = m825a((GroupColumn) linkedList.get(2));
                Comparator<Map> m825a9 = m825a((GroupColumn) linkedList.get(3));
                list.sort(m825a6.thenComparing(m825a7).thenComparing(m825a8).thenComparing(m825a9).thenComparing(m825a((GroupColumn) linkedList.get(4))));
            }
        }
        return list;
    }

    /* renamed from: a */
    private static Comparator<Map> m825a(GroupColumn groupColumn) {
        Comparator<Map> m826a;
        if (OkConvertUtils.isNotEmpty(groupColumn.getTextOrders())) {
            m826a = Comparator.comparingInt(map -> {
                return Arrays.asList(groupColumn.getTextOrders().split(JmConst.JSON_CELL_TXT_SORT_SUFFIX)).indexOf(map.get(groupColumn.getNoSuffixColumn()).toString());
            });
        } else {
            m826a = m826a(groupColumn.getNoSuffixColumn(), groupColumn.getWidgetType());
        }
        if ("desc".equals(groupColumn.getSort())) {
            m826a = m826a.reversed();
        }
        return m826a;
    }

    /* renamed from: a */
    public static Comparator<Map> m826a(String str, String str2) {
        return (map, map2) -> {
            Object orDefault = map.getOrDefault(str, JmConst.STRING_EMPTY);
            Object orDefault2 = map2.getOrDefault(str, JmConst.STRING_EMPTY);
            if (OkConvertUtils.isEmpty(orDefault) || OkConvertUtils.isEmpty(orDefault2)) {
                return orDefault.toString().compareTo(orDefault2.toString());
            }
            if (OkConvertUtils.isNotEmpty(str2) && "number".equals(str2)) {
                return new BigDecimal(orDefault.toString()).compareTo(new BigDecimal(orDefault2.toString()));
            }
            if ((orDefault instanceof Integer) && (orDefault2 instanceof Integer)) {
                return ((Integer) orDefault).compareTo((Integer) orDefault2);
            }
            if ((orDefault instanceof Double) && (orDefault2 instanceof Double)) {
                return new BigDecimal(orDefault.toString()).compareTo(new BigDecimal(orDefault2.toString()));
            }
            if ((orDefault instanceof BigDecimal) && (orDefault2 instanceof BigDecimal)) {
                return ((BigDecimal) orDefault).compareTo((BigDecimal) orDefault2);
            }
            return orDefault.toString().compareTo(orDefault2.toString());
        };
    }

    /* renamed from: b */
    public static List<JSONObject> m827b(List<JSONObject> list, String str) {
        return (List) list.stream().sorted(Comparator.comparing(jSONObject -> {
            return jSONObject.get(str).toString();
        })).collect(Collectors.toList());
    }

    /* renamed from: c */
    public static <E> void m828c(List<E> list, List<GroupColumn> list2) {
        final LinkedList linkedList = new LinkedList();
        if (OkConvertUtils.isNotEmpty(list2)) {
            for (GroupColumn groupColumn : list2) {
                if (OkConvertUtils.isNotEmpty(groupColumn.getSort()) && !JmConst.JSON_CELL_SORT_DEFAULT.equals(groupColumn.getSort())) {
                    linkedList.add(groupColumn);
                }
            }
        }
        Collections.sort(list, new Comparator<E>() { // from class: org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil.1
            @Override // java.util.Comparator
            public int compare(E a, E b) {
                int i = 0;
                for (int i2 = 0; i2 < linkedList.size(); i2++) {
                    try {
                        i = RenderUtil.m830b(((GroupColumn) linkedList.get(i2)).getNoSuffixColumn(), "asc".equals(((GroupColumn) linkedList.get(i2)).getSort()), a, b);
                        if (0 != i) {
                            break;
                        }
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                }
                return i;
            }
        });
    }

    /* renamed from: a */
    public static <E> void m829a(List<E> list, final GroupColumn groupColumn) {
        if (OkConvertUtils.isNotEmpty(groupColumn) && !JmConst.JSON_CELL_SORT_DEFAULT.equals(groupColumn.getSort())) {
            Collections.sort(list, new Comparator<E>() { // from class: org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil.2
                @Override // java.util.Comparator
                public int compare(E a, E b) {
                    int i = 0;
                    try {
//                        i = RenderUtil.m830b(C0089d.this.getNoSuffixColumn(), "asc".equals(C0089d.this.getSort()), a, b);
                        i = RenderUtil.m830b(groupColumn.getNoSuffixColumn(), "asc".equals(groupColumn.getSort()), a, b);
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                    return i;
                }
            });
        }
    }

    /* JADX INFO: Access modifiers changed from: private */
    /* renamed from: b */
    public static <E> int m830b(String str, boolean z, E e, E e2) throws Exception {
        int compareTo;
        Object m831a = m831a(e, str);
        Object m831a2 = m831a(e2, str);
        String obj = m831a.toString();
        String obj2 = m831a2.toString();
        if ((m831a instanceof Number) && (m831a2 instanceof Number)) {
            int max = Math.max(obj.length(), obj2.length());
            obj = m832a((Number) m831a, max);
            obj2 = m832a((Number) m831a2, max);
        } else if ((m831a instanceof Date) && (m831a2 instanceof Date)) {
            long time = ((Date) m831a).getTime();
            long time2 = ((Date) m831a2).getTime();
            int length = Long.toString(Math.max(time, time2)).length();
            obj = m832a(Long.valueOf(time), length);
            obj2 = m832a(Long.valueOf(time2), length);
        }
        if (z) {
            compareTo = obj.compareTo(obj2);
        } else {
            compareTo = obj2.compareTo(obj);
        }
        return compareTo;
    }

    /* renamed from: a */
    public static Object m831a(Object obj, String str) throws Exception {
        if (obj instanceof JSONObject) {
            return ((JSONObject) obj).get(str);
        }
        return obj;
    }

    /* renamed from: a */
    public static String m832a(Number number, int i) {
        NumberFormat numberFormat = NumberFormat.getInstance();
        numberFormat.setGroupingUsed(false);
        numberFormat.setMaximumIntegerDigits(i);
        numberFormat.setMinimumIntegerDigits(i);
        return numberFormat.format(number);
    }

    /* renamed from: c */
    public static Map m833c(List<Map<String, Object>> list, String str) {
        return (Map) list.stream().filter(map -> {
            return OkConvertUtils.isNotEmpty(map.get(str));
        }).collect(Collectors.groupingBy(map2 -> {
            return map2.get(str);
        }, LinkedHashMap::new, Collectors.toList()));
    }

    /* renamed from: a */
    public static <K extends Comparable<? super K>, V> Map<K, V> m834a(Map<K, V> map, boolean z) {
        LinkedHashMap newLinkedHashMap = Maps.newLinkedHashMap();
        if (z) {
//            map.entrySet().stream().sorted(Map.Entry.comparingByKey().reversed()).forEachOrdered(entry -> {
//                newLinkedHashMap.put(entry.getKey(), entry.getValue());
//            });
            map.entrySet().stream().sorted((Map.Entry.<K, V>comparingByKey()).reversed()).forEachOrdered(entry -> {
                        newLinkedHashMap.put(entry.getKey(), entry.getValue());
                    });
        } else {
            map.entrySet().stream().sorted(Map.Entry.comparingByKey()).forEachOrdered(entry2 -> {
                newLinkedHashMap.put(entry2.getKey(), entry2.getValue());
            });
        }
        return newLinkedHashMap;
    }

    /* renamed from: b */
    public static <K, V extends Comparable<? super V>> Map<K, V> m835b(Map<K, V> map, boolean z) {
        LinkedHashMap newLinkedHashMap = Maps.newLinkedHashMap();
        if (z) {
//            map.entrySet().stream().sorted(Map.Entry.comparingByValue().reversed()).forEachOrdered(entry -> {
//            });
            map.entrySet().stream().sorted(Map.Entry.<K, V>comparingByValue().reversed()).forEachOrdered(entry -> {
                    });
        } else {
            map.entrySet().stream().sorted(Map.Entry.comparingByValue()).forEachOrdered(entry2 -> {
            });
        }
        return newLinkedHashMap;
    }

    /* renamed from: a */
    public void m836a(List<Map> list, Map map, String str) {
        map.forEach((obj, obj2) -> {
            if (obj2 instanceof ArrayList) {
                HashMap hashMap = new HashMap(5);
                hashMap.put(obj.toString(), Integer.valueOf(((List) obj2).size()));
                list.add(hashMap);
                return;
            }
            m836a((List<Map>) list, (Map) obj2, str);
        });
    }

    /* renamed from: a */
    public static List<GroupColumn> m837a(JSONObject jSONObject) {
        ArrayList arrayList = new ArrayList();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = m866q(jSONObject2).entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                String string = jSONObject3.getString("text");
                String string2 = jSONObject3.getString("funcname");
                String string3 = jSONObject3.getString("textOrders");
                String string4 = jSONObject3.getString(JmConst.JSON_CELL_SUBTOTAL_TEXT);
                String string5 = OkConvertUtils.getString(jSONObject3.getString(JmConst.JSON_CELL_SORT), "asc");
                if (OkConvertUtils.isNotEmpty(string)) {
                    String m802a = RegexMatches.m802a(string, 2);
                    if (OkConvertUtils.isNotEmpty(m802a) && m802a.indexOf(ExpConstant.GROUP) > -1) {
                        String replace = RegexMatches.m809c(m802a, 2).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                        if (OkConvertUtils.isNotEmpty(replace)) {
                            GroupColumn groupColumn = new GroupColumn();
                            groupColumn.setFuncName(string2);
                            groupColumn.setColumn(replace);
                            groupColumn.setDirection(JmConst.JSON_DIRECTION_UP);
                            groupColumn.setSort(string5);
                            groupColumn.setTextOrders(string3);
                            groupColumn.setTotalText(string4);
                            arrayList.add(groupColumn);
                        }
                    } else if (OkConvertUtils.isNotEmpty(arrayList) && OkConvertUtils.isEmpty(((GroupColumn) arrayList.get(arrayList.size() - 1)).getTotalField())) {
                        ((GroupColumn) arrayList.get(arrayList.size() - 1)).setTotalField(m802a);
                    }
                }
            }
        }
        Collections.reverse(arrayList);
        return arrayList;
    }

    /* renamed from: b */
    public static List<String> m838b(JSONObject jSONObject) {
        ArrayList arrayList = new ArrayList();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                String string = ((JSONObject) ((Map.Entry) it.next()).getValue()).getString("text");
                if (OkConvertUtils.isNotEmpty(string)) {
                    String m802a = RegexMatches.m802a(string, 2);
                    if (OkConvertUtils.isNotEmpty(m802a)) {
                        boolean z = m802a.indexOf(ExpConstant.GROUP) > -1;
                        boolean z2 = m802a.indexOf(ExpConstant.GROUP_RIGHT) > -1;
                        if (z || z2) {
                            String replace = RegexMatches.m809c(m802a, 2).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                            if (OkConvertUtils.isNotEmpty(replace)) {
                                arrayList.add(replace);
                            }
                        }
                    }
                }
            }
        }
        Collections.reverse(arrayList);
        return arrayList;
    }

    /* renamed from: c */
    public static GroupColumn m839c(JSONObject jSONObject) {
        GroupColumn groupColumn = null;
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("text");
                    String string2 = OkConvertUtils.getString(jSONObject3.getString(JmConst.JSON_CELL_SORT), "asc");
                    if (OkConvertUtils.isNotEmpty(string)) {
                        String m802a = RegexMatches.m802a(string, 2);
                        if (OkConvertUtils.isNotEmpty(m802a) && m802a.indexOf(ExpConstant.GROUP_RIGHT) > -1) {
                            String substring = string.substring(string.lastIndexOf("}") + 1);
                            groupColumn = new GroupColumn();
                            groupColumn.setColumn(RegexMatches.m809c(m802a, 2).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY));
                            groupColumn.setSort(string2);
                            groupColumn.setSuffixText(substring);
                            groupColumn.setDirection("right");
                        }
                    }
                }
            }
        }
        return groupColumn;
    }

    /* renamed from: d */
    public static Integer m840d(JSONObject jSONObject) {
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        Integer num = 0;
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("text");
                    if (OkConvertUtils.isNotEmpty(string) && OkConvertUtils.isNotEmpty(string) && string.indexOf(ExpConstant.HASH_PLACEHOLDER) > -1) {
                        num = Integer.valueOf(num.intValue() + 1);
                    }
                }
            }
        }
        return num;
    }

    /* renamed from: e */
    public static List<GroupColumn> m841e(JSONObject jSONObject) {
        ArrayList arrayList = new ArrayList();
        Iterator it = jSONObject.entrySet().iterator();
        while (it.hasNext()) {
            if (((Map.Entry) it.next()).getValue() instanceof JSONObject) {
                GroupColumn m839c = m839c(jSONObject);
                if (OkConvertUtils.isNotEmpty(m839c)) {
                    arrayList.add(m839c);
                }
            }
        }
        return arrayList;
    }

    /* renamed from: f */
    public static Integer m842f(JSONObject jSONObject) {
        Iterator it = jSONObject.entrySet().iterator();
        while (it.hasNext()) {
            Object value = ((Map.Entry) it.next()).getValue();
            if (value instanceof JSONObject) {
                Integer m840d = m840d((JSONObject) value);
                if (m840d.intValue() > 0) {
                    return m840d;
                }
            }
        }
        return 0;
    }

    /* renamed from: g */
    public static String m843g(JSONObject jSONObject) {
        String str = JmConst.STRING_EMPTY;
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3) && OkConvertUtils.isNotEmpty(jSONObject3.getString(JmConst.JSON_AGGREGATE))) {
                    String string = jSONObject3.getString("text");
                    if (OkConvertUtils.isNotEmpty(string)) {
                        str = string;
                    }
                }
            }
        }
        return str;
    }

    /* renamed from: h */
    public static List<String> m844h(JSONObject jSONObject) {
        ArrayList arrayList = new ArrayList();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString(JmConst.JSON_CELL_SUBTOTAL);
                    if (OkConvertUtils.isNotEmpty(string) && JmConst.JSON_GROUP_FIELD.equals(string)) {
                        String string2 = jSONObject3.getString("text");
                        if (OkConvertUtils.isNotEmpty(string2)) {
                            String m802a = RegexMatches.m802a(string2, 2);
                            if (OkConvertUtils.isNotEmpty(m802a)) {
                                boolean z = m802a.indexOf(ExpConstant.GROUP) > -1;
                                boolean z2 = m802a.indexOf(ExpConstant.GROUP_RIGHT) > -1;
                                if (z || z2) {
                                    arrayList.add(RegexMatches.m809c(m802a, 2).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY));
                                }
                            }
                        }
                    }
                }
            }
        }
        return arrayList;
    }

    /* renamed from: i */
    public static List<FuncField> m845i(JSONObject jSONObject) {
        ArrayList arrayList = new ArrayList();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("funcname");
                    Integer valueOf = Integer.valueOf(OkConvertUtils.getInt(jSONObject3.getString("decimalPlaces"), 2));
                    if (OkConvertUtils.isNotEmpty(string)) {
                        FuncField funcField = new FuncField();
                        funcField.setFuncName(string);
                        funcField.setDecimalPlaces(valueOf);
                        String string2 = jSONObject3.getString("text");
                        if (OkConvertUtils.isNotEmpty(string2)) {
                            String m802a = RegexMatches.m802a(string2, 2);
                            if (OkConvertUtils.isNotEmpty(m802a) && m802a.indexOf(ExpConstant.DYNAMIC) > -1) {
                                String replace = RegexMatches.m809c(m802a, 2).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                                funcField.setFieldName(replace);
                                if (OkConvertUtils.isNotEmpty(replace)) {
                                    arrayList.add(funcField);
                                }
                            }
                        }
                    }
                }
            }
        }
        return arrayList;
    }

    /* renamed from: j */
    public static List<FuncField> m846j(JSONObject jSONObject) {
        ArrayList arrayList = new ArrayList();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("funcname");
                    Integer valueOf = Integer.valueOf(OkConvertUtils.getInt(jSONObject3.getString("decimalPlaces"), 2));
                    if (OkConvertUtils.isNotEmpty(string)) {
                        FuncField funcField = new FuncField();
                        funcField.setFuncName(string);
                        funcField.setDecimalPlaces(valueOf);
                        String string2 = jSONObject3.getString("text");
                        if (OkConvertUtils.isNotEmpty(string2)) {
                            String m802a = RegexMatches.m802a(string2, 2);
                            funcField.setFieldName(m802a);
                            if (OkConvertUtils.isNotEmpty(m802a)) {
                                arrayList.add(funcField);
                            }
                        }
                    }
                }
            }
        }
        return arrayList;
    }

    /* renamed from: k */
    public static List<JSONObject> m847k(JSONObject jSONObject) {
        ArrayList arrayList = new ArrayList();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("text");
                    if (OkConvertUtils.isNotEmpty(string)) {
                        String m802a = RegexMatches.m802a(string, 2);
                        if (OkConvertUtils.isNotEmpty(m802a)) {
                            boolean z = m802a.indexOf(ExpConstant.GROUP) > -1;
                            boolean z2 = m802a.indexOf(ExpConstant.GROUP_RIGHT) > -1;
                            if (z || z2) {
                                if (OkConvertUtils.isNotEmpty(RegexMatches.m809c(m802a, 2).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY))) {
                                    arrayList.add(jSONObject3);
                                }
                            }
                        }
                    }
                }
            }
        }
        return arrayList;
    }

    /* renamed from: l */
    public static List<DynamicColumn> m848l(JSONObject jSONObject) {
        ArrayList arrayList = new ArrayList();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("text");
                    String string2 = jSONObject3.getString(JmConst.CELL_DISPLAY);
                    if (OkConvertUtils.isNotEmpty(string)) {
                        String m802a = RegexMatches.m802a(string, 2);
                        if (OkConvertUtils.isNotEmpty(m802a) && m802a.indexOf(ExpConstant.DYNAMIC) > -1) {
                            String replace = RegexMatches.m809c(m802a, 2).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                            if (OkConvertUtils.isNotEmpty(replace)) {
                                DynamicColumn dynamicColumn = new DynamicColumn();
                                dynamicColumn.setName(replace);
                                dynamicColumn.setStyle(string2);
                                arrayList.add(dynamicColumn);
                            }
                        }
                        if (OkConvertUtils.isNotEmpty(m802a) && m860a(m802a, ExpConstant.SCRIPT_FUNCTIONS).booleanValue()) {
                            DynamicColumn dynamicColumn2 = new DynamicColumn();
                            dynamicColumn2.setName(m802a);
                            dynamicColumn2.setStyle(string2);
                            arrayList.add(dynamicColumn2);
                        }
                    }
                }
            }
        }
        Collections.reverse(arrayList);
        return arrayList;
    }

    /* renamed from: m */
    public static List<JSONObject> m849m(JSONObject jSONObject) {
        LinkedList linkedList = new LinkedList();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("text");
                    if (OkConvertUtils.isNotEmpty(string)) {
                        String m802a = RegexMatches.m802a(string, 2);
                        if (OkConvertUtils.isNotEmpty(m802a)) {
                            boolean z = m802a.indexOf(ExpConstant.DYNAMIC) > -1;
                            boolean booleanValue = m860a(m802a, ExpConstant.SCRIPT_FUNCTIONS).booleanValue();
                            if (z || booleanValue) {
                                if (OkConvertUtils.isNotEmpty(RegexMatches.m809c(m802a, 2).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY))) {
                                    linkedList.add(jSONObject3);
                                }
                            }
                        }
                    }
                }
            }
        }
        return linkedList;
    }

    /* renamed from: n */
    public static Integer[] m850n(JSONObject jSONObject) {
        LinkedList linkedList = new LinkedList();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 != null) {
            jSONObject2.forEach((str, obj) -> {
                JSONObject jSONObject3 = (JSONObject) obj;
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("text");
                    if (OkConvertUtils.isNotEmpty(string)) {
                        String m802a = RegexMatches.m802a(string, 2);
                        if (OkConvertUtils.isNotEmpty(m802a)) {
                            if (m802a.indexOf(ExpConstant.DYNAMIC) > -1 || m860a(m802a, ExpConstant.SCRIPT_FUNCTIONS).booleanValue()) {
                                linkedList.add(Integer.valueOf(str));
                            }
                        }
                    }
                }
            });
        }
        Integer[] numArr = {0, 0};
        if (OkConvertUtils.isNotEmpty(linkedList)) {
            Collections.sort(linkedList);
            numArr = new Integer[]{(Integer) linkedList.get(0), (Integer) linkedList.get(linkedList.size() - 1)};
        }
        return numArr;
    }

    /* renamed from: d */
    public static Map m851d(List<Map<String, Object>> list, List<GroupColumn> list2) {
        if (OkConvertUtils.isNotEmpty(list2)) {
            Map map = (Map) list.stream().collect(Collectors.groupingBy(map2 -> {
                return map2.get(((GroupColumn) list2.get(0)).getNoSuffixColumn());
            }, LinkedHashMap::new, Collectors.toList()));
            list2.remove(0);
            Iterator<GroupColumn> it = list2.iterator();
            while (it.hasNext()) {
                m818a(map, it.next());
            }
            return map;
        }
        return null;
    }

    /* renamed from: a */
    public static JSONArray m852a(Map<String, JSONObject> map) {
        JSONArray jSONArray = new JSONArray();
        if (OkConvertUtils.isNotEmpty(map)) {
            Iterator<Map.Entry<String, JSONObject>> it = map.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject value = it.next().getValue();
                Object obj = value.get(JmConst.JSON_MERGE);
                if (OkConvertUtils.isNotEmpty(obj) && !Boolean.valueOf(obj instanceof JSONArray).booleanValue()) {
                    Integer[] numArr = (Integer[]) obj;
                    String string = value.getString(JmConst.JSON_CELL_INDEX);
                    String string2 = value.getString(JmConst.JSON_ROW_INDEX);
                    if (OkConvertUtils.isNotEmpty(numArr)) {
                        Integer valueOf = Integer.valueOf(Integer.parseInt(string2) + numArr[0].intValue());
                        char parseInt = (char) Integer.parseInt(Integer.valueOf(Integer.parseInt(numArr[1].toString()) + 65 + Integer.parseInt(string)).toString());
                        jSONArray.add(String.valueOf(parseInt) + string2 + ":" + String.valueOf(parseInt) + valueOf);
                    }
                }
            }
        }
        return jSONArray;
    }

    /* renamed from: b */
    public static JSONArray m853b(Map<String, JSONObject> map) {
        JSONArray jSONArray = new JSONArray();
        if (OkConvertUtils.isNotEmpty(map)) {
            for (Map.Entry<String, JSONObject> entry : map.entrySet()) {
                String key = entry.getKey();
                JSONObject value = entry.getValue();
                JSONArray jSONArray2 = (JSONArray) value.get(JmConst.JSON_MERGE);
                String string = value.getString(JmConst.JSON_ROW_INDEX);
                if (OkConvertUtils.isNotEmpty(jSONArray2) && OkConvertUtils.isNotEmpty(string)) {
                    Integer integer = jSONArray2.getInteger(1);
                    Integer valueOf = Integer.valueOf(Integer.parseInt(key.toString()) + 1);
                    Integer valueOf2 = Integer.valueOf(valueOf.intValue() + Integer.parseInt(integer.toString()));
                    Integer valueOf3 = Integer.valueOf(Integer.parseInt(string) + 1);
                    jSONArray.add(ExcelColumn.m794a(valueOf) + valueOf3 + ":" + ExcelColumn.m794a(valueOf2) + valueOf3);
                }
            }
        }
        return jSONArray;
    }

    /* renamed from: a */
    public static void m854a(JSONObject jSONObject, Integer num) {
        String string = jSONObject.getString("text");
        Set<String> m807c = RegexMatches.m807c(string);
        if (OkConvertUtils.isNotEmpty(m807c)) {
            for (String str : m807c) {
                if (OkConvertUtils.isEmpty(str)) {
                    break;
                }
                Integer valueOf = Integer.valueOf(ExcelColumn.m793a(str, str.length()));
                string = string.replaceAll("(?<=\\([^()]{0,10})" + str + "(?=[^()]*\\))", ExcelColumn.m794a(Integer.valueOf(valueOf.intValue() + (num.intValue() - valueOf.intValue()) + 1)));
            }
        }
        jSONObject.put("text", string);
    }

    /* renamed from: a */
    public static JSONObject m855a(JSONObject jSONObject, CellReplaceHandler cellReplaceHandler, String... strArr) {
        return m856a(jSONObject, (Boolean) false, cellReplaceHandler, strArr);
    }

    /* renamed from: a */
    public static JSONObject m856a(JSONObject jSONObject, Boolean bool, CellReplaceHandler cellReplaceHandler, String... strArr) {
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("text");
                    if (OkConvertUtils.isNotEmpty(string)) {
                        for (String str : strArr) {
                            Boolean valueOf = Boolean.valueOf(string.indexOf(str) != -1);
                            if (bool.booleanValue()) {
                                valueOf = Boolean.valueOf(string.toUpperCase().indexOf(str) != -1);
                            }
                            if (valueOf.booleanValue()) {
                                jSONObject3.put("text", cellReplaceHandler.handler(jSONObject, string));
                                ReportUtil.m914a(jSONObject3, string);
                            }
                        }
                    }
                }
            }
        }
        return jSONObject;
    }

    /* renamed from: a */
    public static JSONObject m857a(JSONObject jSONObject, Boolean bool, CellReplaceHandler cellReplaceHandler) {
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("text");
                    if (OkConvertUtils.isNotEmpty(string) && string.contains(ExpConstant.DOUBLE_COLON)) {
                        jSONObject3.put("text", cellReplaceHandler.handler(jSONObject, string));
                    }
                }
            }
        }
        return jSONObject;
    }

    /* renamed from: b */
    public static JSONObject m858b(JSONObject jSONObject, CellReplaceHandler cellReplaceHandler, String... strArr) {
        Iterator it = jSONObject.entrySet().iterator();
        while (it.hasNext()) {
            Object value = ((Map.Entry) it.next()).getValue();
            if (value instanceof JSONObject) {
                m855a((JSONObject) value, cellReplaceHandler, strArr);
            }
        }
        return jSONObject;
    }

    /* renamed from: a */
    public static Boolean m859a(JSONObject jSONObject, String... strArr) {
        Boolean bool = false;
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                String string = ((JSONObject) ((Map.Entry) it.next()).getValue()).getString("text");
                if (OkConvertUtils.isNotEmpty(string)) {
                    for (String str : strArr) {
                        if (string.indexOf(str) != -1) {
                            bool = true;
                        }
                    }
                }
            }
        }
        return bool;
    }

    /* renamed from: a */
    public static Boolean m860a(String str, String... strArr) {
        if (OkConvertUtils.isNotEmpty(str)) {
            for (String str2 : strArr) {
                if (str.indexOf(str2) != -1) {
                    return true;
                }
            }
        }
        return false;
    }

    /* renamed from: a */
    public static Boolean m861a(JSONObject jSONObject, String[] strArr, String[] strArr2) {
        Boolean bool = false;
        Boolean bool2 = true;
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3) && OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("text");
                    if (OkConvertUtils.isNotEmpty(string)) {
                        for (String str : strArr) {
                            if (string.indexOf(str) != -1) {
                                bool = true;
                            }
                        }
                        for (String str2 : strArr2) {
                            if (string.indexOf(str2) != -1) {
                                bool2 = false;
                            }
                        }
                    }
                }
            }
        }
        return Boolean.valueOf(bool.booleanValue() && bool2.booleanValue());
    }

    /* renamed from: b */
    public static Boolean m862b(JSONObject jSONObject, String... strArr) {
        Boolean bool = true;
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3)) {
                    String string = jSONObject3.getString("text");
                    if (OkConvertUtils.isNotEmpty(string)) {
                        for (String str : strArr) {
                            if (string.indexOf(str) != -1) {
                                bool = false;
                            }
                        }
                    }
                }
            }
        }
        return bool;
    }

    /* renamed from: b */
    public static Boolean m863b(String str, String... strArr) {
        Boolean bool = true;
        if (OkConvertUtils.isNotEmpty(str)) {
            for (String str2 : strArr) {
                if (str.indexOf(str2) != -1) {
                    bool = false;
                }
            }
        }
        return bool;
    }

    /* renamed from: o */
    public static String m864o(JSONObject jSONObject) {
        Iterator it = jSONObject.entrySet().iterator();
        while (it.hasNext()) {
            JSONObject jSONObject2 = (JSONObject) ((Map.Entry) it.next()).getValue();
            String string = jSONObject2.getString(JmConst.JSON_AGGREGATE);
            String string2 = jSONObject2.getString(JmConst.JSON_DIRECTION);
            String string3 = jSONObject2.getString("text");
            if (OkConvertUtils.isNotEmpty(string) && "eachTitle".equals(string)) {
                return string3;
            }
            if (OkConvertUtils.isNotEmpty(string2) && "right".equals(string2)) {
                return string3;
            }
        }
        return null;
    }

    /* renamed from: p */
    public static JSONObject m865p(JSONObject jSONObject) {
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        Iterator it = jSONObject2.entrySet().iterator();
        while (it.hasNext()) {
            JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
            String string = jSONObject3.getString(JmConst.JSON_DIRECTION);
            jSONObject3.getString("text");
            if (OkConvertUtils.isNotEmpty(string) && "right".equals(string)) {
                return null;
            }
        }
        return jSONObject2;
    }

    public static void main(String[] args) {
//        List list = (List) JSONArray.parse("[{\"test\":2,\"test2\":6,\"name\":\"郑州\"},{\"test\":1,\"test2\":9,\"name\":\"北京\"},{\"test\":3,\"test2\":1,\"name\":\"上海1\"},{\"test\":3,\"test2\":3,\"name\":\"上海2\"},{\"test\":3,\"test2\":2,\"name\":\"上海3\"}]");
//        Comparator comparing = Comparator.comparing(map -> {
//            return map.get(JmConst.TEST_CODE).toString();
//        });
//        Comparator comparing2 = Comparator.comparing(map2 -> {
//            return map2.get("test2").toString();
//        });
//        list.sort(comparing);
//        list.sort(comparing2);
//        System.out.println(JmConst.STRING_EMPTY);
//        Matcher matcher = Pattern.compile("[ _`~!@#$%^&*()+=|{}':;',\\[\\].·<>/?~！@#￥%……&*（）——+|{}【】‘；：”“’。，、？]|\n|\r|\t").matcher("dsfsdfsfd@sdfsfsdf#");
//        matcher.find();
//        matcher.replaceAll(JmConst.STRING_EMPTY).trim();
//        Integer.parseInt("33.56");
    }

    /* renamed from: q */
    public static JSONObject m866q(JSONObject jSONObject) {
        Set keySet = jSONObject.keySet();
        TreeSet treeSet = new TreeSet(new Comparator<Integer>() { // from class: org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil.3
            @Override // java.util.Comparator
            /* renamed from: a, reason: merged with bridge method [inline-methods] */
            public int compare(Integer num, Integer num2) {
                return num.compareTo(num2);
            }
        });
        Iterator it = keySet.iterator();
        while (it.hasNext()) {
            try {
                Integer valueOf = Integer.valueOf(Integer.parseInt((String) it.next()));
                if (valueOf != null) {
                    treeSet.add(valueOf);
                }
            } catch (Exception e) {
                f613a.error(e.getMessage(), e);
            }
        }
        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        Iterator it2 = treeSet.iterator();
        while (it2.hasNext()) {
            String num = ((Integer) it2.next()).toString();
            jSONObject2.put(num, jSONObject.get(num));
        }
        return jSONObject2;
    }

    /* renamed from: a */
    public static void m867a(RenderInfo renderInfo, Integer[] numArr, int i) {
        JSONObject jSONObject = renderInfo.getReport().getJsonStrJson().getJSONObject(JmConst.JSON_CELL_HIDDEN);
        if (OkConvertUtils.isNotEmpty(jSONObject) && jSONObject.containsKey(JmConst.JSON_COLS)) {
            int intValue = (numArr[1].intValue() - numArr[0].intValue()) + 1;
            int i2 = i * intValue;
            JSONArray jSONArray = jSONObject.getJSONArray(JmConst.JSON_COLS);
            JSONArray jSONArray2 = new JSONArray();
            if (null != jSONArray && !jSONArray.isEmpty()) {
                for (int i3 = 0; i3 < jSONArray.size(); i3++) {
                    Object obj = jSONArray.get(i3);
                    if (!OkConvertUtils.isEmpty(obj) && obj.toString().contains(":")) {
                        String[] split = obj.toString().split(":");
                        int parseInt = Integer.parseInt(split[0]);
                        int parseInt2 = Integer.parseInt(split[1]);
                        if (parseInt > numArr[1].intValue()) {
                            jSONArray2.add((parseInt + i2) + ":" + (parseInt2 + i2));
                        } else if (parseInt2 < numArr[0].intValue()) {
                            jSONArray2.add(obj);
                        } else {
                            ArrayList arrayList = new ArrayList();
                            int i4 = parseInt;
                            while (i4 <= parseInt2) {
                                if (i4 >= numArr[0].intValue()) {
                                    if (i4 > numArr[1].intValue()) {
                                        i4 += i2;
                                    } else {
                                        for (int i5 = 1; i5 <= i; i5++) {
                                            arrayList.add(Integer.valueOf(i4 + (intValue * i5)));
                                        }
                                    }
                                    arrayList.add(Integer.valueOf(i4));
                                }
                                i4++;
                            }
                            jSONArray2.addAll(m868a((List<Integer>) arrayList));
                        }
                    }
                }
                jSONObject.put(JmConst.JSON_COLS, jSONArray2);
            }
        }
    }

    /* renamed from: a */
    private static List<String> m868a(List<Integer> list) {
        int i;
        ArrayList arrayList = new ArrayList();
        Collections.sort(list);
        int intValue = list.get(0).intValue();
        int i2 = intValue;
        for (int i3 = 1; i3 < list.size(); i3++) {
            if (list.get(i3).intValue() == i2 + 1) {
                i = list.get(i3).intValue();
            } else {
                arrayList.add(intValue + ":" + i2);
                intValue = list.get(i3).intValue();
                i = intValue;
            }
            i2 = i;
        }
        arrayList.add(intValue + ":" + i2);
        return arrayList;
    }

    /* renamed from: r */
    public static Map<String, String> m869r(JSONObject jSONObject) {
        HashMap hashMap = new HashMap();
        StringBuilder sb = new StringBuilder();
        StringBuilder sb2 = new StringBuilder();
        StringBuilder sb3 = new StringBuilder();
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
        if (jSONObject2 instanceof JSONObject) {
            Iterator it = jSONObject2.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject3 = (JSONObject) ((Map.Entry) it.next()).getValue();
                if (OkConvertUtils.isNotEmpty(jSONObject3) && jSONObject3.containsKey("text")) {
                    String string = jSONObject3.getString("text");
                    String str = JmConst.STRING_EMPTY;
                    Matcher matcher = PatternConst.f682o.matcher(string);
                    if (matcher.find()) {
                        str = matcher.group(1);
                    }
                    if (OkConvertUtils.isEmpty(str) && !string.contains("group")) {
                        Matcher matcher2 = PatternConst.f683p.matcher(string);
                        if (matcher2.find()) {
                            str = matcher2.group(1);
                        }
                    }
                    if (jSONObject3.containsKey(JmConst.JSON_CELL_FILTER_EMPTY_VALUE) && jSONObject3.getBoolean(JmConst.JSON_CELL_FILTER_EMPTY_VALUE).booleanValue()) {
                        sb2.append(str).append(JmConst.COMMA);
                    }
                    if (jSONObject3.containsKey(JmConst.JSON_CELL_FILTER_NEGATIVE) && jSONObject3.getBoolean(JmConst.JSON_CELL_FILTER_NEGATIVE).booleanValue()) {
                        sb3.append(str).append(JmConst.COMMA);
                    }
                    if (jSONObject3.containsKey(JmConst.JSON_CELL_NO_CALCULATE) && jSONObject3.getBoolean(JmConst.JSON_CELL_NO_CALCULATE).booleanValue()) {
                        sb.append(str).append(JmConst.COMMA);
                    }
                }
            }
        }
        hashMap.put(JmConst.JSON_CELL_NO_CALCULATE, sb.toString());
        hashMap.put(JmConst.JSON_CELL_FILTER_EMPTY_VALUE, sb2.toString());
        hashMap.put(JmConst.JSON_CELL_FILTER_NEGATIVE, sb3.toString());
        return hashMap;
    }

    /* renamed from: b */
    public static List<Map<String, Object>> m870b(List<Map<String, Object>> list, Map<String, String> map, String str) {
        ArrayList arrayList = new ArrayList();
        if (!CollectionUtils.isEmpty(map)) {
            String str2 = map.get(JmConst.JSON_CELL_NO_CALCULATE);
            String str3 = map.get(JmConst.JSON_CELL_FILTER_EMPTY_VALUE);
            String str4 = map.get(JmConst.JSON_CELL_FILTER_NEGATIVE);
            for (Map<String, Object> map2 : list) {
                Object obj = map2.get(str);
                String str5 = str.split(CommonConstant.UNDERSCORE)[0];
                if (!OkConvertUtils.isNotEmpty(str2) || !str2.contains(str5)) {
                    if (!OkConvertUtils.isNotEmpty(str3) || !str3.contains(str5) || !OkConvertUtils.isEmpty(obj)) {
                        if (null == obj || !OkConvertUtils.isNotEmpty(str4) || !str4.contains(str5) || !PatternConst.f677j.matcher(obj.toString()).matches()) {
                            arrayList.add(map2);
                        }
                    }
                }
            }
        }
        return arrayList;
    }

    /* renamed from: a */
    public static int m871a(String str) {
        HashSet hashSet = new HashSet();
        if (OkConvertUtils.isNotEmpty(str)) {
            Matcher matcher = Pattern.compile("\\{([a-zA-Z0-9_\\u4e00-\\u9fa5]+)\\.(\\S+?)}").matcher(str);
            while (matcher.find()) {
                String group = matcher.group();
                if (StringUtils.isNotBlank(group) && group.indexOf("jeecg.compute(") == 1) {
                    hashSet.add(group.split(JmConst.COMMA)[1]);
                }
                hashSet.add(matcher.group(1));
            }
        }
        return hashSet.size();
    }
}
