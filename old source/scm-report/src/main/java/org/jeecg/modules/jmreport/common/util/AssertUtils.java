package org.jeecg.modules.jmreport.common.util;

import java.util.Date;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;

/* compiled from: AssertUtils.java */
/* renamed from: org.jeecg.modules.jmreport.common.util.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/c.class */
public class AssertUtils {
    /**
     * 如果对象不为空，则抛出异常。
     * @param str
     * @param obj
     */
    /* renamed from: a */
    public static void throwIfNotEmpty(String str, Object obj) {
        if (OkConvertUtils.isNotEmpty(obj)) {
            throw new JimuReportException(str);
        }
    }

    /**
     *如果对象为空，则抛出异常。
     * @param str
     * @param obj
     */
    /* renamed from: b */
    public static void throwIfEmpty(String str, Object obj) {
        if (OkConvertUtils.isEmpty(obj)) {
            throw new JimuReportException(str);
        }
    }

    /**
     *如果两个对象在考虑空值的情况下不相等，则抛出异常。
     * @param str
     * @param obj
     * @param obj2
     */
    /* renamed from: a */
    public static void throwIfNotEqualsRegardingNull(String str, Object obj, Object obj2) {
        if (OkConvertUtils.isEqualsRegardingNull(obj, obj2)) {
        } else {
            throw new JimuReportException(str);
        }
    }

    /**
     * 如果两个对象在考虑空值的情况下相等，则抛出异常。
     * @param str
     * @param obj
     * @param obj2
     */
    /* renamed from: b */
    public static void throwIfEqualsRegardingNull(String str, Object obj, Object obj2) {
        if (OkConvertUtils.isEqualsRegardingNull(obj, obj2)) {
            throw new JimuReportException(str);
        }
    }

    /**
     * 如果两个对象不是同一个对象，则抛出异常。
     * @param str
     * @param obj
     * @param obj2
     */
    /* renamed from: c */
    public static void throwIfNotSame(String str, Object obj, Object obj2) {
        if (obj == obj2) {
        } else {
            throw new JimuReportException(str);
        }
    }

    /**
     * 如果两个对象是同一个对象，则抛出异常。
     * @param str
     * @param obj
     * @param obj2
     */
    /* renamed from: d */
    public static void throwIfSame(String str, Object obj, Object obj2) {
        if (obj == obj2) {
            throw new JimuReportException(str);
        }
    }

    /**
     * 如果条件为假，则抛出异常。
     * @param str
     * @param z
     */
    /* renamed from: a */
    public static void throwIfFalse(String str, boolean z) {
        if (!z) {
            throw new JimuReportException(str);
        }
    }

    /**
     * 如果条件为真，则抛出异常。
     * @param str
     * @param z
     */
    /* renamed from: b */
    public static void throwIfTrue(String str, boolean z) {
        throwIfFalse(str, !z);
    }

    /**
     * 如果对象不在指定的数组中，则抛出异常。
     * @param str
     * @param t
     * @param tArr
     * @param <T>
     */
    /* renamed from: a */
    public static <T> void throwIfNotIn(String str, T t, T... tArr) {
        throwIfEmpty(str, t);
        throwIfEmpty(str, tArr);
        if (!OkConvertUtils.isIn(t, tArr)) {
            throw new JimuReportException(str);
        }
    }

    /**
     * 如果对象在指定的数组中，则抛出异常。
     * @param str
     * @param t
     * @param tArr
     * @param <T>
     */
    /* renamed from: b */
    public static <T> void throwIfIn(String str, T t, T... tArr) {
        throwIfEmpty(str, t);
        throwIfEmpty(str, tArr);
        if (OkConvertUtils.isIn(t, tArr)) {
            throw new JimuReportException(str);
        }
    }

    /**
     * 如果第一个数字不大于第二个数字，则抛出异常。
     * @param str
     * @param number
     * @param number2
     */
    /* renamed from: a */
    public static void throwIfNotGreaterThan(String str, Number number, Number number2) {
        if (OkConvertUtils.isGt(number, number2)) {
        } else {
            throw new JimuReportException(str);
        }
    }

    /**
     * 如果第一个日期不大于第二个日期，则抛出异常。
     * @param str
     * @param date
     * @param date2
     */
    /* renamed from: a */
    public static void throwIfNotGreaterThanDate(String str, Date date, Date date2) {
        if (OkConvertUtils.isGt(date, date2)) {
        } else {
            throw new JimuReportException(str);
        }
    }

    /**如果第一个数字不大于或等于第二个数字，则抛出异常。
     *
     * @param str
     * @param number
     * @param number2
     */
    /* renamed from: b */
    public static void throwIfNotGreaterThanOrEqual(String str, Number number, Number number2) {
        if (OkConvertUtils.isGe(number, number2)) {
        } else {
            throw new JimuReportException(str);
        }
    }
//
//    /* renamed from: b */
//    public static void m201b(String str, Date date, Date date2) {
//        if (OkConvertUtils.isGe(date, date2)) {
//        } else {
//            throw new JimuReportException(str);
//        }
//    }
//
//    /* renamed from: c */
//    public static void m202c(String str, Number number, Number number2) {
//        if (OkConvertUtils.isGe(number, number2)) {
//            throw new JimuReportException(str);
//        }
//    }
//
//    /* renamed from: c */
//    public static void m203c(String str, Date date, Date date2) {
//        if (OkConvertUtils.isGe(date, date2)) {
//            throw new JimuReportException(str);
//        }
//    }
//
//    /* renamed from: d */
//    public static void m204d(String str, Number number, Number number2) {
//        if (OkConvertUtils.isGt(number, number2)) {
//            throw new JimuReportException(str);
//        }
//    }
//
//    /* renamed from: d */
//    public static void m205d(String str, Date date, Date date2) {
//        if (OkConvertUtils.isGt(date, date2)) {
//            throw new JimuReportException(str);
//        }
//    }
}
