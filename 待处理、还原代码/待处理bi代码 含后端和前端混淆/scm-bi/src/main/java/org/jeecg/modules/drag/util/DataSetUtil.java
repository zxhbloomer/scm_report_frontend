package org.jeecg.modules.drag.util;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.List;
import java.util.Map;
import java.util.Set;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.drag.p004b.JeecgPackLoaderUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/DataSetUtil.class */
public class DataSetUtil {

    /* renamed from: d */
    private static final Logger f316d = LoggerFactory.getLogger(DataSetUtil.class);

    /* renamed from: a */
    public static final String f317a = " where ";

    /* renamed from: b */
    public static final String f318b = " and ";

    /* renamed from: c */
    public static final String f319c = " or ";

    /* renamed from: a */
    public static String m213a(String str, Map<String, Object> map, JSONArray jSONArray) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", String.class, null, str, map, jSONArray);
        return (String) DataSetUtilJcl.a(str, map, jSONArray);
    }

    /* renamed from: a */
    public static String m214a(String str, String str2) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", String.class, null, str, str2);
        return (String) DataSetUtilJcl.a(str, str2);
    }

    /* renamed from: a */
    public static String m215a(String str, Map<String, Object> map) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", String.class, null, str, map);
        return (String) DataSetUtilJcl.a(str, map);
    }

    /* renamed from: a */
    public static Set<String> m216a(String str) {
//        return (Set) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", Set.class, null, str);
        return (Set) DataSetUtilJcl.a(str);
    }

    /* renamed from: b */
    public static List<String> m217b(String str) {
//        return (List) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "b", List.class, null, str);
        return (List) DataSetUtilJcl.b(str);
    }

    /* renamed from: c */
    public static JSONObject m218c(String str) {
//        return (JSONObject) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "c", JSONObject.class, null, str);
        return (JSONObject) DataSetUtilJcl.c(str);
    }

    /* renamed from: a */
    public static String m219a(JSONArray jSONArray, String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", String.class, null, jSONArray, str);
        return (String) DataSetUtilJcl.a(jSONArray, str);
    }

    /* renamed from: b */
    public static String m220b(String str, String str2) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "b", String.class, null, str, str2);
        return (String) DataSetUtilJcl.b(str, str2);
    }

    /* renamed from: a */
    public static String m221a(String str, String str2, Map<String, Object> map) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", String.class, null, str, str2, map);
        return (String) DataSetUtilJcl.a(str, str2, map);
    }

    /* renamed from: a */
    public static String m222a(String str, String str2, JSONObject jSONObject) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", String.class, null, str, str2, jSONObject);
        return (String) DataSetUtilJcl.a(str, str2, jSONObject);
    }

    /* renamed from: a */
    public static List<Map<String, Object>> m223a(List<Map<String, Object>> list) {
//        return (List) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", List.class, null, list);
        return (List) DataSetUtilJcl.a(list);
    }

    /* renamed from: a */
    public static void m224a(Throwable th, Exception exc) {
//        JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", Void.TYPE, null, th, exc);
        DataSetUtilJcl.a(th, exc);
    }

    public static String handleApiUrl(String str, Map<String, Object> map, String str2) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "handleApiUrl", String.class, null, str, map, str2);
        return (String) DataSetUtilJcl.handleApiUrl(str, map, str2);
    }

    /* renamed from: a */
//    private static String m225a(String str, String str2, String str3) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", String.class, null, str, str2, str3);
//    }

    /* renamed from: a */
    public static String m226a(HttpServletRequest httpServletRequest) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", String.class, null, httpServletRequest);
        return (String) DataSetUtilJcl.a(httpServletRequest);
    }

    /* renamed from: d */
    public static String m227d(String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "d", String.class, null, str);
        return (String) DataSetUtilJcl.d(str);
    }

    /* renamed from: b */
    public static String m228b(String str, Map<String, Object> map) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "b", String.class, null, str, map);
        return (String) DataSetUtilJcl.b(str, map);
    }

    /* renamed from: e */
    public static String m229e(String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "e", String.class, null, str);
        return (String) DataSetUtilJcl.e(str);
    }

    /* renamed from: c */
    public static String m230c(String str, Map<String, Object> map) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "c", String.class, null, str, map);
        return (String) DataSetUtilJcl.c(str, map);
    }

    private DataSetUtil() {
    }
}
