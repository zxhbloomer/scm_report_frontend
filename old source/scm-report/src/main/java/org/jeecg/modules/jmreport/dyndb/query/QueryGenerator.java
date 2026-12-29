package org.jeecg.modules.jmreport.dyndb.query;

import java.lang.reflect.Field;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.jeecg.modules.jmreport.desreport.util.QueryUtils;
import org.jeecg.modules.jmreport.dyndb.util.JmreportSqlUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: QueryGenerator.java */
/* renamed from: org.jeecg.modules.jmreport.dyndb.query.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/query/a.class */
public class QueryGenerator {

    /* renamed from: a */
    public static final String f779a = "SQL_RULES_COLUMN";

    /* renamed from: e */
    private static final String f780e = "_begin";

    /* renamed from: f */
    private static final String f781f = "_end";

    /* renamed from: g */
    private static final String f782g = "_MultiString";

    /* renamed from: h */
    private static final String f783h = "*";

    /* renamed from: i */
    private static final String f784i = ",";

    /* renamed from: j */
    private static final String f785j = "!";

    /* renamed from: k */
    private static final String f786k = " ";

    /* renamed from: l */
    private static final String f787l = "superQueryParams";

    /* renamed from: m */
    private static final String f788m = "superQueryMatchType";

    /* renamed from: b */
    public static final String f789b = "'";

    /* renamed from: n */
    private static final String f790n = "column";

    /* renamed from: o */
    private static final String f791o = "order";

    /* renamed from: p */
    private static final String f792p = "ASC";

    /* renamed from: c */
    public static final String f793c = "_,%";

    /* renamed from: q */
    private static final String f794q = "%";

    /* renamed from: d */
    private static final Logger f778d = LoggerFactory.getLogger(QueryGenerator.class);

    /* renamed from: r */
    private static final ThreadLocal<SimpleDateFormat> f795r = new ThreadLocal<>();

    private static SimpleDateFormat getTime() {
        SimpleDateFormat simpleDateFormat = f795r.get();
        if (simpleDateFormat == null) {
            simpleDateFormat = new SimpleDateFormat(DateUtils.YYYY_MM_DD_HH_MM_SS);
            f795r.set(simpleDateFormat);
        }
        return simpleDateFormat;
    }

    /* renamed from: a */
    private static QueryRuleEnum m1370a(Object obj) {
        if (obj == null) {
            return null;
        }
        String trim = (obj + JmConst.STRING_EMPTY).toString().trim();
        if (trim.length() == 0) {
            return null;
        }
        QueryRuleEnum queryRuleEnum = null;
        if (0 == 0 && trim.length() >= 3 && f786k.equals(trim.substring(2, 3))) {
            queryRuleEnum = QueryRuleEnum.m1369b(trim.substring(0, 2));
        }
        if (queryRuleEnum == null && trim.length() >= 2 && f786k.equals(trim.substring(1, 2))) {
            queryRuleEnum = QueryRuleEnum.m1369b(trim.substring(0, 1));
        }
        if (queryRuleEnum == null && trim.contains("*")) {
            if (trim.startsWith("*") && trim.endsWith("*")) {
                queryRuleEnum = QueryRuleEnum.LIKE;
            } else if (trim.startsWith("*")) {
                queryRuleEnum = QueryRuleEnum.LEFT_LIKE;
            } else if (trim.endsWith("*")) {
                queryRuleEnum = QueryRuleEnum.RIGHT_LIKE;
            }
        }
        if (queryRuleEnum == null && trim.contains(",")) {
            queryRuleEnum = QueryRuleEnum.IN;
        }
        if (queryRuleEnum == null && trim.startsWith(f785j)) {
            queryRuleEnum = QueryRuleEnum.NE;
        }
        return queryRuleEnum != null ? queryRuleEnum : QueryRuleEnum.EQ;
    }

    /* renamed from: a */
    private static Object m1371a(QueryRuleEnum queryRuleEnum, Object obj) {
        if (queryRuleEnum == null) {
            return null;
        }
        if (!(obj instanceof String)) {
            return obj;
        }
        String trim = (obj + JmConst.STRING_EMPTY).toString().trim();
        if (queryRuleEnum == QueryRuleEnum.LIKE) {
            obj = m1382d(trim.substring(1, trim.length() - 1).toString());
        } else if (queryRuleEnum == QueryRuleEnum.LEFT_LIKE || queryRuleEnum == QueryRuleEnum.NE) {
            obj = m1382d(trim.substring(1).toString());
        } else if (queryRuleEnum == QueryRuleEnum.RIGHT_LIKE) {
            obj = m1382d(trim.substring(0, trim.length() - 1).toString());
        } else if (queryRuleEnum == QueryRuleEnum.IN) {
            obj = trim.split(",");
        } else if (trim.startsWith(queryRuleEnum.getValue())) {
            obj = trim.replaceFirst(queryRuleEnum.getValue(), JmConst.STRING_EMPTY);
        } else if (trim.startsWith(queryRuleEnum.getCondition() + f786k)) {
            obj = trim.replaceFirst(queryRuleEnum.getCondition() + f786k, JmConst.STRING_EMPTY).trim();
        }
        return obj;
    }

    /* renamed from: a */
    private static Date m1372a(String str, QueryRuleEnum queryRuleEnum) throws ParseException {
        Date date = null;
        if (str.length() == 10) {
            if (queryRuleEnum == QueryRuleEnum.GE) {
                date = getTime().parse(str + " 00:00:00");
            } else if (queryRuleEnum == QueryRuleEnum.LE) {
                date = getTime().parse(str + " 23:59:59");
            }
        }
        if (date == null) {
            date = getTime().parse(str);
        }
        return date;
    }

    /* renamed from: c */
    private static boolean m1373c(String str) {
        return "class".equals(str) || "ids".equals(str) || "page".equals(str) || JmConst.JSON_ROWS.equals(str) || JmConst.JSON_CELL_SORT.equals(str) || "order".equals(str);
    }

    /* renamed from: a */
    public static String m1374a(String str) {
        if (OkConvertUtils.isEmpty(str)) {
            return JmConst.STRING_EMPTY;
        }
        if (str.startsWith("'")) {
            str = str.substring(1);
        }
        if (str.endsWith("'")) {
            str = str.substring(0, str.length() - 1);
        }
        return str;
    }

    /* renamed from: b */
    public static Set<String> m1375b(String str) {
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        HashSet hashSet = new HashSet();
        Matcher matcher = Pattern.compile("\\#\\{\\w+\\}").matcher(str);
        while (matcher.find()) {
            String group = matcher.group();
            hashSet.add(group.substring(group.indexOf("{") + 1, group.indexOf("}")));
        }
        return hashSet;
    }

    /* renamed from: a */
    public static String m1376a(String str, String str2, Object obj, boolean z, Map<String, Object> map, String str3, String str4) {
        if (obj == null) {
            return JmConst.STRING_EMPTY;
        }
        return m1377a(m1370a(obj), str2 + OkConvertUtils.camelToUnderline(str), obj, z, map, str3, str4);
    }

    /* renamed from: a */
    public static String m1377a(QueryRuleEnum queryRuleEnum, String str, Object obj, boolean z, Map<String, Object> map, String str2, String str3) {
        String m1383a;
        switch (AnonymousClass1.f796a[queryRuleEnum.ordinal()]) {
            case 1:
                m1383a = m1383a(str, str + queryRuleEnum.getValue(), obj, z, map, str2, "eq", str3);
                break;
            case 2:
                m1383a = m1383a(str, str + queryRuleEnum.getValue(), obj, z, map, str2, "eq", str3);
                break;
            case 3:
                m1383a = m1383a(str, str + queryRuleEnum.getValue(), obj, z, map, str2, "eq", str3);
                break;
            case 4:
                m1383a = m1383a(str, str + queryRuleEnum.getValue(), obj, z, map, str2, "eq", str3);
                break;
            case JmConst.DB_CONNECT_MAX_TIME5 /* 5 */:
                m1383a = m1383a(str, str + queryRuleEnum.getValue(), obj, z, map, str2, "eq", str3);
                break;
            case JmConst.RGB_LENGTH /* 6 */:
                m1383a = m1379a(obj, z, str, map, str2, str3);
                break;
            case JmConst.COLOR_LENGTH_7 /* 7 */:
                m1383a = m1383a(str, str + QueryUtils.SQL_LIKE, obj, z, map, str2, "like", str3);
                break;
            case ExpConstant.INT_8 /* 8 */:
                m1383a = m1383a(str, str + QueryUtils.SQL_LIKE, obj, z, map, str2, "like", str3);
                break;
            case 9:
                m1383a = m1383a(str, str + QueryUtils.SQL_LIKE, obj, z, map, str2, "like", str3);
                break;
            default:
                m1383a = m1383a(str, str + " = ", obj, z, map, str2, "like", str3);
                break;
        }
        return m1383a;
    }

    /* compiled from: QueryGenerator.java */
    /* renamed from: org.jeecg.modules.jmreport.dyndb.query.a$1, reason: invalid class name */
    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/query/a$1.class */
    static /* synthetic */ class AnonymousClass1 {

        /* renamed from: a */
        static final /* synthetic */ int[] f796a = new int[QueryRuleEnum.values().length];

        static {
            try {
                f796a[QueryRuleEnum.GT.ordinal()] = 1;
            } catch (NoSuchFieldError e) {
            }
            try {
                f796a[QueryRuleEnum.GE.ordinal()] = 2;
            } catch (NoSuchFieldError e2) {
            }
            try {
                f796a[QueryRuleEnum.LT.ordinal()] = 3;
            } catch (NoSuchFieldError e3) {
            }
            try {
                f796a[QueryRuleEnum.LE.ordinal()] = 4;
            } catch (NoSuchFieldError e4) {
            }
            try {
                f796a[QueryRuleEnum.EQ.ordinal()] = 5;
            } catch (NoSuchFieldError e5) {
            }
            try {
                f796a[QueryRuleEnum.IN.ordinal()] = 6;
            } catch (NoSuchFieldError e6) {
            }
            try {
                f796a[QueryRuleEnum.LIKE.ordinal()] = 7;
            } catch (NoSuchFieldError e7) {
            }
            try {
                f796a[QueryRuleEnum.LEFT_LIKE.ordinal()] = 8;
            } catch (NoSuchFieldError e8) {
            }
            try {
                f796a[QueryRuleEnum.RIGHT_LIKE.ordinal()] = 9;
            } catch (NoSuchFieldError e9) {
            }
        }
    }

    /* renamed from: a */
    private static Object m1378a(Object obj, boolean z, String str) {
        String trim = obj.toString().trim();
        if (trim.startsWith(f785j)) {
            trim = trim.substring(1);
        } else if (trim.startsWith(QueryUtils.SQL_GREATER_EQUAL)) {
            trim = trim.substring(2);
        } else if (trim.startsWith(QueryUtils.SQL_LESS_EQUAL)) {
            trim = trim.substring(2);
        } else if (trim.startsWith(QueryUtils.SQL_GREATER_THAN)) {
            trim = trim.substring(1);
        } else if (trim.startsWith(QueryUtils.SQL_LESS_THAN)) {
            trim = trim.substring(1);
        }
        if (z) {
            if (JmreportSqlUtils.m1405c(str)) {
                return trim;
            }
            return trim;
        }
        if (JmreportSqlUtils.m1405c(str) && trim.endsWith("'") && trim.startsWith("'")) {
            return trim;
        }
        return obj;
    }

    /* renamed from: a */
    private static String m1379a(Object obj, boolean z, String str, Map<String, Object> map, String str2, String str3) {
        StringBuilder sb = new StringBuilder(str + " in(");
        String str4 = str;
        int i = 0;
        for (String str5 : obj.toString().split(",")) {
            if (map.containsKey(str4)) {
                str4 = str + i;
                i++;
            }
            if (CommonConstant.JDBC.equals(str2)) {
                sb.append(":").append(str4).append(",");
            } else {
                sb.append(":sqlParamsMap.").append(str4).append(",");
            }
            map.put(str4, str5);
        }
        return sb.substring(0, sb.lastIndexOf(",")) + JmConst.RIGHT_BRACKET;
    }

    /* renamed from: a */
    private static Object m1380a(Object obj, String str) {
        String trim = obj.toString().trim();
        if (trim.startsWith("*") && trim.endsWith("*")) {
            if (JmreportSqlUtils.m1405c(str)) {
                return f794q + trim.substring(1, trim.length() - 1) + f794q;
            }
            return f794q + trim.substring(1, trim.length() - 1) + f794q;
        }
        if (trim.startsWith("*")) {
            if (JmreportSqlUtils.m1405c(str)) {
                return f794q + trim.substring(1);
            }
            return f794q + trim.substring(1);
        }
        if (trim.endsWith("*")) {
            if (JmreportSqlUtils.m1405c(str)) {
                return trim.substring(0, trim.length() - 1) + f794q;
            }
            return trim.substring(0, trim.length() - 1) + f794q;
        }
        if (trim.indexOf(f794q) >= 0) {
            if (JmreportSqlUtils.m1405c(str)) {
                if (trim.startsWith("'") && trim.endsWith("'")) {
                    return trim.substring(1, trim.lastIndexOf("'"));
                }
                return trim;
            }
            if (trim.startsWith("'") && trim.endsWith("'")) {
                return trim.substring(1, trim.lastIndexOf("'"));
            }
            return trim;
        }
        if (JmreportSqlUtils.m1405c(str)) {
            return f794q + trim + f794q;
        }
        return f794q + trim + f794q;
    }

    /* renamed from: a */
    private static List<Field> m1381a(Class<?> cls) {
        ArrayList arrayList = new ArrayList();
        do {
            for (Field field : cls.getDeclaredFields()) {
                arrayList.add(field);
            }
            cls = cls.getSuperclass();
            if (cls == Object.class) {
                break;
            }
        } while (cls != null);
        return arrayList;
    }

    /* renamed from: d */
    private static String m1382d(String str) {
        if (JmreportSqlUtils.m1403a(CommonUtils.getDatabaseType())) {
            for (String str2 : f793c.split(",")) {
                if (str.indexOf(str2) != -1) {
                    str = str.replace(str2, ExpConstant.BACKSLASH + str2);
                }
            }
        }
        return str;
    }

    /* renamed from: a */
    private static String m1383a(String str, String str2, Object obj, boolean z, Map<String, Object> map, String str3, String str4, String str5) {
        String str6;
        Object m1378a;
        if (map.containsKey(str)) {
            str = str + JmReportUtil.generateRandomString(5);
        }
        if (CommonConstant.MINIDAO.equals(str3)) {
            str6 = str2 + ":sqlParamsMap." + str;
        } else {
            str6 = str2 + ":" + str;
        }
        if ("like".equals(str4)) {
            m1378a = m1380a(obj, str5);
        } else {
            m1378a = m1378a(obj, z, str5);
        }
        map.put(str, m1378a);
        return str6;
    }

    /* renamed from: a */
    public static void m1384a(StringBuffer stringBuffer, String str, String str2, String str3, String str4) {
        if (JmreportSqlUtils.m1404b(str) && str2.toLowerCase().contains("date")) {
            stringBuffer.append(" to_date(");
        }
        if (CommonConstant.MINIDAO.equals(str3)) {
            stringBuffer.append(" :sqlParamsMap." + str4);
        } else {
            stringBuffer.append(" :" + str4);
        }
        if (JmreportSqlUtils.m1404b(str) && str2.toLowerCase().contains("date")) {
            stringBuffer.append(",'yyyy-MM-dd HH24:mi:ss')");
        }
    }

    /* renamed from: b */
    public static void m1385b(StringBuffer stringBuffer, String str, String str2, String str3, String str4) {
        if (str2.toLowerCase().contains("date")) {
            if (JmreportSqlUtils.m1404b(str)) {
                stringBuffer.append(" to_date(");
            } else if (JmreportSqlUtils.m1406d(str)) {
                stringBuffer.append(" TO_TIMESTAMP(");
            }
        }
        if (CommonConstant.MINIDAO.equals(str3)) {
            stringBuffer.append(" :sqlParamsMap." + str4);
        } else {
            stringBuffer.append(" :" + str4);
        }
        if (str2.toLowerCase().contains("date")) {
            if (JmreportSqlUtils.m1406d(str)) {
                stringBuffer.append(",'YYYY-MM-DD HH24:MI:SS')");
            } else if (JmreportSqlUtils.m1404b(str)) {
                stringBuffer.append(",'yyyy-MM-dd HH24:mi:ss')");
            }
        }
    }
}
