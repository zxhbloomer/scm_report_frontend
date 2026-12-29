package org.jeecg.modules.jmreport.common.util;

import java.beans.PropertyEditorSupport;
import java.sql.Timestamp;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Calendar;
import java.util.Date;
import java.util.GregorianCalendar;
import java.util.HashMap;
import java.util.Map;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.springframework.util.StringUtils;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/DateUtils.class */
public class DateUtils extends PropertyEditorSupport {

    /* renamed from: a */
    public static final String YYYY_MM_DD = "yyyy-MM-dd";

    /* renamed from: b */
    public static final String YYYY_MM = "yyyy-MM";

    /* renamed from: c */
    public static final String YYYY_M_MDD = "yyyy_M_MDD";

    /* renamed from: d */
    public static final String YYYY_N_MM_Y_DD_R = "yyyy年MM月dd日";

    /* renamed from: e */
    public static final String YYYY_MM_DD_HH_MM = "yyyy-MM-dd HH:mm";

    /* renamed from: f */
    public static final String YYYY_MMDD_HHMMSS = "yyyyMMddHHmmss";

    /* renamed from: g */
    public static final String HH_MM = "HH:mm";

    /* renamed from: h */
    public static final String HH_MM_SS = "HH:mm:ss";

    /* renamed from: i */
    public static final String YYYY_MM_DD_HH_MM_SS = "yyyy-MM-dd HH:mm:ss";

    /* renamed from: j */
    public static final long MILLISECONDS_IN_A_DAY = 86400000;

    /* renamed from: k */
    public static final long MILLISECONDS_IN_AN_HOUR = 3600000;

    /* renamed from: l */
    public static final long MILLISECONDS_IN_A_MINUTE = 60000;

    /* renamed from: m */
    public static final long MILLISECONDS_IN_A_SECOND = 1000;

    /* renamed from: n */
    public static final long SECONDS_IN_A_YEAR = 31536000;

    /* renamed from: o */
    public static final long SECONDS_IN_A_DAY = 86400;

    /* renamed from: p */
    public static final long SECONDS_IN_AN_HOUR = 3600;

    /* renamed from: q */
    public static final long SECONDS_IN_A_MINUTE = 60;

    /* renamed from: r */
    private static final Log log = LogFactory.getLog(DateUtils.class);

    /* renamed from: s */
    private static ThreadLocal<Map<String, SimpleDateFormat>> THREAD_LOCAL_FORMATTERS = new ThreadLocal<>();

    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/DateUtils$DiffType.class */
    public enum DiffType {
        YEAR,
        DAY,
        HOUR,
        MINUTES,
        SECONDS
    }

    /* renamed from: a */
    public static SimpleDateFormat getDateFormatter(String str) {
        SimpleDateFormat simpleDateFormat;
        Map<String, SimpleDateFormat> map = THREAD_LOCAL_FORMATTERS.get();
        if (map == null) {
            HashMap hashMap = new HashMap(16);
            simpleDateFormat = new SimpleDateFormat(str);
            hashMap.put(str, simpleDateFormat);
            THREAD_LOCAL_FORMATTERS.set(hashMap);
        } else {
            simpleDateFormat = map.get(str);
            if (simpleDateFormat == null) {
                simpleDateFormat = new SimpleDateFormat(str);
                map.put(str, simpleDateFormat);
                THREAD_LOCAL_FORMATTERS.set(map);
            }
        }
        return simpleDateFormat;
    }

    public static Calendar getCalendar() {
        return Calendar.getInstance();
    }

    /* renamed from: a */
//    public static Calendar m75a(long j) {
//        Calendar calendar = Calendar.getInstance();
//        calendar.setTime(new Date(j));
//        return calendar;
//    }

    public static Date getDate() {
        return new Date();
    }

    /* renamed from: b */
    public static Date getDateFromMillis(long j) {
        return new Date(j);
    }

    /* renamed from: a */
    public static String formatTimestamp(Timestamp timestamp) {
        if (null != timestamp) {
            new Date(timestamp.getTime());
        }
        return formatCurrentDate(YYYY_MM_DD);
    }

    /* renamed from: b */
    public static Timestamp parseTimestamp(String str) {
        return new Timestamp(parseDate(str, getDateFormatter(YYYY_MM_DD)).getTime());
    }

    /* renamed from: a */
    public static Date parseDate(String str, SimpleDateFormat simpleDateFormat) {
        if (null == str || str.isEmpty()) {
            return null;
        }
        try {
            return simpleDateFormat.parse(str);
        } catch (ParseException e) {
            log.error(e.getMessage(), e);
            return null;
        }
    }

    /* renamed from: c */
    public static synchronized String formatCurrentDate(String str) {
        return getDateFormatter(str).format(getDate());
    }

    /* renamed from: a */
    public static String reformatDate(String str, String str2) {
        SimpleDateFormat m74a = getDateFormatter(str2);
        Date date = null;
        try {
            date = m74a.parse(str);
        } catch (ParseException e) {
            log.error(e.getMessage(), e);
        }
        return m74a.format(date);
    }

    /* renamed from: a */
    public static synchronized String formatGivenDate(Date date, String str) {
        if (null == date || null == str || str.isEmpty()) {
            return null;
        }
        return getDateFormatter(str).format(date);
    }

    /* renamed from: d */
    public static String formatCurrentDateWithPattern(String str) {
        return getDateFormatter(str).format(new Date());
    }

    /* renamed from: c */
    public static Timestamp getTimestampFromMillis(long j) {
        return new Timestamp(j);
    }

    /* renamed from: e */
    public static Timestamp parseTimestampFromString(String str) {
        return new Timestamp(Long.parseLong(str));
    }

    public static Timestamp getTimestamp() {
        return new Timestamp(System.currentTimeMillis());
    }

    /* renamed from: a */
    public static Timestamp getTimestampFromDate(Date date) {
        return new Timestamp(date.getTime());
    }

    /* renamed from: a */
    public static Timestamp getTimestampFromCalendar(Calendar calendar) {
        return new Timestamp(calendar.getTime().getTime());
    }

    public static long getMillis() {
        return System.currentTimeMillis();
    }

    /* renamed from: b */
    public static long getMillisFromCalendar(Calendar calendar) {
        return calendar.getTime().getTime();
    }

    /* renamed from: b */
    public static long getMillisFromDate(Date date) {
        return date.getTime();
    }

    /* renamed from: b */
    public static long getMillisFromTimestamp(Timestamp timestamp) {
        return timestamp.getTime();
    }

    /* renamed from: a */
    public static synchronized String formatCurrentDateDefault() {
        return getDateFormatter(YYYY_MM_DD).format(getCalendar().getTime());
    }

    /* renamed from: a */
    public static synchronized String formatCurrentDateWithFormatter(SimpleDateFormat simpleDateFormat) {
        return simpleDateFormat.format(getCalendar().getTime());
    }

    /* renamed from: c */
    public static synchronized String formatDateFromCalendar(Calendar calendar) {
        return getDateFormatter(YYYY_MM_DD).format(calendar.getTime());
    }

    /* renamed from: c */
    public static synchronized String formatDateFromDate(Date date) {
        return getDateFormatter(YYYY_MM_DD).format(date);
    }

    /* renamed from: d */
    public static synchronized String formatMillisToDate(long j) {
        return getDateFormatter(YYYY_MM_DD).format(new Date(j));
    }

    /* renamed from: f */
//    public static String m96f(String str) {
//        return getDateFormatter(str).format(getCalendar().getTime());
//    }

    /* renamed from: a */
    public static String formatCalendarWithPattern(Calendar calendar, String str) {
        return getDateFormatter(str).format(calendar.getTime());
    }

    /* renamed from: b */
    public static String formatDateWithPattern(Date date, String str) {
        return getDateFormatter(str).format(date);
    }

    /* renamed from: b */
    public static synchronized String formatCurrentDateTime() {
        return getDateFormatter(YYYY_MM_DD_HH_MM).format(getCalendar().getTime());
    }

    /* renamed from: e */
    public static synchronized String formatMillisToDateTime(long j) {
        return getDateFormatter(YYYY_MM_DD_HH_MM).format(new Date(j));
    }

    /* renamed from: d */
    public static synchronized String formatCalendarToDateTime(Calendar calendar) {
        return getDateFormatter(YYYY_MM_DD_HH_MM).format(calendar.getTime());
    }

    /* renamed from: d */
    public static synchronized String formatDateToDateTime(Date date) {
        return getDateFormatter(YYYY_MM_DD_HH_MM).format(date);
    }

    /* renamed from: c */
    public static synchronized String formatCurrentTime() {
        return getDateFormatter(HH_MM).format(getCalendar().getTime());
    }

    /* renamed from: f */
    public static synchronized String formatMillisToTime(long j) {
        return getDateFormatter(HH_MM).format(new Date(j));
    }

    /* renamed from: e */
    public static synchronized String formatCalendarToTime(Calendar calendar) {
        return getDateFormatter(HH_MM).format(calendar.getTime());
    }

    /* renamed from: e */
    public static synchronized String formatDateToTime(Date date) {
        return getDateFormatter(HH_MM).format(date);
    }

    /* renamed from: f */
    public static synchronized String formatDateToTimeWithSeconds(Date date) {
        return getDateFormatter(HH_MM_SS).format(date);
    }

    /* renamed from: b */
    public static Date parseDateWithPattern(String str, String str2) throws ParseException {
        return getDateFormatter(str2).parse(str);
    }

    /* renamed from: c */
    public static Calendar parseCalendarWithPattern(String str, String str2) throws ParseException {
        Date m108b = parseDateWithPattern(str, str2);
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(m108b);
        return calendar;
    }

    /* renamed from: d */
    public static Timestamp parseTimestampWithPattern(String str, String str2) throws ParseException {
        return new Timestamp(parseDateWithPattern(str, str2).getTime());
    }

    /* renamed from: a */
    public static String formatDateDifference(Date date, Date date2, String str) {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        Calendar calendar2 = Calendar.getInstance();
        calendar2.setTime(date2);
        boolean z = true;
        if (OkConvertUtils.isEmpty(str)) {
            z = false;
            str = JmConst.STRING_EMPTY;
        }
        long m113a = getCalendarDifference(DiffType.SECONDS, calendar, calendar2);
        long j = m113a / SECONDS_IN_A_YEAR;
        if (j > 0) {
            m113a %= SECONDS_IN_A_YEAR;
            if (!z) {
                str = str + j + "年";
            }
        }
        long j2 = m113a / SECONDS_IN_A_DAY;
        if (j2 > 0) {
            m113a %= SECONDS_IN_A_DAY;
            if (!z) {
                str = str + j2 + "天";
            }
        }
        long j3 = m113a / SECONDS_IN_AN_HOUR;
        if (j3 > 0) {
            m113a %= SECONDS_IN_AN_HOUR;
            if (!z) {
                str = str + j3 + "小时";
            }
        }
        long j4 = m113a / 60;
        if (j4 > 0) {
            m113a %= 60;
            if (!z) {
                str = str + j4 + "分钟";
            }
        }
        long j5 = m113a;
        if (j5 > 0 && !z) {
            str = str + j5 + "秒";
        }
        if (z) {
            str = StringUtils.replace(StringUtils.replace(StringUtils.replace(StringUtils.replace(StringUtils.replace(str, "$Y", j + JmConst.STRING_EMPTY), "$D", j2 + JmConst.STRING_EMPTY), "$H", j3 + JmConst.STRING_EMPTY), "$m", j4 + JmConst.STRING_EMPTY), "$s", j5 + JmConst.STRING_EMPTY);
        }
        return str;
    }

    /* renamed from: a */
    public static long getDateDifference(DiffType diffType, Date date, Date date2) {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        Calendar calendar2 = Calendar.getInstance();
        calendar2.setTime(date2);
        return getCalendarDifference(diffType, calendar, calendar2);
    }

    /* renamed from: a */
    public static long getCalendarDifference(DiffType diffType, Calendar calendar, Calendar calendar2) {
        long m88b = getMillisFromCalendar(calendar) - getMillisFromCalendar(calendar2);
        if (diffType == DiffType.YEAR) {
            return calendar.get(1) - calendar2.get(1);
        }
        if (diffType == DiffType.DAY) {
            return m88b / MILLISECONDS_IN_A_DAY;
        }
        if (diffType == DiffType.HOUR) {
            return m88b / MILLISECONDS_IN_AN_HOUR;
        }
        if (diffType == DiffType.MINUTES) {
            return m88b / MILLISECONDS_IN_A_MINUTE;
        }
        if (diffType == DiffType.SECONDS) {
            return m88b / 1000;
        }
        return 0L;
    }

    public void setAsText(String text) throws IllegalArgumentException {
        if (StringUtils.hasText(text)) {
            try {
                if (!text.contains(":") && text.length() == 10) {
                    setValue(getDateFormatter(YYYY_MM_DD).parse(text));
                } else if (text.indexOf(":") > 0 && text.length() == 19) {
                    setValue(getDateFormatter(YYYY_MM_DD_HH_MM_SS).parse(text));
                } else {
                    throw new IllegalArgumentException("Could not parse date, date format is error ");
                }
                return;
            } catch (ParseException e) {
                IllegalArgumentException illegalArgumentException = new IllegalArgumentException("Could not parse date: " + e.getMessage());
                illegalArgumentException.initCause(e);
                throw illegalArgumentException;
            }
        }
        setValue(null);
    }

    public static int getYear() {
        GregorianCalendar gregorianCalendar = new GregorianCalendar();
        gregorianCalendar.setTime(getDate());
        return gregorianCalendar.get(1);
    }

    /* renamed from: a */
    public static int compareDates(Date date, Date date2) {
        if (date.getTime() < date2.getTime()) {
            return -1;
        }
        if (date.getTime() > date2.getTime()) {
            return 1;
        }
        return 0;
    }

    /* renamed from: a */
    public static String getWeekRange(int i, int i2) {
        int i3;
        if (i2 + 0 > 52) {
            i++;
            i3 = i2 + (0 - 52);
        } else if (i2 + 0 <= 0) {
            i--;
            i3 = i2 + 0 + 52;
        } else {
            i3 = i2 + 0;
        }
        getDateFormatter(YYYY_MM_DD);
        Calendar calendar = Calendar.getInstance();
        calendar.setFirstDayOfWeek(1);
        calendar.set(1, i);
        calendar.set(3, i3);
        calendar.set(7, calendar.getFirstDayOfWeek());
        String m98b = formatDateWithPattern(calendar.getTime(), YYYY_MM_DD);
        calendar.add(7, 6);
        return m98b + JmConst.COMMA + formatDateWithPattern(calendar.getTime(), YYYY_MM_DD);
    }

    /* renamed from: b */
    public static String getMonthRange(int i, int i2) {
        Calendar calendar = Calendar.getInstance();
        calendar.set(1, i);
        calendar.set(2, i2 - 1);
        return formatDateWithPattern(calendar.getTime(), "yyyy-MM-01") + ',' + formatDateWithPattern(calendar.getTime(), "yyyy-MM-" + calendar.getActualMaximum(5));
    }

    public static Date getBeginDayOfLastWeek() {
        Date date = new Date();
        if (date == null) {
            return null;
        }
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        int i = calendar.get(7);
        if (i == 1) {
            i += 7;
        }
        calendar.add(5, (2 - i) - 7);
        return getStartOfDayTimestamp(calendar.getTime());
    }

    public static Date getEndDayOfLastWeek() {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(getBeginDayOfLastWeek());
        calendar.add(7, 6);
        return getEndOfDayTimestamp(calendar.getTime());
    }

    /* renamed from: g */
    public static Timestamp getStartOfDayTimestamp(Date date) {
        Calendar calendar = Calendar.getInstance();
        if (null != date) {
            calendar.setTime(date);
        }
        calendar.set(calendar.get(1), calendar.get(2), calendar.get(5), 0, 0, 0);
        calendar.set(14, 0);
        return new Timestamp(calendar.getTimeInMillis());
    }

    /* renamed from: h */
    public static Timestamp getEndOfDayTimestamp(Date date) {
        Calendar calendar = Calendar.getInstance();
        if (null != date) {
            calendar.setTime(date);
        }
        calendar.set(calendar.get(1), calendar.get(2), calendar.get(5), 23, 59, 59);
        calendar.set(14, 999);
        return new Timestamp(calendar.getTimeInMillis());
    }

    /* renamed from: a */
    public static String addTimeToDate(int i, Date date, SimpleDateFormat simpleDateFormat, int i2) {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        calendar.add(i2, i);
        return simpleDateFormat.format(calendar.getTime());
    }

    /* renamed from: a */
    public static Date addTimeToDateRaw(int i, Date date, int i2) {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        calendar.add(i2, i);
        return calendar.getTime();
    }

    /* renamed from: a */
    public static Date convertLocalDateToDate(LocalDate localDate) {
        if (null == localDate) {
            return null;
        }
        return Date.from(localDate.atStartOfDay(ZoneId.systemDefault()).toInstant());
    }

    /* renamed from: i */
    public static LocalDate convertDateToLocalDate(Date date) {
        if (null == date) {
            return null;
        }
        return date.toInstant().atZone(ZoneId.systemDefault()).toLocalDate();
    }
}
