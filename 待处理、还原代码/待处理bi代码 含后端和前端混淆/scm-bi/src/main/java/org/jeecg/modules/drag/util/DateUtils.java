package org.jeecg.modules.drag.util;

import java.beans.PropertyEditorSupport;
import java.sql.Timestamp;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.Calendar;
import java.util.Date;
import java.util.GregorianCalendar;
import org.jeecg.modules.drag.p003a.SymbolConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.springframework.util.StringUtils;

/* compiled from: DateUtils.java */
/* renamed from: org.jeecg.modules.drag.util.c */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/c.class */
public class DateUtils extends PropertyEditorSupport {

    /* renamed from: a */
    public static ThreadLocal<SimpleDateFormat> f354a = new ThreadLocal<SimpleDateFormat>() { // from class: org.jeecg.modules.drag.util.c.1
        void AnonymousClass1() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy-MM-dd");
        }
    };

    /* renamed from: b */
    public static ThreadLocal<SimpleDateFormat> f355b = new ThreadLocal<SimpleDateFormat>() { // from class: org.jeecg.modules.drag.util.c.2
        void AnonymousClass2() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyyMMdd");
        }
    };

    /* renamed from: c */
    public static ThreadLocal<SimpleDateFormat> f356c = new ThreadLocal<SimpleDateFormat>() { // from class: org.jeecg.modules.drag.util.c.3
        void AnonymousClass3() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy年MM月dd日");
        }
    };

    /* renamed from: d */
    public static ThreadLocal<SimpleDateFormat> f357d = new ThreadLocal<SimpleDateFormat>() { // from class: org.jeecg.modules.drag.util.c.4
        void AnonymousClass4() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy-MM-dd HH:mm");
        }
    };

    /* renamed from: e */
    public static ThreadLocal<SimpleDateFormat> f358e = new ThreadLocal<SimpleDateFormat>() { // from class: org.jeecg.modules.drag.util.c.5
        void AnonymousClass5() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyyMMddHHmmss");
        }
    };

    /* renamed from: f */
    public static ThreadLocal<SimpleDateFormat> f359f = new ThreadLocal<SimpleDateFormat>() { // from class: org.jeecg.modules.drag.util.c.6
        void AnonymousClass6() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("HH:mm");
        }
    };

    /* renamed from: g */
    public static ThreadLocal<SimpleDateFormat> f360g = new ThreadLocal<SimpleDateFormat>() { // from class: org.jeecg.modules.drag.util.c.7
        void AnonymousClass7() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        }
    };

    /* renamed from: h */
    private static final long f361h = 86400000;

    /* renamed from: i */
    private static final long f362i = 3600000;

    /* renamed from: j */
    private static final long f363j = 60000;

    /* renamed from: k */
    private static final long f364k = 1000;

    /* compiled from: DateUtils.java */
    /* renamed from: org.jeecg.modules.drag.util.c$1 */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/c$1.class */
    static class AnonymousClass1 extends ThreadLocal<SimpleDateFormat> {
        AnonymousClass1() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy-MM-dd");
        }
    }

    /* compiled from: DateUtils.java */
    /* renamed from: org.jeecg.modules.drag.util.c$2 */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/c$2.class */
    static class AnonymousClass2 extends ThreadLocal<SimpleDateFormat> {
        AnonymousClass2() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyyMMdd");
        }
    }

    /* compiled from: DateUtils.java */
    /* renamed from: org.jeecg.modules.drag.util.c$3 */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/c$3.class */
    static class AnonymousClass3 extends ThreadLocal<SimpleDateFormat> {
        AnonymousClass3() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy年MM月dd日");
        }
    }

    /* compiled from: DateUtils.java */
    /* renamed from: org.jeecg.modules.drag.util.c$4 */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/c$4.class */
    static class AnonymousClass4 extends ThreadLocal<SimpleDateFormat> {
        AnonymousClass4() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy-MM-dd HH:mm");
        }
    }

    /* compiled from: DateUtils.java */
    /* renamed from: org.jeecg.modules.drag.util.c$5 */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/c$5.class */
    static class AnonymousClass5 extends ThreadLocal<SimpleDateFormat> {
        AnonymousClass5() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyyMMddHHmmss");
        }
    }

    /* compiled from: DateUtils.java */
    /* renamed from: org.jeecg.modules.drag.util.c$6 */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/c$6.class */
    static class AnonymousClass6 extends ThreadLocal<SimpleDateFormat> {
        AnonymousClass6() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("HH:mm");
        }
    }

    /* compiled from: DateUtils.java */
    /* renamed from: org.jeecg.modules.drag.util.c$7 */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/c$7.class */
    static class AnonymousClass7 extends ThreadLocal<SimpleDateFormat> {
        AnonymousClass7() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        }
    }

    /* renamed from: f */
    private static SimpleDateFormat m311f(String str) {
        return new SimpleDateFormat(str);
    }

    public static Calendar getCalendar() {
        return Calendar.getInstance();
    }

    /* renamed from: a */
    public static Calendar m312a(long j) {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(new Date(j));
        return calendar;
    }

    public static Date getDate() {
        return new Date();
    }

    public static LocalDate getLocalDate() {
        return LocalDate.now();
    }

    /* renamed from: b */
    public static Date m313b(long j) {
        return new Date(j);
    }

    /* renamed from: a */
    public static String m314a(Timestamp timestamp) {
        if (null != timestamp) {
            new Date(timestamp.getTime());
        }
        return m317a(f354a.get());
    }

    /* renamed from: a */
    public static Timestamp m315a(String str) {
        return new Timestamp(m316a(str, f354a.get()).getTime());
    }

    /* renamed from: a */
    public static Date m316a(String str, SimpleDateFormat simpleDateFormat) {
        if (null == str || OnlDragConstant.f114v.equals(str)) {
            return null;
        }
        try {
            return simpleDateFormat.parse(str);
        } catch (ParseException e) {
            e.printStackTrace();
            return null;
        }
    }

    /* renamed from: a */
    public static String m317a(SimpleDateFormat simpleDateFormat) {
        synchronized (simpleDateFormat) {
            Date date = getDate();
            if (null == date) {
                return null;
            }
            return simpleDateFormat.format(date);
        }
    }

    /* renamed from: a */
    public static String m318a(String str, String str2) {
        SimpleDateFormat simpleDateFormat = new SimpleDateFormat(str2);
        Date date = null;
        try {
            date = simpleDateFormat.parse(str);
        } catch (ParseException e) {
            e.printStackTrace();
        }
        return simpleDateFormat.format(date);
    }

    /* renamed from: a */
    public static String m319a(Date date, SimpleDateFormat simpleDateFormat) {
        synchronized (simpleDateFormat) {
            if (null == date) {
                return null;
            }
            return simpleDateFormat.format(date);
        }
    }

    /* renamed from: b */
    public static String m320b(String str) {
        Date date = new Date();
        if (null == date) {
            return null;
        }
        return new SimpleDateFormat(str).format(date);
    }

    /* renamed from: c */
    public static Timestamp m321c(long j) {
        return new Timestamp(j);
    }

    /* renamed from: c */
    public static Timestamp m322c(String str) {
        return new Timestamp(Long.parseLong(str));
    }

    public static Timestamp getTimestamp() {
        return new Timestamp(System.currentTimeMillis());
    }

    /* renamed from: a */
    public static String m323a() {
        return f360g.get().format(getCalendar().getTime());
    }

    /* renamed from: a */
    public static Timestamp m324a(Date date) {
        return new Timestamp(date.getTime());
    }

    /* renamed from: a */
    public static Timestamp m325a(Calendar calendar) {
        return new Timestamp(calendar.getTime().getTime());
    }

    public static Timestamp gettimestamp() {
        return Timestamp.valueOf(new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date()));
    }

    public static long getMillis() {
        return System.currentTimeMillis();
    }

    /* renamed from: b */
    public static long m326b(Calendar calendar) {
        return calendar.getTime().getTime();
    }

    /* renamed from: b */
    public static long m327b(Date date) {
        return date.getTime();
    }

    /* renamed from: b */
    public static long m328b(Timestamp timestamp) {
        return timestamp.getTime();
    }

    /* renamed from: b */
    public static String m329b() {
        return f354a.get().format(getCalendar().getTime());
    }

    /* renamed from: c */
    public static String m330c() {
        return f360g.get().format(getCalendar().getTime());
    }

    /* renamed from: b */
    public static String m331b(SimpleDateFormat simpleDateFormat) {
        String format;
        synchronized (simpleDateFormat) {
            format = simpleDateFormat.format(getCalendar().getTime());
        }
        return format;
    }

    /* renamed from: c */
    public static String m332c(Calendar calendar) {
        return f354a.get().format(calendar.getTime());
    }

    /* renamed from: c */
    public static String m333c(Date date) {
        return f354a.get().format(date);
    }

    /* renamed from: d */
    public static String m334d(long j) {
        return f354a.get().format(new Date(j));
    }

    /* renamed from: d */
    public static String m335d(String str) {
        return m311f(str).format(getCalendar().getTime());
    }

    /* renamed from: a */
    public static String m336a(Calendar calendar, String str) {
        return m311f(str).format(calendar.getTime());
    }

    /* renamed from: a */
    public static String m337a(Date date, String str) {
        return m311f(str).format(date);
    }

    /* renamed from: d */
    public static String m338d() {
        return f357d.get().format(getCalendar().getTime());
    }

    /* renamed from: e */
    public static String m339e(long j) {
        return f357d.get().format(new Date(j));
    }

    /* renamed from: d */
    public static String m340d(Calendar calendar) {
        return f357d.get().format(calendar.getTime());
    }

    /* renamed from: d */
    public static String m341d(Date date) {
        return f357d.get().format(date);
    }

    /* renamed from: e */
    public static String m342e() {
        return f359f.get().format(getCalendar().getTime());
    }

    /* renamed from: f */
    public static String m343f(long j) {
        return f359f.get().format(new Date(j));
    }

    /* renamed from: e */
    public static String m344e(Calendar calendar) {
        return f359f.get().format(calendar.getTime());
    }

    /* renamed from: e */
    public static String m345e(Date date) {
        return f359f.get().format(date);
    }

    /* renamed from: b */
    public static Date m346b(String str, String str2) throws ParseException {
        return m311f(str2).parse(str);
    }

    /* renamed from: c */
    public static Calendar m347c(String str, String str2) throws ParseException {
        Date m346b = m346b(str, str2);
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(m346b);
        return calendar;
    }

    /* renamed from: a */
    public static String m348a(String str, String str2, int i) throws ParseException {
        Calendar m347c = m347c(str, str2);
        m347c.add(5, i);
        return m332c(m347c);
    }

    /* renamed from: d */
    public static Timestamp m349d(String str, String str2) throws ParseException {
        return new Timestamp(m346b(str, str2).getTime());
    }

    /* renamed from: a */
    public static int m350a(char c, Calendar calendar, Calendar calendar2) {
        long m326b = m326b(calendar) - m326b(calendar2);
        if (c == 'y') {
            return calendar.get(1) - calendar2.get(1);
        }
        if (c == 'd') {
            return (int) (m326b / f361h);
        }
        if (c == 'h') {
            return (int) (m326b / f362i);
        }
        if (c == 'm') {
            return (int) (m326b / f363j);
        }
        if (c == 's') {
            return (int) (m326b / f364k);
        }
        return 0;
    }

    public static Long getCurrentTimestamp() {
        return Long.valueOf(f358e.get().format(new Date()));
    }

    public void setAsText(String text) throws IllegalArgumentException {
        if (StringUtils.hasText(text)) {
            try {
                if (text.indexOf(SymbolConstant.f191c) == -1 && text.length() == 10) {
                    setValue(f354a.get().parse(text));
                } else if (text.indexOf(SymbolConstant.f191c) > 0 && text.length() == 19) {
                    setValue(f360g.get().parse(text));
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

    /* renamed from: e */
    public static Date m351e(String str) {
        try {
            return f360g.get().parse(str);
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: a */
    public static boolean m352a(Date date, Date date2) {
        if (date == null || date2 == null) {
            return false;
        }
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        Calendar calendar2 = Calendar.getInstance();
        calendar2.setTime(date2);
        return ((calendar.get(1) == calendar2.get(1)) && calendar.get(2) == calendar2.get(2)) && calendar.get(5) == calendar2.get(5);
    }

    /* renamed from: f */
    public static long m353f(Date date) {
        return Duration.between(LocalDateTime.now(), date.toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime()).toMillis();
    }

    /* renamed from: g */
    public static long m354g(Date date) {
        return ChronoUnit.DAYS.between(LocalDate.now(), date.toInstant().atZone(ZoneId.systemDefault()).toLocalDate());
    }

    /* renamed from: b */
    public static boolean m355b(Date date, Date date2) {
        if (date == null || date2 == null) {
            return false;
        }
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        Calendar calendar2 = Calendar.getInstance();
        calendar2.setTime(date2);
        return (calendar.get(1) == calendar2.get(1)) && calendar.get(3) == calendar2.get(3);
    }

    /* renamed from: c */
    public static boolean m356c(Date date, Date date2) {
        if (date == null || date2 == null) {
            return false;
        }
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        Calendar calendar2 = Calendar.getInstance();
        calendar2.setTime(date2);
        return (calendar.get(1) == calendar2.get(1)) && calendar.get(2) == calendar2.get(2);
    }

    /* renamed from: d */
    public static boolean m357d(Date date, Date date2) {
        if (date == null || date2 == null) {
            return false;
        }
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        Calendar calendar2 = Calendar.getInstance();
        calendar2.setTime(date2);
        return calendar.get(1) == calendar2.get(1);
    }
}
