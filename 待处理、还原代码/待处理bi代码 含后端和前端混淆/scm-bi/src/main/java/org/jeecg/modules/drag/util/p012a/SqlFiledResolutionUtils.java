package org.jeecg.modules.drag.util.p012a;

import java.util.List;
import java.util.Map;
import net.sf.jsqlparser.statement.select.PlainSelect;
import org.jeecg.modules.drag.p004b.JeecgPackLoaderUtils;

/* compiled from: SqlFiledResolutionUtils.java */
/* renamed from: org.jeecg.modules.drag.util.a.c */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/a/c.class */
public class SqlFiledResolutionUtils {
    /* renamed from: a */
    public static List<Map<String, Object>> m300a(String str) {
//        return (List) JeecgPackLoaderUtils.invokeMethod("MzYxMzc0ZGRjYjIzNjMwMmY4ZTgyOGRlNzJmODUyY2E=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuY0pjbA==", "a", List.class, null, str);
        return (List) cJcl.a(str);
    }

    /* renamed from: a */
    private static void m301a(List<Map<String, Object>> list, List<String> list2) {
//        JeecgPackLoaderUtils.invokeMethod("MzYxMzc0ZGRjYjIzNjMwMmY4ZTgyOGRlNzJmODUyY2E=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuY0pjbA==", "a", Void.TYPE, null, list, list2);
        cJcl.a(list, list2);
    }

    /* renamed from: a */
    public static List<String> m302a(PlainSelect plainSelect) {
//        return (List) JeecgPackLoaderUtils.invokeMethod("MzYxMzc0ZGRjYjIzNjMwMmY4ZTgyOGRlNzJmODUyY2E=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuY0pjbA==", "a", List.class, null, plainSelect);
        return (List) cJcl.a(plainSelect);
    }

    /* renamed from: a */
    public static Map<String, Object> m303a(Map<String, Object> map, List<String> list, Boolean bool) {
//        return (Map) JeecgPackLoaderUtils.invokeMethod("MzYxMzc0ZGRjYjIzNjMwMmY4ZTgyOGRlNzJmODUyY2E=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuY0pjbA==", "a", Map.class, null, map, list, bool);
        return (Map) cJcl.a(map, list, bool);
    }

    /* renamed from: b */
    private static boolean m304b(String str) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("MzYxMzc0ZGRjYjIzNjMwMmY4ZTgyOGRlNzJmODUyY2E=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuY0pjbA==", "b", Boolean.TYPE, null, str);
        Object m37a = cJcl.b(str);
        return null == m37a ? false : ((Boolean) m37a).booleanValue();
    }
}
