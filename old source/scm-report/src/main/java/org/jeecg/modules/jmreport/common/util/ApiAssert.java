//package org.jeecg.modules.jmreport.common.util;
//
//import java.math.BigDecimal;
//import java.util.Collection;
//import java.util.Objects;
//import org.jeecg.modules.jmreport.common.expetion.JimuAlertException;
//import org.jeecg.modules.jmreport.common.p009vo.Result;
//import org.springframework.util.CollectionUtils;
//
///* compiled from: ApiAssert.java */
///* renamed from: org.jeecg.modules.jmreport.common.util.b */
///* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/b.class */
//public class ApiAssert {
//    private ApiAssert() {
//    }
//
//    /* renamed from: a */
//    public static void m171a(String str, Object obj, Object obj2) {
//        if (!Objects.equals(obj, obj2)) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: a */
//    public static void m172a(String str, boolean z) {
//        if (!z) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: b */
//    public static void m173b(String str, boolean z) {
//        if (z) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: a */
//    public static void m174a(String str, int i) {
//        if (i <= 0) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: b */
//    public static void m175b(String str, int i) {
//        if (i > 0) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: a */
//    public static void m176a(String str, BigDecimal bigDecimal) {
//        if (C0032e.m225e(bigDecimal, new BigDecimal(0)).booleanValue()) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: b */
//    public static void m177b(String str, BigDecimal bigDecimal) {
//        if (C0032e.m225e(bigDecimal, new BigDecimal(0)).booleanValue()) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: a */
//    public static void m178a(String str, Object obj) {
//        if (OkConvertUtils.isNotEmpty(obj)) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: b */
//    public static void m179b(String str, Object obj) {
//        if (OkConvertUtils.isEmpty(obj)) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: a */
//    public static void m180a(String str, Object... objArr) {
//        if (C0032e.m234d(objArr)) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: b */
//    public static void m181b(String str, Object... objArr) {
//        if (C0032e.m219c(objArr)) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: c */
//    public static void m182c(String str, Object... objArr) {
//        if (C0032e.m217a(objArr)) {
//            m184a(str);
//        }
//    }
//
//    /* renamed from: a */
//    private static void m183a(Result result) {
//        throw new JimuAlertException(1001, result.getMessage());
//    }
//
//    /* renamed from: a */
//    public static void m184a(String str) {
//        throw new JimuAlertException(1001, str);
//    }
//
//    /* renamed from: a */
//    public static void m185a(Result result, Object[] objArr) {
//        if (OkConvertUtils.isEmpty(objArr)) {
//            m183a(result);
//        }
//    }
//
//    /* renamed from: b */
//    public static void m186b(Result result, Object[] objArr) {
//        if (objArr != null) {
//            for (Object obj : objArr) {
//                if (obj == null) {
//                    m183a(result);
//                }
//            }
//        }
//    }
//
//    /* renamed from: a */
//    public static void m187a(Result result, Collection<?> collection) {
//        if (CollectionUtils.isEmpty(collection)) {
//            m183a(result);
//        }
//    }
//}
