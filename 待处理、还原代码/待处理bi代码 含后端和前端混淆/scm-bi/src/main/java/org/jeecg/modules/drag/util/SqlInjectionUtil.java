package org.jeecg.modules.drag.util;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: SqlInjectionUtil.java */
/* renamed from: org.jeecg.modules.drag.util.k */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/k.class */
public class SqlInjectionUtil {

    /* renamed from: c */
    private static final String f381c = "and |exec |peformance_schema|information_schema|extractvalue|updatexml|geohash|gtid_subset|gtid_subtract|insert |select |delete |update |drop |count |chr |mid |master |truncate |char |declare |;|or |+|--";

    /* renamed from: g */
    private static final String[] f385g;

    /* renamed from: h */
    private static final Pattern f386h;

    /* renamed from: i */
    private static final String f387i = "--";

    /* renamed from: j */
    private static final String f388j = "请注意，存在SQL注入关键词---> {}";

    /* renamed from: k */
    private static final String f389k = "请注意，值可能存在SQL注入风险!--->";

    /* renamed from: l */
    private static final String f390l = "请注意，值可能存在SQL注入风险!---> {}";

    /* renamed from: m */
    private static Pattern f391m;

    /* renamed from: a */
    static final Pattern f392a;

    /* renamed from: b */
    private static final Logger log = LoggerFactory.getLogger(SqlInjectionUtil.class);

    /* renamed from: d */
    private static String f382d = "exec |peformance_schema|information_schema|extractvalue|updatexml|geohash|gtid_subset|gtid_subtract|insert |alter |delete |grant |update |drop |master |truncate |declare |--";

    /* renamed from: e */
    private static String f383e = "exec |peformance_schema|information_schema|extractvalue|updatexml|geohash|gtid_subset|gtid_subtract|insert |select |delete |update |drop |count |chr |mid |master |truncate |char |declare |;|+|--";

    /* renamed from: f */
    private static List<String> f384f = new ArrayList();

    /* renamed from: a */
    public static void m511a(String... strArr) {
//        JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "a", Void.TYPE, null, strArr);
        kJcl.a(strArr);
    }

    /* renamed from: a */
    public static void m512a(String str, String str2) {
//        JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "a", Void.TYPE, null, str, str2);
        kJcl.a(str, str2);
    }

    /* renamed from: b */
    private static boolean m513b(String str, String str2) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "b", Boolean.TYPE, null, str, str2);
        Object m37a = kJcl.b(str, str2);
        return null == m37a ? false : ((Boolean) m37a).booleanValue();
    }

    /* renamed from: a */
    public static void m514a(String[] strArr, String str) {
//        JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "a", Void.TYPE, null, strArr, str);
        kJcl.a(strArr, str);
    }

    /* renamed from: a */
    public static void m515a(String str) {
//        JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "a", Void.TYPE, null, str);
        kJcl.a(str);
    }

    /* renamed from: b */
    public static void m516b(String str) {
//        JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "b", Void.TYPE, null, str);
        kJcl.b(str);
    }

    /* renamed from: c */
    public static void m517c(String str) {
//        JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "c", Void.TYPE, null, str);
        kJcl.c(str);
    }

    /* renamed from: d */
    public static String m518d(String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "d", String.class, null, str);
        return kJcl.d(str);
    }

    /* renamed from: a */
    public static String m519a(String str, List<Map<String, String>> list) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "a", String.class, null, str, list);
        return kJcl.a(str, list);
    }

    /* renamed from: e */
    public static String m520e(String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "e", String.class, null, str);
        return kJcl.e(str);
    }

    /* renamed from: b */
    public static String m521b(String... strArr) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "b", String.class, null, strArr);
        return kJcl.b(strArr);
    }

    /* renamed from: f */
    public static String m522f(String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "f", String.class, null, str);
        return kJcl.f(str);
    }

    /* renamed from: c */
    public static List m523c(String... strArr) {
//        return (List) JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "c", List.class, null, strArr);
        return kJcl.c(strArr);
    }

    /* renamed from: g */
    public static String m524g(String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "g", String.class, null, str);
        return kJcl.g(str);
    }

    /* renamed from: a */
    public static List<String> m525a(List<Map<String, String>> list) {
//        return (List) JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "a", List.class, null, list);
        return kJcl.a(list);
    }

    /* renamed from: b */
    public static void m526b(String str, List<String> list) {
//        JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "b", Void.TYPE, null, str, list);
        kJcl.b(str, list);
    }

    /* renamed from: h */
//    private static /* synthetic */ boolean m527h(String str) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "h", Boolean.TYPE, null, str);
//        return null == m37a ? false : ((Boolean) m37a).booleanValue();
//    }

//    /* renamed from: a */
//    private static /* synthetic */ String m528a(Map map) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "a", String.class, null, map);
//    }

    static {
        f384f.add(";");
        f384f.add("+");
        f384f.add(f387i);
        f385g = new String[]{"chr\\s*\\(", "mid\\s*\\(", " char\\s*\\(", "sleep\\s*\\(", "user\\s*\\(", "show\\s+tables", "user[\\s]*\\([\\s]*\\)", "show\\s+databases", "sleep\\(\\d*\\)", "sleep\\(.*\\)"};
        f386h = Pattern.compile("/\\*[\\s\\S]*\\*/");
        f391m = Pattern.compile("^[a-zA-Z][a-zA-Z0-9_\\$]{0,63}$");
        f392a = Pattern.compile("^[a-zA-Z0-9_]+$");
    }
}
