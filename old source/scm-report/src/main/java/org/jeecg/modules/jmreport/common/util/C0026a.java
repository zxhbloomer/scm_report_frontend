//package org.jeecg.modules.jmreport.common.util;
//
//import java.lang.reflect.Array;
//import java.math.BigDecimal;
//import java.util.Arrays;
//import java.util.Collection;
//import java.util.Map;
//import java.util.regex.Pattern;
//import org.apache.commons.lang3.StringUtils;
//import org.jeecg.modules.jmreport.desreport.render.utils.FreeMarkerUtils;
//import org.jeecg.modules.jmreport.plugin.utils.C0147a;
//import org.jeecg.modules.jmreport.plugin.utils.C0149c;
//
///* renamed from: org.jeecg.modules.jmreport.common.util.a */
///* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/a.class */
//public final class C0026a {
//
//    /* renamed from: a */
//    private static final String f281a = "undefined";
//
//    /* renamed from: b */
//    private static Pattern f282b = Pattern.compile("^[1][3,4,5,6,7,8,9][0-9]{9}$");
//
//    /* renamed from: c */
//    private static Pattern f283c = Pattern.compile("^([a-z0-9A-Z]+[-|\\.]?)+[a-z0-9A-Z]@([a-z0-9A-Z]+(-[a-z0-9A-Z]+)?\\.)+[a-zA-Z]{2,}$");
//
//    /* renamed from: s */
//    public static String m151s(String str, Map<String, Object> map) {
//        return FreeMarkerUtils.m800a(C0147a.m1496a(str), map);
//    }
//
//    /* renamed from: a */
//    public static boolean m137a(Object... objArr) {
//        if (null == objArr) {
//            return false;
//        }
//        for (Object obj : objArr) {
//            if (!m141a(obj, false)) {
//                return false;
//            }
//        }
//        return true;
//    }
//
//    /* renamed from: b */
//    public static boolean m138b(Object... objArr) {
//        return !m140d(objArr);
//    }
//
//    /* renamed from: c */
//    public static boolean m139c(Object... objArr) {
//        if (null == objArr) {
//            return true;
//        }
//        for (Object obj : objArr) {
//            if (m141a(obj, false)) {
//                return false;
//            }
//        }
//        return true;
//    }
//
//    /* renamed from: d */
//    public static boolean m140d(Object... objArr) {
//        if (null == objArr) {
//            return true;
//        }
//        for (Object obj : objArr) {
//            if (m141a(obj, true)) {
//                return false;
//            }
//        }
//        return true;
//    }
//
//    /* renamed from: a */
//    private static boolean m141a(Object obj, boolean z) {
//        if (null == obj) {
//            return false;
//        }
//        if (String.class.isInstance(obj)) {
//            if (z) {
//                obj = StringUtils.trim((String) obj);
//            }
//            if (f281a.equals(obj) || 0 == ((String) obj).length()) {
//                return false;
//            }
//        }
//        if (Collection.class.isInstance(obj) && 0 == ((Collection) obj).size()) {
//            return false;
//        }
//        if (Map.class.isInstance(obj) && 0 == ((Map) obj).size()) {
//            return false;
//        }
//        if (Arrays.class.isInstance(obj) && 0 == Array.getLength(obj)) {
//            return false;
//        }
//        return true;
//    }
//
//    /* renamed from: a */
//    public static boolean m142a(String str) {
//        return f282b.matcher(str).matches();
//    }
//
//    /* renamed from: b */
//    public static boolean m143b(String str) {
//        return f283c.matcher(str).matches();
//    }
//
//    /* renamed from: c */
//    public static boolean m144c(String str) {
//        try {
//            new BigDecimal(str).toString();
//            return true;
//        } catch (Exception e) {
//            return false;
//        }
//    }
//
//    /* renamed from: a */
//    public static boolean m145a(Number number, Number number2) {
//        if (null == number || null == number2) {
//            throw new IllegalArgumentException("参数不能为空");
//        }
//        if (number.doubleValue() > number2.doubleValue()) {
//            return true;
//        }
//        return false;
//    }
//
//    /* renamed from: b */
//    public static boolean m146b(Number number, Number number2) {
//        if (null == number || null == number2) {
//            throw new IllegalArgumentException("参数不能为空");
//        }
//        if (number.doubleValue() < number2.doubleValue()) {
//            return false;
//        }
//        return true;
//    }
//
//    /* renamed from: a */
//    public static boolean m147a(Object obj, Object obj2) {
//        if (obj == null) {
//            return obj2 == null;
//        }
//        return m148b(obj, obj2);
//    }
//
//    /* renamed from: b */
//    public static boolean m148b(Object obj, Object obj2) {
//        return obj.equals(obj2);
//    }
//
//    /* renamed from: a */
//    public static <T> boolean m149a(T t, T... tArr) {
//        if (m139c(tArr)) {
//            return false;
//        }
//        for (T t2 : tArr) {
//            if (m147a(t, t2)) {
//                return true;
//            }
//        }
//        return false;
//    }
//
//    /* renamed from: b */
//    public static <T> boolean m150b(T t, T... tArr) {
//        return !m149a((Object) t, (Object[]) tArr);
//    }
//
//    /* renamed from: t */
//    public static Object m152t(String a, String b, String c, Object... d) {
//        return C0149c.getInstance().m1509a(a, b, c, d);
//    }
//}
