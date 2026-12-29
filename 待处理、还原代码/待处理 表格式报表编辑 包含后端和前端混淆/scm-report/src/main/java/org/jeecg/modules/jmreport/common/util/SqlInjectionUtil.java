package org.jeecg.modules.jmreport.common.util;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.dyndb.util.JmreportSqlUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/SqlInjectionUtil.class */
public class SqlInjectionUtil {

    /* renamed from: d */
    private static final String f269d = "exec |peformance_schema|information_schema|extractvalue|updatexml|geohash|gtid_subset|gtid_subtract|insert |alter |delete |grant |update |drop |master |truncate |declare |--|";

    /* renamed from: e */
    private static final String f270e = "exec |peformance_schema|information_schema|extractvalue|updatexml|geohash|gtid_subset|gtid_subtract|insert |select |delete |update |drop |count |chr |mid |master |truncate |char |declare |;|+|--";

    /* renamed from: g */
    private static final String[] f272g;

    /* renamed from: h */
    private static final Pattern f273h;

    /* renamed from: i */
    private static final String f274i = "--";

    /* renamed from: a */
    public static Map<String, String> f275a;

    /* renamed from: j */
    private static final String f276j = "请注意，存在SQL注入关键词---> {}";

    /* renamed from: k */
    private static final String f277k = "请注意，值可能存在SQL注入风险!--->";

    /* renamed from: l */
    private static final String f278l = "请注意，值可能存在SQL注入风险!---> {}";

    /* renamed from: m */
    private static Pattern f279m;

    /* renamed from: b */
    static final Pattern f280b;

    /* renamed from: c */
    private static final Logger f268c = LoggerFactory.getLogger(SqlInjectionUtil.class);

    /* renamed from: f */
    private static List<String> f271f = new ArrayList();

    static {
        f271f.add(ExpConstant.SEMICOLON);
        f271f.add("+");
        f271f.add(f274i);
        f272g = new String[]{"chr\\s*\\(", "mid\\s*\\(", " char\\s*\\(", "sleep\\s*\\(", "user\\s*\\(", "show\\s+tables", "user[\\s]*\\([\\s]*\\)", "show\\s+databases", "sleep\\(\\d*\\)", "sleep\\(.*\\)"};
        f273h = Pattern.compile("/\\*[\\s\\S]*\\*/");
        f275a = new HashMap();
        f275a.put(JmConst.EXPORT_REPORT_KEY, JmConst.PDF_RIDE);
        f275a.put("jimu_report_category", JmConst.PDF_RIDE);
        f275a.put(JmConst.EXPORT_DATASOURCE_KEY, JmConst.PDF_RIDE);
        f275a.put("jimu_report_db", JmConst.PDF_RIDE);
        f275a.put("jimu_report_db_field", JmConst.PDF_RIDE);
        f275a.put(JmConst.EXPORT_DBPARAM_KEY, JmConst.PDF_RIDE);
        f275a.put("jimu_report_export_log", JmConst.PDF_RIDE);
        f275a.put(JmConst.EXPORT_LINK_KEY, JmConst.PDF_RIDE);
        f275a.put("jimu_report_map", JmConst.PDF_RIDE);
        f275a.put("jimu_report_share", JmConst.PDF_RIDE);
        f279m = Pattern.compile("^[a-zA-Z][a-zA-Z0-9_]{0,63}$");
        f280b = Pattern.compile("^[a-zA-Z0-9_]+$");
    }

    public static void specialFilterContentForOnlineReport(String value) {
        f269d.split(JmConst.JSON_CELL_TXT_SORT_SUFFIX);
        m126a(value, f269d);
    }

    /* renamed from: a */
    public static void m125a(String... strArr) {
        for (String str : strArr) {
            if (!OkConvertUtils.isEmpty(str)) {
                m126a(str, f270e);
            }
        }
    }

    /* renamed from: a */
    public static void m126a(String str, String str2) {
        String[] split = str2.split(JmConst.JSON_CELL_TXT_SORT_SUFFIX);
        if (str == null || JmConst.STRING_EMPTY.equals(str)) {
            return;
        }
        m128a(str);
        String lowerCase = str.toLowerCase();
        if (m127d(lowerCase)) {
            return;
        }
        String replaceAll = lowerCase.replaceAll("/\\*.*\\*/", JmConst.STRING_EMPTY);
        for (int i = 0; i < split.length; i++) {
            if (m132b(replaceAll, split[i])) {
                f268c.error(f276j, split[i]);
                f268c.error(f278l, replaceAll);
                throw new JimuReportException(1001, f277k + replaceAll);
            }
        }
        for (String str3 : f272g) {
            if (Pattern.matches(".*" + str3 + ".*", replaceAll)) {
                f268c.error(f276j, str3);
                f268c.error(f278l, replaceAll);
                throw new RuntimeException(f277k + replaceAll);
            }
        }
    }

    /* renamed from: d */
    private static boolean m127d(String str) {
        return Arrays.stream(JmreportSqlUtils.getAllSql()).anyMatch(str2 -> {
            return str2.toLowerCase().equals(str);
        });
    }

    /* renamed from: a */
    public static void m128a(String str) {
        if (str.contains(f274i)) {
            f268c.error("请注意，SQL中不允许含注释，有安全风险！");
            throw new JimuReportException("请注意，SQL中不允许含注释，有安全风险！");
        }
        if (f273h.matcher(str).find()) {
            f268c.error("请注意，SQL中不允许含注释，有安全风险！");
            throw new JimuReportException("请注意，SQL中不允许含注释，有安全风险！");
        }
    }

    /* renamed from: b */
    public static String m129b(String str) {
        String trim = str.trim();
        if (!f279m.matcher(trim).matches()) {
            String str2 = "表名不合法，存在SQL注入风险!--->" + trim;
            f268c.error(str2);
            throw new JimuReportException(str2);
        }
        specialFilterContentForOnlineReport(trim);
        return trim;
    }

    /* renamed from: c */
    public static String m130c(String str) {
        String trim = str.trim();
        if (trim.contains(JmConst.COMMA)) {
            return m131b(trim.split(JmConst.COMMA));
        }
        if (!f280b.matcher(trim).matches()) {
            String str2 = "字段不合法，存在SQL注入风险!--->" + trim;
            f268c.error(str2);
            throw new JimuReportException(str2);
        }
        specialFilterContentForOnlineReport(trim);
        return trim;
    }

    /* renamed from: b */
    public static String m131b(String... strArr) {
        for (String str : strArr) {
            m130c(str);
        }
        return String.join(JmConst.COMMA, strArr);
    }

    /* renamed from: b */
    private static boolean m132b(String str, String str2) {
        if (str.startsWith(str2.trim())) {
            return true;
        }
        if (str.contains(str2)) {
            String str3 = " " + str2;
            if (f271f.contains(str2)) {
                str3 = str2;
            }
            if (str.contains(str3)) {
                return true;
            }
//            for (String str4 : (List) C0032e.m256a("\\s+\\S+" + str2, str, 0, new ArrayList())) {
//                if (str4.contains("%") || str4.contains("+") || str4.contains("#") || str4.contains("/") || str4.contains(JmConst.RIGHT_BRACKET)) {
//                    return true;
//                }
//            }
            for (String str4 : (List<String>) CommonUtils.regexFindAll("\\s+\\S+" + str2, str, 0, new ArrayList())) {
                if (str4.contains("%") || str4.contains("+") || str4.contains("#") || str4.contains("/") || str4.contains(JmConst.RIGHT_BRACKET)) {
                    return true;
                }
            }
            return false;
        }
        return false;
    }

    /* renamed from: a */
    public static void m133a(String str, String... strArr) {
        String m135e = m135e(str);
        String str2 = f275a.get(m135e);
        boolean z = true;
        if (str2 != null) {
            if (JmConst.PDF_RIDE.equals(str2)) {
                z = false;
                f268c.warn("sql黑名单校验，表【" + str + "】禁止查询");
            } else if (m134a(m135e, str2, strArr)) {
                z = false;
            }
        }
        if (!z) {
            throw new JimuReportException(1001, "请注意，值可能存在SQL注入风险!--->sql黑名单校验，表【" + str + "】禁止查询");
        }
    }

    /* renamed from: a */
    public static boolean m134a(String str, String str2, String[] strArr) {
        for (String str3 : str2.split(JmConst.COMMA)) {
            for (String str4 : strArr) {
                if (str3.equals(str4)) {
                    f268c.warn("sql黑名单校验，表【" + str + "】中字段【" + str4 + "】禁止查询");
                    return true;
                }
            }
        }
        return false;
    }

    /* renamed from: e */
    private static String m135e(String str) {
        String trim = str.split("\\s+(?i)where\\s+")[0].trim();
        if (trim.contains(JmConst.DIAN)) {
            trim = trim.substring(trim.indexOf(JmConst.DIAN) + 1, trim.length()).trim();
        }
        if (trim.contains(" ")) {
            trim = trim.substring(0, trim.indexOf(" ")).trim();
        }
        return trim.replaceAll("\\s+|\\(|\\)|`", JmConst.STRING_EMPTY);
    }
}
