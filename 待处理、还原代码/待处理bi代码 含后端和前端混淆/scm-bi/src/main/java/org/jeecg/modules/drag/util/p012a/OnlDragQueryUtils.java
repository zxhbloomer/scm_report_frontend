package org.jeecg.modules.drag.util.p012a;

import org.jeecg.modules.drag.p003a.SymbolConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: OnlDragQueryUtils.java */
/* renamed from: org.jeecg.modules.drag.util.a.b */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/a/b.class */
public class OnlDragQueryUtils {

    /* renamed from: r */
    private static final Logger f334r = LoggerFactory.getLogger(OnlDragQueryUtils.class);

    /* renamed from: a */
    public static String f335a = OnlDragConstant.f114v;

    /* renamed from: b */
    public static final String f336b = "SELECT ";

    /* renamed from: c */
    public static final String f337c = " FROM ";

    /* renamed from: d */
    public static final String f338d = " AND ";

    /* renamed from: e */
    public static final String f339e = " like ";

    /* renamed from: f */
    public static final String f340f = " COUNT(*) ";

    /* renamed from: g */
    public static final String f341g = " where 1=1  ";

    /* renamed from: h */
    public static final String f342h = " where  ";

    /* renamed from: i */
    public static final String f343i = " ORDER BY ";

    /* renamed from: j */
    public static final String f344j = "asc";

    /* renamed from: k */
    public static final String f345k = "desc";

    /* renamed from: l */
    public static final String f346l = "=";

    /* renamed from: m */
    public static final String f347m = "!=";

    /* renamed from: n */
    public static final String f348n = ">=";

    /* renamed from: o */
    public static final String f349o = ">";

    /* renamed from: p */
    public static final String f350p = "<=";

    /* renamed from: q */
    public static final String f351q = "<";

    /* renamed from: a */
    public static String m296a(String str) {
        return " to_date(" + str + ",'yyyy-MM-dd HH24:mi:ss')";
    }

    /* renamed from: a */
    public static String m297a(String str, String str2, Object obj) {
        if (OkConvertUtils.isNotEmptyObject(obj)) {
            return m298a(str2 + OkConvertUtils.camelToSnakeCase(str), obj);
        }
        return OnlDragConstant.f114v;
    }

    /* renamed from: a */
    public static String m298a(String str, Object obj) {
        String str2;
        switch (obj.toString().contains(SymbolConstant.f192d) ? "IN" : "EQ") {
            case "IN":
                str2 = m299a(obj, str);
                break;
            default:
                str2 = str + " = '" + obj + "'";
                break;
        }
        return str2;
    }

    /* renamed from: a */
    private static String m299a(Object obj, String str) {
        StringBuilder sb = new StringBuilder(str + " in(");
        for (String str2 : obj.toString().split(SymbolConstant.f192d)) {
            sb.append("'" + str2 + "'").append(SymbolConstant.f192d);
        }
        return sb.substring(0, sb.lastIndexOf(SymbolConstant.f192d)) + ")";
    }
}
