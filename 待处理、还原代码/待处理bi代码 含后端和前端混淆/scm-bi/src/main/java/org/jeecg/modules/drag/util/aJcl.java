package org.jeecg.modules.drag.util;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.io.UnsupportedEncodingException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.SortedMap;
import java.util.regex.Matcher;
import java.util.stream.Collectors;
import jakarta.servlet.http.HttpServletRequest;
import javax.sql.DataSource;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.util.Strings;
import org.jeecg.modules.drag.exception.OnlDragException;
import org.jeecg.modules.drag.p003a.SymbolConstant;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.ConditionTypeConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.p003a.ServiceNameConstants;
import org.jeecg.modules.drag.p005c.EnumC0022a;
import org.jeecg.modules.drag.util.p012a.DragSqlUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.util.DigestUtils;

/* compiled from: CommonUtil.java */
/* loaded from: aJcl.class */
public class aJcl {

    /* renamed from: b */
    private static final Logger f352b = LoggerFactory.getLogger(aJcl.class);

    /* renamed from: a */
    static final Logger f353a = LoggerFactory.getLogger(aJcl.class);

    /* renamed from: c */
    private static String f354c;

    public static String getDataSourceUrl() {
        try {
            if (Strings.isBlank(f354c)) {
                f354c = ((DataSource) OnlDragSpringContextUtils.getBeanByClass(DataSource.class)).getConnection().getMetaData().getURL();
            }
            return f354c;
        } catch (SQLException e) {
            e.printStackTrace();
            return null;
        }
    }

    /* renamed from: a */
    public static void m306a(JSONArray jSONArray, String str) {
        for (int i = 0; i < jSONArray.size(); i++) {
            JSONArray jSONArray2 = jSONArray.getJSONArray(i);
            for (int i2 = 0; i2 < jSONArray2.size(); i2++) {
                JSONObject jSONObject = jSONArray2.getJSONObject(i2);
                boolean containsKey = jSONObject.containsKey("config");
                if ((StringUtils.isBlank(str) || str.equals(jSONObject.getString("id"))) && containsKey) {
                    jSONObject.remove("config");
                }
                JSONArray jSONArray3 = jSONObject.getJSONArray("child");
                if (jSONArray3 != null && !jSONArray3.isEmpty()) {
                    m306a(jSONArray3, str);
                }
            }
        }
    }

    /* renamed from: a */
    public static void m307a(JSONArray jSONArray, Map<String, Object> map) {
        for (int i = 0; i < jSONArray.size(); i++) {
            try {
                JSONObject jSONObject = jSONArray.getJSONObject(i);
                String string = jSONObject.getString("pageCompId");
                if (map.get(string) != null) {
                    jSONObject.put("config", JSON.parseObject(map.get(string).toString()));
                }
            } catch (Exception e) {
                f353a.error("pushConfig" + e.getMessage());
                return;
            }
        }
    }

    /* renamed from: a */
    public static String m308a(Date date) {
        if (date == null) {
            date = new Date();
        }
        return OnlDragConstant.f183aM.get().format(date);
    }

    /* renamed from: b */
    public static String m309b(Date date) {
        if (date == null) {
            date = new Date();
        }
        return OnlDragConstant.f184aN.get().format(date);
    }

    /* renamed from: a */
    public static String m310a(HttpServletRequest httpServletRequest) {
        String str;
        String header = httpServletRequest.getHeader(ServiceNameConstants.X_GATEWAY_BASE_PATH);
        if (OkConvertUtils.isNotEmptyObject((Object) header)) {
            return header;
        }
        String header2 = httpServletRequest.getHeader(CommonConstant.f25t);
        if (OkConvertUtils.isEmptyObject((Object) header2)) {
            header2 = httpServletRequest.getScheme();
        }
        String serverName = httpServletRequest.getServerName();
        int serverPort = httpServletRequest.getServerPort();
        String contextPath = httpServletRequest.getContextPath();
        if (80 == serverPort) {
            str = header2 + "://" + serverName + contextPath;
        } else {
            str = header2 + "://" + serverName + SymbolConstant.f191c + serverPort + contextPath;
            if (str.contains(":-1")) {
                str = str.replace(":-1", OnlDragConstant.f114v);
            }
        }
        return str;
    }

    /* renamed from: a */
    public static String m311a(String str) {
        int lastIndexOf;
        String str2 = OnlDragConstant.f114v;
        if (StringUtils.isNotBlank(str)) {
            int indexOf = str.indexOf(SymbolConstant.f197i);
            if (!str.toLowerCase().contains("sqlserver")) {
                if (str.toLowerCase().contains("oracle")) {
                    indexOf = str.indexOf("@") - 1;
                    lastIndexOf = str.lastIndexOf(SymbolConstant.f191c);
                } else {
                    lastIndexOf = str.lastIndexOf("/");
                }
            } else {
                lastIndexOf = str.lastIndexOf(";");
            }
            if (indexOf > -1 && lastIndexOf > -1 && lastIndexOf > indexOf) {
                String substring = str.substring(indexOf + 2, lastIndexOf);
                int indexOf2 = substring.indexOf(SymbolConstant.f191c);
                str2 = indexOf2 > 0 ? substring.substring(0, indexOf2) : substring;
            }
        }
        return str2;
    }

    /* renamed from: b */
    public static String m312b(String str) {
        if (DragSqlUtils.m285c(getDataSourceUrl())) {
            return "N%" + str + SymbolConstant.f202n;
        }
        return SymbolConstant.f202n + str + SymbolConstant.f202n;
    }

    /* renamed from: a */
    public static List<Map<String, Object>> m313a(JSONObject jSONObject, List<Map<String, Object>> list, String str) {
        String str2;
        String str3;
        ArrayList arrayList = new ArrayList(5);
        JSONArray jSONArray = jSONObject.getJSONArray("name");
        JSONArray jSONArray2 = jSONObject.getJSONArray("value");
        JSONArray jSONArray3 = jSONObject.getJSONArray("type");
        if (jSONArray3.size() > 0 || jSONArray2.size() > 1) {
            String string = jSONArray.getJSONObject(0).getString("fieldName");
            List list2 = (List) list.stream().map(map -> {
                return Optional.ofNullable(map.get(string)).orElse(OnlDragConstant.f114v).toString();
            }).distinct().collect(Collectors.toList());
            if (jSONArray3.size() > 0) {
                String string2 = jSONArray3.getJSONObject(0).getString("fieldName");
                String string3 = jSONArray2.getJSONObject(0).getString("fieldName");
                String string4 = jSONArray2.getJSONObject(0).getString("widgetType");
                List list3 = (List) list.stream().map(map2 -> {
                    return Optional.ofNullable(map2.get(string2)).orElse(OnlDragConstant.f114v).toString();
                }).distinct().collect(Collectors.toList());
                if (OnlDragConstant.f147ac.equals(str)) {
                    list.forEach(map3 -> {
                        Object orDefault = map3.getOrDefault(string3 + OnlDragConstant.f166av, map3.get(string3));
                        HashMap hashMap = new HashMap(5);
                        hashMap.put("name", OkConvertUtils.trimObjectToString(map3.get(string)));
                        hashMap.put("value", map3.get(string3));
                        hashMap.put(string3, orDefault);
                        hashMap.put("type", OkConvertUtils.trimObjectToString(map3.get(string2)));
                        hashMap.put("yAxisIndex", "0");
                        if (OnlDragConstant.f154aj.equals(string4)) {
                            Matcher m318c = m318c(string3);
                            while (m318c.find()) {
                                String group = m318c.group(1);
                                hashMap.put(group, map3.get(group));
                            }
                        }
                        arrayList.add(hashMap);
                    });
                } else {
                    list3.forEach(str4 -> {
                        if (OkConvertUtils.isEmptyObject((Object) str4)) {
                            str4 = OnlDragConstant.f114v;
                        }
                        String _str4 = str4.toString();
                        list2.forEach(str5 -> {
                            if (OkConvertUtils.isEmptyObject((Object) str5)) {
                                str5 = OnlDragConstant.f114v;
                            }
                            String _str5 = str5.toString();
                            List list4 = (List) list.stream().filter(map4 -> {
                                return _str5.equals(Optional.ofNullable(map4.get(string)).orElse(OnlDragConstant.f114v).toString()) && _str4.equals(Optional.ofNullable(map4.get(string2)).orElse(OnlDragConstant.f114v).toString());
                            }).collect(Collectors.toList());
                            Integer num = 0;
                            if (list4 != null && list4.size() > 0) {
                                num = (Integer) ((Map) list4.get(0)).getOrDefault(string3 + OnlDragConstant.f166av, ((Map) list4.get(0)).get(string3));
                            }
                            HashMap hashMap = new HashMap(5);
                            hashMap.put("name", OkConvertUtils.trimOrDefault(_str5));
                            hashMap.put("value", num);
                            hashMap.put(string3, num);
                            hashMap.put("type", OkConvertUtils.trimOrDefault(_str4));
                            hashMap.put("yAxisIndex", "0");
                            if (OnlDragConstant.f154aj.equals(string4)) {
                                Matcher m318c = m318c(string3);
                                while (m318c.find()) {
                                    String group = m318c.group(1);
                                    hashMap.put(group, (list4 == null || list4.size() <= 0) ? 0 : ((Map) list4.get(0)).get(group));
                                }
                            }
                            arrayList.add(hashMap);
                        });
                    });
                }
            } else if (jSONArray2.size() > 1) {
                if (OnlDragConstant.f147ac.equals(str)) {
                    list.forEach(map4 -> {
                        jSONArray2.forEach(obj -> {
                            JSONObject jSONObject2 = (JSONObject) JSON.toJSON(obj);
                            String string5 = jSONObject2.getString("fieldName");
                            String string6 = jSONObject2.getString("widgetType");
                            Object orDefault = map4.getOrDefault(string5 + OnlDragConstant.f166av, map4.get(string5));
                            HashMap hashMap = new HashMap(5);
                            hashMap.put("name", OkConvertUtils.trimObjectToString(map4.get(string)));
                            hashMap.put("value", orDefault);
                            hashMap.put(string5, orDefault);
                            hashMap.put("type", OkConvertUtils.trimOrDefault(jSONObject2.getString("fieldTxt")));
                            hashMap.put("yAxisIndex", "0");
                            if (OnlDragConstant.f154aj.equals(string6)) {
                                Matcher m318c = m318c(string5);
                                while (m318c.find()) {
                                    String group = m318c.group(1);
                                    hashMap.put(group, map4.get(group));
                                }
                            }
                            arrayList.add(hashMap);
                        });
                    });
                } else {
                    list2.forEach(str5 -> {
                        if (OkConvertUtils.isEmptyObject((Object) str5)) {
                            str5 = OnlDragConstant.f114v;
                        }
                        String _str5 = str5.toString();
                        jSONArray2.forEach(obj -> {
                            JSONObject jSONObject2 = (JSONObject) JSON.toJSON(obj);
                            List list4 = (List) list.stream().filter(map5 -> {
                                return _str5.equals(Optional.ofNullable(map5.get(string)).orElse(OnlDragConstant.f114v).toString());
                            }).collect(Collectors.toList());
                            Integer num = 0;
                            if (list4.size() > 0) {
                                String string5 = jSONObject2.getString("fieldName");
                                num = (Integer) ((Map) list4.get(0)).getOrDefault(string5 + OnlDragConstant.f166av, ((Map) list4.get(0)).get(string5));
                            }
                            HashMap hashMap = new HashMap(5);
                            hashMap.put("name", OkConvertUtils.trimOrDefault(_str5));
                            hashMap.put("value", num);
                            hashMap.put(jSONObject2.getString("fieldName"), num);
                            hashMap.put("type", OkConvertUtils.trimOrDefault(jSONObject2.getString("fieldTxt")));
                            hashMap.put("yAxisIndex", "0");
                            if (OnlDragConstant.f154aj.equals(jSONObject2.getString("widgetType"))) {
                                Matcher m318c = m318c(jSONObject2.getString("fieldName"));
                                while (m318c.find()) {
                                    String group = m318c.group(1);
                                    hashMap.put(group, (list4 == null || list4.size() <= 0) ? 0 : ((Map) list4.get(0)).get(group));
                                }
                            }
                            arrayList.add(hashMap);
                        });
                    });
                }
            }
        } else {
            if (jSONArray.size() == 0 && jSONArray2.size() == 1) {
                String string5 = jSONArray2.getJSONObject(0).getString("fieldTxt");
                String string6 = jSONArray2.getJSONObject(0).getString("fieldName");
                String string7 = jSONArray2.getJSONObject(0).getString("widgetType");
                list.forEach(map5 -> {
                    Object orDefault = map5.getOrDefault(string6 + OnlDragConstant.f166av, map5.get(string6));
                    map5.put("name", OkConvertUtils.trimOrDefault(string5));
                    map5.put("value", orDefault);
                    if (OnlDragConstant.f154aj.equals(string7)) {
                        map5.put(string6, 0);
                    }
                });
                return list;
            }
            if (jSONArray.size() > 0) {
                String string8 = jSONArray.getJSONObject(0).getString("fieldName");
                String string9 = jSONArray2.getJSONObject(0).getString("fieldName");
                String string10 = jSONArray2.getJSONObject(0).getString("widgetType");
                list.forEach(map6 -> {
                    map6.put("yAxisIndex", "0");
                    Object orDefault = map6.getOrDefault(string9 + OnlDragConstant.f166av, map6.get(string9));
                    map6.put("name", OkConvertUtils.trimObjectToString(map6.get(string8)));
                    map6.put("value", orDefault);
                    if (OnlDragConstant.f154aj.equals(string10)) {
                        map6.put(string9, 0);
                    }
                });
                return list;
            }
        }
        JSONArray jSONArray4 = jSONObject.getJSONArray("assistValue");
        JSONArray jSONArray5 = jSONObject.getJSONArray("assistType");
        if (jSONArray5.size() > 0 || jSONArray4.size() > 1) {
            String string11 = jSONArray.getJSONObject(0).getString("fieldName");
            List list4 = (List) list.stream().map(map7 -> {
                return Optional.ofNullable(map7.get(string11)).orElse(OnlDragConstant.f114v).toString();
            }).distinct().collect(Collectors.toList());
            if (jSONArray5 != null && jSONArray5.size() > 0 && OkConvertUtils.isNotEmptyObject(jSONArray4) && jSONArray4.size() > 0) {
                String string12 = jSONArray5.getJSONObject(0).getString("fieldName");
                if (OkConvertUtils.isNotEmptyObject(jSONArray4) && jSONArray4.size() > 0) {
                    str3 = jSONArray4.getJSONObject(0).getString("fieldName");
                    str2 = jSONArray4.getJSONObject(0).getString("widgetType");
                } else {
                    str2 = null;
                    str3 = null;
                }
                String str6 = str3;
                String str7 = str2;
                ((List) list.stream().map(map8 -> {
                    return Optional.ofNullable(map8.get(string12)).orElse(OnlDragConstant.f114v).toString();
                }).distinct().collect(Collectors.toList())).forEach(str8 -> {
                    if (OkConvertUtils.isEmptyObject((Object) str8)) {
                        str8 = OnlDragConstant.f114v;
                    }
                    String _str8 = str8.toString();
                    list4.forEach(str9 -> {
                        if (OkConvertUtils.isEmptyObject((Object) str9)) {
                            str9 = OnlDragConstant.f114v;
                        }
                        String _str9 = str9.toString();
                        List list5 = (List) list.stream().filter(map9 -> {
                            return _str9.equals(Optional.ofNullable(map9.get(string11)).orElse(OnlDragConstant.f114v).toString()) && _str8.equals(Optional.ofNullable(map9.get(string12)).orElse(OnlDragConstant.f114v).toString());
                        }).collect(Collectors.toList());
                        Integer num = 0;
                        if (list5 != null && list5.size() > 0) {
                            num = (Integer) ((Map) list5.get(0)).getOrDefault(str6 + OnlDragConstant.f166av, ((Map) list5.get(0)).get(str6));
                        }
                        HashMap hashMap = new HashMap(5);
                        hashMap.put("name", OkConvertUtils.trimOrDefault(_str9));
                        hashMap.put("value", num);
                        hashMap.put(str6, num);
                        hashMap.put("type", OkConvertUtils.trimOrDefault(_str8));
                        hashMap.put("yAxisIndex", "1");
                        if (OnlDragConstant.f154aj.equals(str7)) {
                            Matcher m318c = m318c(str6);
                            while (m318c.find()) {
                                String group = m318c.group(1);
                                hashMap.put(group, (list5 == null || list5.size() <= 0) ? 0 : ((Map) list5.get(0)).get(group));
                            }
                        }
                        arrayList.add(hashMap);
                    });
                });
            } else if (jSONArray4.size() > 1) {
                list4.forEach(str9 -> {
                    if (OkConvertUtils.isEmptyObject((Object) str9)) {
                        str9 = OnlDragConstant.f114v;
                    }
                    String _str9 = str9.toString();
                    jSONArray4.forEach(obj -> {
                        JSONObject jSONObject2 = (JSONObject) JSON.toJSON(obj);
                        String string13 = jSONObject2.getString("widgetType");
                        List list5 = (List) list.stream().filter(map9 -> {
                            return _str9.equals(Optional.ofNullable(map9.get(string11)).orElse(OnlDragConstant.f114v).toString());
                        }).collect(Collectors.toList());
                        Integer num = 0;
                        if (list5.size() > 0) {
                            String string14 = jSONObject2.getString("fieldName");
                            num = (Integer) ((Map) list5.get(0)).getOrDefault(string14 + OnlDragConstant.f166av, ((Map) list5.get(0)).get(string14));
                        }
                        HashMap hashMap = new HashMap(5);
                        hashMap.put("name", OkConvertUtils.trimOrDefault(_str9));
                        hashMap.put("value", num);
                        hashMap.put(jSONObject2.getString("fieldName"), num);
                        hashMap.put("type", OkConvertUtils.trimOrDefault(jSONObject2.getString("fieldTxt")));
                        hashMap.put("yAxisIndex", "1");
                        if (OnlDragConstant.f154aj.equals(string13)) {
                            Matcher m318c = m318c(jSONObject2.getString("fieldName"));
                            while (m318c.find()) {
                                String group = m318c.group(1);
                                hashMap.put(group, (list5 == null || list5.size() <= 0) ? 0 : ((Map) list5.get(0)).get(group));
                            }
                        }
                        arrayList.add(hashMap);
                    });
                });
            }
        }
        return arrayList;
    }

    /* renamed from: a */
    public static Map<String, Object> m314a(JSONObject jSONObject) {
        HashMap hashMap = new HashMap(5);
        JSONObject jSONObject2 = jSONObject.getJSONObject("filter");
        JSONArray jSONArray = jSONObject2.getJSONArray(ConditionTypeConstant.RANGE);
        if (jSONArray != null && jSONArray.size() > 0) {
            hashMap.put("timeField", jSONObject2.getString("field"));
            hashMap.put("timeBegin", jSONArray.getString(0));
            hashMap.put("timeEnd", jSONArray.getString(1));
        }
        return hashMap;
    }

    /* renamed from: a */
    public static Map<String, Object> m315a(JSONObject jSONObject, JSONObject jSONObject2) {
        HashMap hashMap = new HashMap(5);
        JSONArray jSONArray = jSONObject.getJSONArray("name");
        JSONArray jSONArray2 = jSONObject.getJSONArray("value");
        JSONArray jSONArray3 = jSONObject.getJSONArray("type");
        JSONArray jSONArray4 = jSONObject.getJSONArray("assistValue");
        JSONArray jSONArray5 = jSONObject.getJSONArray("assistType");
        if (jSONArray.size() > 0) {
            hashMap.put("nameField", jSONArray.getJSONObject(0).getString("fieldName"));
        }
        if (jSONArray3.size() > 0) {
            hashMap.put("typeField", jSONArray3.getJSONObject(0).getString("fieldName"));
        }
        if (jSONArray5 != null && jSONArray5.size() > 0) {
            hashMap.put("assistType", jSONArray5.getJSONObject(0).getString("fieldName"));
        }
        if (jSONArray4 != null && jSONArray4.size() > 0) {
            jSONArray4.forEach(obj -> {
                JSONObject jSONObject3 = (JSONObject) JSON.toJSON(obj);
                String string = jSONObject3.getString("fieldName");
                String str = jSONObject3.getString("fieldType").equals(OnlDragConstant.TOKEN1) ? OnlDragConstant.TOKEN1 : OnlDragConstant.f115w;
                String str2 = OnlDragConstant.f139U.equals(string) ? SymbolConstant.f201m : string;
                jSONObject3.put(OnlDragConstant.f155ak, str);
                jSONObject3.put("statisticaField", str2);
                jSONObject3.put("alias", string);
            });
            hashMap.put("assistValue", jSONArray4);
        }
        m317a(jSONArray2, hashMap, jSONObject2);
        return hashMap;
    }

    /* renamed from: b */
    public static Map<String, Object> m316b(JSONObject jSONObject, JSONObject jSONObject2) {
        HashMap hashMap = new HashMap(5);
        JSONArray jSONArray = jSONObject.getJSONArray("name");
        JSONArray jSONArray2 = jSONObject.getJSONArray("value");
        JSONArray jSONArray3 = jSONObject.getJSONArray("type");
        if (jSONArray.size() > 0) {
            jSONArray.forEach(obj -> {
                JSONObject jSONObject3 = (JSONObject) JSON.toJSON(obj);
                String string = jSONObject3.getString("fieldName");
                if ("date".equalsIgnoreCase(jSONObject3.getString("fieldType"))) {
                    String substring = string.substring(string.length() - 1);
                    String substring2 = string.substring(0, string.length() - 1);
                    jSONObject3.put("type", substring);
                    jSONObject3.put("name", substring2);
                    jSONObject3.put("alias", string);
                }
            });
            hashMap.put("nameFields", jSONArray);
        }
        if (jSONArray3.size() > 0) {
            jSONArray3.forEach(obj2 -> {
                JSONObject jSONObject3 = (JSONObject) JSON.toJSON(obj2);
                String string = jSONObject3.getString("fieldName");
                if ("date".equalsIgnoreCase(jSONObject3.getString("fieldType"))) {
                    String substring = string.substring(string.length() - 1);
                    String substring2 = string.substring(0, string.length() - 1);
                    jSONObject3.put("type", substring);
                    jSONObject3.put("name", substring2);
                    jSONObject3.put("alias", string);
                }
            });
            hashMap.put("typeFields", jSONArray3);
        }
        m317a(jSONArray2, hashMap, jSONObject2);
        return hashMap;
    }

    /* renamed from: a */
    public static void m317a(JSONArray jSONArray, Map<String, Object> map, JSONObject jSONObject) {
        jSONArray.forEach(obj -> {
            JSONObject jSONObject2 = (JSONObject) JSON.toJSON(obj);
            String string = jSONObject2.getString("fieldName");
            String str = jSONObject2.getString("fieldType").equals(OnlDragConstant.TOKEN1) ? OnlDragConstant.TOKEN1 : OnlDragConstant.f115w;
            String str2 = OnlDragConstant.f139U.equals(string) ? SymbolConstant.f201m : string;
            jSONObject2.put(OnlDragConstant.f155ak, str);
            jSONObject2.put("statisticaField", str2);
            jSONObject2.put("alias", string);
        });
        map.put("valueFields", jSONArray);
        map.put("sorts", jSONObject.getJSONObject("sorts"));
        JSONObject jSONObject2 = jSONObject.getJSONObject("filter");
        if (jSONObject2 != null) {
            Object string = jSONObject2.getString("mode");
            JSONArray jSONArray2 = jSONObject2.getJSONArray("fields");
            if (jSONArray2 != null && jSONArray2.size() > 0) {
                jSONArray2.forEach(obj2 -> {
                    JSONObject jSONObject3 = (JSONObject) JSON.toJSON(obj2);
                    jSONObject3.put("expression", EnumC0022a.m135b(jSONObject3.getString("expression")));
                });
                map.put("filterMode", string);
                map.put("conditionList", jSONArray2);
            }
        }
    }

    /* renamed from: c */
    public static Matcher m318c(String str) {
        return OnlDragConstant.f181aK.matcher(str);
    }

    /* renamed from: b */
    public static boolean m319b(HttpServletRequest httpServletRequest) {
        return true;
    }

    /* renamed from: a */
    public static String m320a(String str, String str2) {
        if (OkConvertUtils.isEmptyObject((Object) str)) {
            return str;
        }
        return str + str2;
    }

    /* renamed from: a */
    public static String m321a(String str, String str2, String str3) {
        if (CommonConstant.BACKUP.equals(str3)) {
            return m320a(str, str2);
        }
        if (CommonConstant.COVER.equals(str3)) {
            return m322b(str, str2);
        }
        return null;
    }

    /* renamed from: b */
    public static String m322b(String str, String str2) {
        if (OkConvertUtils.isEmptyObject((Object) str)) {
            return str;
        }
        if (str.indexOf(str2) >= 0) {
            return str.replace(str2, OnlDragConstant.f114v);
        }
        return str;
    }

    /* renamed from: b */
    public static Comparator<Map> m323b(JSONObject jSONObject) {
        Comparator<Map> comparing = Comparator.comparing(map -> {
            return map.get(jSONObject.getString("fieldName")).toString();
        });
        if ("DESC".equalsIgnoreCase(jSONObject.getString("order"))) {
            comparing = comparing.reversed();
        }
        return comparing;
    }

    /* renamed from: a */
    public static List<Map<String, Object>> m324a(List<Map<String, Object>> list, JSONObject jSONObject, JSONObject jSONObject2) {
        JSONArray jSONArray = jSONObject.getJSONArray("name");
        String string = jSONObject2.getString("name");
        String string2 = jSONObject2.getString("order");
        JSONObject jSONObject3 = (JSONObject) jSONArray.stream().map(obj -> {
            return (JSONObject) obj;
        }).filter(jSONObject4 -> {
            return jSONObject4.getString("fieldName").equals(string);
        }).findFirst().orElse(null);
        if (OkConvertUtils.isNotEmptyObject(jSONObject3)) {
            jSONObject3.put("order", string2);
            list.sort(m323b(jSONObject3));
        }
        return list;
    }

    /* renamed from: a */
    public static String m325a(SortedMap<String, String> sortedMap) {
        sortedMap.remove("_t");
        String jSONString = JSONObject.toJSONString(sortedMap);
        String signatureSecret = ((JmReportBaseConfig) OnlDragSpringContextUtils.getBeanByClass(JmReportBaseConfig.class)).getSignatureSecret();
        if (OkConvertUtils.isEmptyObject((Object) signatureSecret) || signatureSecret.contains("${")) {
            throw new OnlDragException("签名密钥 ${jeecg.jmreport.signatureSecret} 缺少配置 ！！");
        }
        try {
            return DigestUtils.md5DigestAsHex((jSONString + signatureSecret).getBytes("UTF-8")).toUpperCase();
        } catch (UnsupportedEncodingException e) {
            f352b.error(e.getMessage(), e);
            return null;
        }
    }

    /* renamed from: d */
    public static boolean m326d(String str) {
        if (org.apache.commons.lang3.StringUtils.isNotBlank(str) && str.startsWith(SymbolConstant.f209u) && str.endsWith(SymbolConstant.f210v)) {
            return true;
        }
        return false;
    }

    /* renamed from: e */
    public static boolean m327e(String str) {
        if (org.apache.commons.lang3.StringUtils.isNotBlank(str) && str.startsWith(SymbolConstant.f193e) && str.endsWith(SymbolConstant.f194f)) {
            return true;
        }
        return false;
    }

    /* renamed from: a */
    public static Integer m328a(String str, Integer num) {
        int intValue;
        try {
            intValue = Integer.parseInt(str);
        } catch (NumberFormatException e) {
            intValue = num.intValue();
        }
        return Integer.valueOf(intValue);
    }
}