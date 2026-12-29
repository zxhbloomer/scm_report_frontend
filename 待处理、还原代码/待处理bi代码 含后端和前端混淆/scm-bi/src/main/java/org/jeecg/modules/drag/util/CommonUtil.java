package org.jeecg.modules.drag.util;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.SortedMap;
import java.util.regex.Matcher;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.drag.p004b.JeecgPackLoaderUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: CommonUtil.java */
/* renamed from: org.jeecg.modules.drag.util.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/a.class */
public class CommonUtil {

    /* renamed from: b */
    private static final Logger f320b = LoggerFactory.getLogger(CommonUtil.class);

    /* renamed from: a */
    static final Logger f321a = LoggerFactory.getLogger(CommonUtil.class);

    /* renamed from: c */
    private static String f322c;

    public static String getDataSourceUrl() {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "getDataSourceUrl", String.class, null, null);
        return aJcl.getDataSourceUrl();
    }

    /* renamed from: a */
    public static void m231a(JSONArray jSONArray, String str) {
//        JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", Void.TYPE, null, jSONArray, str);
        aJcl.m306a(jSONArray, str);
    }

    /* renamed from: a */
    public static void m232a(JSONArray jSONArray, Map<String, Object> map) {
//        JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", Void.TYPE, null, jSONArray, map);
        aJcl.m307a(jSONArray, map);
    }

    /* renamed from: a */
    public static String m233a(Date date) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", String.class, null, date);
        return aJcl.m308a(date);
    }

    /* renamed from: b */
    public static String m234b(Date date) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "b", String.class, null, date);
        return aJcl.m309b(date);
    }

    /* renamed from: a */
    public static String m235a(HttpServletRequest httpServletRequest) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", String.class, null, httpServletRequest);
        return aJcl.m310a(httpServletRequest);
    }

    /* renamed from: a */
    public static String m236a(String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", String.class, null, str);
        return aJcl.m311a(str);
    }

    /* renamed from: b */
    public static String m237b(String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "b", String.class, null, str);
        return aJcl.m312b(str);
    }

    /* renamed from: a */
    public static List<Map<String, Object>> m238a(JSONObject jSONObject, List<Map<String, Object>> list, String str) {
//        return (List) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", List.class, null, jSONObject, list, str);
        return aJcl.m313a(jSONObject, list, str);
    }

    /* renamed from: a */
    public static Map<String, Object> m239a(JSONObject jSONObject) {
//        return (Map) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", Map.class, null, jSONObject);
        return aJcl.m314a(jSONObject);
    }

    /* renamed from: a */
    public static Map<String, Object> m240a(JSONObject jSONObject, JSONObject jSONObject2) {
//        return (Map) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", Map.class, null, jSONObject, jSONObject2);
        return aJcl.m315a(jSONObject, jSONObject2);
    }

    /* renamed from: b */
    public static Map<String, Object> m241b(JSONObject jSONObject, JSONObject jSONObject2) {
//        return (Map) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "b", Map.class, null, jSONObject, jSONObject2);
        return aJcl.m316b(jSONObject, jSONObject2);
    }

    /* renamed from: a */
    private static void m242a(JSONArray jSONArray, Map<String, Object> map, JSONObject jSONObject) {
//        JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", Void.TYPE, null, jSONArray, map, jSONObject);
        aJcl.m317a(jSONArray, map, jSONObject);
    }

    /* renamed from: c */
    public static Matcher m243c(String str) {
//        return (Matcher) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "c", Matcher.class, null, str);
        return aJcl.m318c(str);
    }

    /* renamed from: b */
    public static boolean m244b(HttpServletRequest httpServletRequest) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "b", Boolean.TYPE, null, httpServletRequest);
        Object m37a = aJcl.m319b(httpServletRequest);
        return null == m37a ? false : ((Boolean) m37a).booleanValue();
    }

    /* renamed from: a */
    public static String m245a(String str, String str2) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", String.class, null, str, str2);
        return aJcl.m320a(str, str2);
    }

    /* renamed from: a */
    public static String m246a(String str, String str2, String str3) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", String.class, null, str, str2, str3);
        return aJcl.m321a(str, str2, str3);
    }

    /* renamed from: b */
    public static String m247b(String str, String str2) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "b", String.class, null, str, str2);
        return aJcl.m322b(str, str2);
    }

    /* renamed from: b */
    public static Comparator<Map> m248b(JSONObject jSONObject) {
//        return (Comparator) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "b", Comparator.class, null, jSONObject);
        return aJcl.m323b(jSONObject);
    }

    /* renamed from: a */
    public static List<Map<String, Object>> m249a(List<Map<String, Object>> list, JSONObject jSONObject, JSONObject jSONObject2) {
//        return (List) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", List.class, null, list, jSONObject, jSONObject2);
        return aJcl.m324a(list, jSONObject, jSONObject2);
    }

    /* renamed from: a */
    public static String m250a(SortedMap<String, String> sortedMap) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", String.class, null, sortedMap);
        return aJcl.m325a(sortedMap);
    }

    /* renamed from: d */
    public static boolean m251d(String str) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "d", Boolean.TYPE, null, str);
        Object m37a = aJcl.m326d(str);
        return null == m37a ? false : ((Boolean) m37a).booleanValue();
    }

    /* renamed from: e */
    public static boolean m252e(String str) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "e", Boolean.TYPE, null, str);
        Object m37a = aJcl.m327e(str);
        return null == m37a ? false : ((Boolean) m37a).booleanValue();
    }

    /* renamed from: a */
    public static Integer m253a(String str, Integer num) {
//        return (Integer) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", Integer.class, null, str, num);
        return aJcl.m328a(str, num);
    }

    /* renamed from: a */
//    private static /* synthetic */ boolean m254a(String str, JSONObject jSONObject) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", Boolean.TYPE, null, str, jSONObject);
//        return null == m37a ? false : ((Boolean) m37a).booleanValue();
//    }

//    /* renamed from: a */
//    private static /* synthetic */ JSONObject m255a(Object obj) {
//        return (JSONObject) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", JSONObject.class, null, obj);
//    }
//
//    /* renamed from: a */
//    private static /* synthetic */ String m256a(JSONObject jSONObject, Map map) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", String.class, null, jSONObject, map);
//    }
//
//    /* renamed from: a */
//    private static /* synthetic */ boolean m264a(String str, String str2, Map map) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", Boolean.TYPE, null, str, str2, map);
//        return null == m37a ? false : ((Boolean) m37a).booleanValue();
//    }
//
//    /* renamed from: a */
//    private static /* synthetic */ boolean m267a(String str, String str2, String str3, String str4, Map map) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", Boolean.TYPE, null, str, str2, str3, str4, map);
//        return null == m37a ? false : ((Boolean) m37a).booleanValue();
//    }
//
//    /* renamed from: a */
//    private static /* synthetic */ String m268a(String str, Map map) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "a", String.class, null, str, map);
//    }
//
//    /* renamed from: b */
//    private static /* synthetic */ String m269b(String str, Map map) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "b", String.class, null, str, map);
//    }
//
//    /* renamed from: b */
//    private static /* synthetic */ boolean m274b(String str, String str2, Map map) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "b", Boolean.TYPE, null, str, str2, map);
//        return null == m37a ? false : ((Boolean) m37a).booleanValue();
//    }
//
//    /* renamed from: b */
//    private static /* synthetic */ boolean m279b(String str, String str2, String str3, String str4, Map map) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "b", Boolean.TYPE, null, str, str2, str3, str4, map);
//        return null == m37a ? false : ((Boolean) m37a).booleanValue();
//    }
//
//    /* renamed from: c */
//    private static /* synthetic */ String m281c(String str, Map map) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "c", String.class, null, str, map);
//    }
//
//    /* renamed from: d */
//    private static /* synthetic */ String m282d(String str, Map map) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ZTExMWZiNTQxMWYwMWNlNWQ5NzJlZDRiNDVhOTMyMjg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmFKY2w=", "d", String.class, null, str, map);
//    }
}
