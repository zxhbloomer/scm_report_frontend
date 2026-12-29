package org.jeecg.modules.drag.util;

import cn.hutool.core.date.DateUtil;
import java.util.Calendar;
import java.util.Date;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.p005c.EnumC0024c;

/* compiled from: DateRangeUtils.java */
/* renamed from: org.jeecg.modules.drag.util.b */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/b.class */
public class DateRangeUtils {
    /* renamed from: a */
    public static Date[] m306a(EnumC0024c enumC0024c) {
        if (enumC0024c == null) {
            return null;
        }
        Date[] dateArr = new Date[2];
        switch (AnonymousClass1.f352a[enumC0024c.ordinal()]) {
            case 1:
                dateArr[0] = getTodayStartTime();
                dateArr[1] = getTodayEndTime();
                break;
            case 2:
                dateArr[0] = getYesterdayStartTime();
                dateArr[1] = getYesterdayEndTime();
                break;
            case OnlDragConstant.f134P /* 3 */:
                dateArr[0] = getTomorrowStartTime();
                dateArr[1] = getTomorrowEndTime();
                break;
            case 4:
                dateArr[0] = getThisWeekStartDay();
                dateArr[1] = getThisWeekEndDay();
                break;
            case 5:
                dateArr[0] = getLastWeekStartDay();
                dateArr[1] = getLastWeekEndDay();
                break;
            case 6:
                dateArr[0] = getNextWeekStartDay();
                dateArr[1] = getNextWeekEndDay();
                break;
            case 7:
                dateArr[0] = getLast7DaysStartTime();
                dateArr[1] = getLast7DaysEndTime();
                break;
            case 8:
                dateArr[0] = getThisMonthStartDay();
                dateArr[1] = getThisMonthEndDay();
                break;
            case 9:
                dateArr[0] = getLastMonthStartDay();
                dateArr[1] = getLastMonthEndDay();
                break;
            case 10:
                dateArr[0] = getNextMonthStartDay();
                dateArr[1] = getNextMonthEndDay();
                break;
            default:
                return null;
        }
        return dateArr;
    }

    /* compiled from: DateRangeUtils.java */
    /* renamed from: org.jeecg.modules.drag.util.b$1 */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/b$1.class */
    static /* synthetic */ class AnonymousClass1 {

        /* renamed from: a */
        static final /* synthetic */ int[] f352a = new int[EnumC0024c.values().length];

        static {
            try {
                f352a[EnumC0024c.TODAY.ordinal()] = 1;
            } catch (NoSuchFieldError e) {
            }
            try {
                f352a[EnumC0024c.YESTERDAY.ordinal()] = 2;
            } catch (NoSuchFieldError e2) {
            }
            try {
                f352a[EnumC0024c.TOMORROW.ordinal()] = 3;
            } catch (NoSuchFieldError e3) {
            }
            try {
                f352a[EnumC0024c.THIS_WEEK.ordinal()] = 4;
            } catch (NoSuchFieldError e4) {
            }
            try {
                f352a[EnumC0024c.LAST_WEEK.ordinal()] = 5;
            } catch (NoSuchFieldError e5) {
            }
            try {
                f352a[EnumC0024c.NEXT_WEEK.ordinal()] = 6;
            } catch (NoSuchFieldError e6) {
            }
            try {
                f352a[EnumC0024c.LAST_7_DAYS.ordinal()] = 7;
            } catch (NoSuchFieldError e7) {
            }
            try {
                f352a[EnumC0024c.THIS_MONTH.ordinal()] = 8;
            } catch (NoSuchFieldError e8) {
            }
            try {
                f352a[EnumC0024c.LAST_MONTH.ordinal()] = 9;
            } catch (NoSuchFieldError e9) {
            }
            try {
                f352a[EnumC0024c.NEXT_MONTH.ordinal()] = 10;
            } catch (NoSuchFieldError e10) {
            }
        }
    }

    public static Date getNextMonthStartDay() {
        return DateUtil.beginOfMonth(DateUtil.nextMonth());
    }

    public static Date getNextMonthEndDay() {
        return DateUtil.endOfMonth(DateUtil.nextMonth());
    }

    public static Date getThisMonthStartDay() {
        return DateUtil.beginOfMonth(DateUtil.date());
    }

    public static Date getThisMonthEndDay() {
        return DateUtil.endOfMonth(DateUtil.date());
    }

    public static Date getLastMonthStartDay() {
        return DateUtil.beginOfMonth(DateUtil.lastMonth());
    }

    public static Date getLastMonthEndDay() {
        return DateUtil.endOfMonth(DateUtil.lastMonth());
    }

    public static Date getLastWeekStartDay() {
        return DateUtil.beginOfWeek(DateUtil.lastWeek());
    }

    public static Date getLastWeekEndDay() {
        return DateUtil.endOfWeek(DateUtil.lastWeek());
    }

    public static Date getThisWeekStartDay() {
        return DateUtil.beginOfWeek(new Date());
    }

    public static Date getThisWeekEndDay() {
        return DateUtil.endOfWeek(new Date());
    }

    public static Date getNextWeekStartDay() {
        return DateUtil.beginOfWeek(DateUtil.nextWeek());
    }

    public static Date getNextWeekEndDay() {
        return DateUtil.endOfWeek(DateUtil.nextWeek());
    }

    public static Date getLast7DaysStartTime() {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(new Date());
        calendar.add(5, -7);
        return DateUtil.beginOfDay(calendar.getTime());
    }

    public static Date getLast7DaysEndTime() {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(getLast7DaysStartTime());
        calendar.add(5, 6);
        return DateUtil.endOfDay(calendar.getTime());
    }

    public static Date getYesterdayStartTime() {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(new Date());
        calendar.add(5, -1);
        return DateUtil.beginOfDay(calendar.getTime());
    }

    public static Date getYesterdayEndTime() {
        return DateUtil.endOfDay(getYesterdayStartTime());
    }

    public static Date getTomorrowStartTime() {
        return DateUtil.beginOfDay(DateUtil.tomorrow());
    }

    public static Date getTomorrowEndTime() {
        return DateUtil.endOfDay(DateUtil.tomorrow());
    }

    public static Date getTodayStartTime() {
        return DateUtil.beginOfDay(new Date());
    }

    public static Date getTodayEndTime() {
        return DateUtil.endOfDay(new Date());
    }
}
