package org.jeecg.modules.jmreport.desreport.util;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.awt.image.BufferedImage;
import java.awt.image.ImageObserver;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.Reader;
import java.lang.annotation.Annotation;
import java.lang.reflect.Field;
import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Modifier;
import java.math.BigDecimal;
import java.net.InetAddress;
import java.net.MalformedURLException;
import java.net.URL;
import java.net.UnknownHostException;
import java.sql.Blob;
import java.sql.Clob;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import javax.imageio.ImageIO;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.apache.commons.compress.utils.IOUtils;
import org.jeecg.modules.jmreport.api.JmReportTokenServiceI;
import org.jeecg.modules.jmreport.api.data.IDataSetFactory;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.JmExtJsonConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.JmDictModel;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.ExcelUtil;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.common.util.SqlInjectionUtil;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.config.oss.dto.Firewall;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDb;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbField;
import org.jeecg.modules.jmreport.desreport.express.ExpressHandler;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.jeecg.modules.jmreport.desreport.render.utils.FreeMarkerUtils;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;
import org.jeecg.modules.jmreport.dyndb.query.QueryGenerator;
import org.jeecg.modules.jmreport.dyndb.util.JmreportSqlUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.util.CollectionUtils;

/* compiled from: JmReportUtil.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.h */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/h.class */
public class JmReportUtil {

    /* renamed from: e */
    private static final Logger log = LoggerFactory.getLogger(JmReportUtil.class);

    /* renamed from: f */
    private static ConcurrentHashMap<String, Long> f648f = new ConcurrentHashMap<>();

    /* renamed from: g */
    private static JmReportTokenClient f649g;

    /* renamed from: h */
    private static JmReportBaseConfig f650h;

    /* renamed from: i */
    private static IpWhitelistValidator f651i;

    /* renamed from: a */
    public static final String f652a = " where ";

    /* renamed from: b */
    public static final String f653b = " and ";

    /* renamed from: c */
    public static final String f654c = " or ";

    /* renamed from: d */
    public static final String f655d = "0";

    /* renamed from: j */
    private static Boolean f656j;
    private static IpWhitelistValidator validator;

    static {
        f656j = false;
        try {
            Class.forName("org.jeecg.common.api.vo.Result");
            Class.forName("org.jeecg.common.aspect.DictAspect");
            f656j = true;
        } catch (Exception e) {
        }
    }

    /* renamed from: a */
    public static boolean isListNotEmpty(List list) {
        return list != null && list.size() > 0;
    }

    /* renamed from: a */
    public static JSONObject sortJsonObject(JSONObject jSONObject) {
        if (jSONObject == null) {
            return null;
        }
        ArrayList<Integer> arrayList = new ArrayList();
        for (String str : jSONObject.keySet()) {
            if (OkConvertUtils.isNotEmpty(str) && !JmConst.NAN.equals(str) && !"len".equals(str) && !JmConst.JSON_CELLS.equals(str)) {
                arrayList.add(Integer.valueOf(Integer.parseInt(str)));
            }
        }
        Collections.sort(arrayList);
        JSONArray jSONArray = new JSONArray();
        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        for (Integer num : arrayList) {
            JSONObject jSONObject3 = jSONObject.getJSONObject(String.valueOf(num));
            jSONArray.add(jSONObject3);
            jSONObject2.put(String.valueOf(num), jSONObject3);
        }
        return jSONObject2;
    }

    /* renamed from: b */
    public static List<Map<String, Object>> convertListMap(List<Map<String, Object>> list) {
        if (OkConvertUtils.isEmpty(list)) {
            return null;
        }
        ArrayList arrayList = new ArrayList();
        for (Map<String, Object> map : list) {
            if (map != null) {
                LinkedHashMap linkedHashMap = new LinkedHashMap(5);
                for (String str : map.keySet()) {
                    Object obj = map.get(str);
                    if (obj instanceof Clob) {
                        obj = clobToString((Clob) obj);
                    } else if (obj instanceof byte[]) {
                        obj = new String((byte[]) obj);
                    } else if (obj instanceof Blob) {
                        if (obj != null) {
                            try {
                                Blob blob = (Blob) obj;
                                obj = new String(blob.getBytes(1L, (int) blob.length()), "UTF-8");
                            } catch (Exception e) {
                                e.printStackTrace();
                            }
                        }
                    } else if (obj instanceof LocalDateTime) {
                        obj = formatLocalDateTime((LocalDateTime) obj);
                    } else if (obj instanceof Timestamp) {
                        obj = formatLocalDateTime(((Timestamp) obj).toLocalDateTime());
                    }
                    String lowerCase = str.toLowerCase();
                    if (obj != null && obj.toString().matches("^[\\s\\S]*\\.0+$")) {
                        obj = obj.toString();
                    }
                    linkedHashMap.put(lowerCase, obj);
                }
                arrayList.add(linkedHashMap);
            }
        }
        return arrayList;
    }

    /* renamed from: a */
    public static String clobToString(Clob clob) {
        String str = JmConst.STRING_EMPTY;
        try {
            Reader characterStream = clob.getCharacterStream();
            char[] cArr = new char[(int) clob.length()];
            characterStream.read(cArr);
            str = new String(cArr);
            characterStream.close();
        } catch (IOException e) {
            e.printStackTrace();
        } catch (SQLException e2) {
            e2.printStackTrace();
        }
        return str;
    }

    /* renamed from: a */
    private static void appendCondition(String str, String str2, String str3, StringBuffer stringBuffer, Map<String, Object> map, String str4, String str5) {
        if (map.containsKey(str4)) {
            str4 = str4 + generateRandomString(5);
        }
        QueryGenerator.m1385b(stringBuffer, str3, str, str5, str4);
        map.put(str4, str2);
    }

    /* renamed from: a */
    public static boolean addQueryCondition(String str, String str2, JmReportDbField jmReportDbField, JSONObject jSONObject, StringBuffer stringBuffer, Map<String, Object> map, String str3, boolean z) {
        String fieldName = jmReportDbField.getFieldName();
        String str4 = str + "__" + fieldName;
        String widgetType = jmReportDbField.getWidgetType();
        String str5 = JmConst.STRING_EMPTY;
        if (z) {
            str5 = QueryUtils.SQL_AND;
        }
        if (JmConst.QUERY_MODE_RANGE.equals(jmReportDbField.getSearchMode())) {
            Object obj = jSONObject.get(str4 + "_begin");
            if (obj != null) {
                String obj2 = obj.toString();
                if (!JmConst.STRING_EMPTY.equals(obj2)) {
                    stringBuffer.append(str5 + fieldName + QueryUtils.SQL_GREATER_EQUAL);
                    appendCondition(widgetType, obj2, str2, stringBuffer, map, fieldName, str3);
                    str5 = QueryUtils.SQL_AND;
                    z = true;
                }
            }
            Object obj3 = jSONObject.get(str4 + "_end");
            if (obj3 != null) {
                String obj4 = obj3.toString();
                if (!JmConst.STRING_EMPTY.equals(obj4)) {
                    stringBuffer.append(str5 + fieldName + QueryUtils.SQL_LESS_EQUAL);
                    appendCondition(widgetType, obj4, str2, stringBuffer, map, fieldName, str3);
                    z = true;
                }
            }
        } else {
            Object obj5 = jSONObject.get(str4);
            if (obj5 != null) {
                if (!JmConst.STRING_EMPTY.equals(obj5.toString())) {
                    stringBuffer.append(str5);
                    if (JmreportSqlUtils.m1404b(str2) && widgetType.toLowerCase().indexOf("date") >= 0) {
                        stringBuffer.append(fieldName + "=");
                        if (map.containsKey(fieldName)) {
                            fieldName = fieldName + generateRandomString(5);
                        }
                        QueryGenerator.m1385b(stringBuffer, str2, widgetType, str3, fieldName);
                        map.put(fieldName, obj5);
                    } else if (JmreportSqlUtils.m1406d(str2) && widgetType.toLowerCase().indexOf("date") >= 0) {
                        stringBuffer.append(fieldName + "=");
                        if (map.containsKey(fieldName)) {
                            fieldName = fieldName + generateRandomString(5);
                        }
                        QueryGenerator.m1385b(stringBuffer, str2, widgetType, str3, fieldName);
                        map.put(fieldName, obj5);
                    } else {
                        stringBuffer.append(QueryGenerator.m1376a(fieldName, JmConst.STRING_EMPTY, obj5, !"number".equals(widgetType), map, str3, str2));
                    }
                }
                z = true;
            }
        }
        return z;
    }

    /* renamed from: a */
    public static String sanitizeSql(String str, Map<String, Object> map) {
        if (str == null || JmConst.STRING_EMPTY.equals(str)) {
            throw new JimuReportException("sql为空");
        }
        if (str.endsWith(ExpConstant.SEMICOLON)) {
            str = str.substring(0, str.length() - 1);
        }
        SqlInjectionUtil.specialFilterContentForOnlineReport(str);
        return replacePlaceholders(replaceHashPlaceholders(str, map), "\\$");
    }

    /* renamed from: a */
    public static String processSqlWithParams(String str, Map<String, Object> map, JSONArray jSONArray, Map<String, Object> map2, String str2, Boolean bool) {
        if (str == null || JmConst.STRING_EMPTY.equals(str)) {
            throw new JimuReportException("sql为空");
        }
        if (str.endsWith(ExpConstant.SEMICOLON)) {
            str = str.substring(0, str.length() - 1);
        }
        SqlInjectionUtil.specialFilterContentForOnlineReport(str);
        return replacePlaceholders(processSqlWithJsonParams(jSONArray, replaceHashPlaceholders(str, map), map2, str2, bool), "\\$");
    }

    /* renamed from: a */
    public static String replacePlaceholders(String str, String str2) {
        String replaceAll = str.replaceAll("(?i) where ", f652a).replaceAll("(?i) and ", f653b).replaceAll("(?i) or ", f654c).replaceAll("\n", " ").replaceAll("\t", " ");
        Matcher matcher = Pattern.compile("(,\\s*|\\s*(\\w|\\.)+\\s*[^, ]+ *\\S*)" + str2 + "\\{\\w+\\}\\S*").matcher(replaceAll);
        while (matcher.find()) {
            String group = matcher.group();
            if (group.indexOf(f652a) != -1) {
                replaceAll = replaceAll.replace(group, group.substring(0, group.indexOf(f652a)) + " where 1=1");
            } else if (group.indexOf(f653b) != -1) {
                String substring = group.substring(group.indexOf("and"));
                if (substring.indexOf("(") != -1) {
                    replaceAll = replaceAll.replace(substring.substring(substring.indexOf("(") + 1), " 1=1 ");
                } else {
                    replaceAll = replaceAll.replace(substring, "and 1=1");
                }
            } else if (group.indexOf(f654c) != -1) {
                String substring2 = group.substring(group.indexOf("or"));
                if (substring2.indexOf("(") != -1) {
                    replaceAll = replaceAll.replace(substring2.substring(substring2.indexOf("(") + 1), " 1=1 ");
                } else {
                    replaceAll = replaceAll.replace(substring2, "or 1=1");
                }
            } else if (group.startsWith(JmConst.COMMA)) {
                replaceAll = replaceAll.replace(group, " ,1 ");
            } else {
                String m1178f = wrapSqlCall(replaceAll);
                if (!replaceAll.contains("case") && OkConvertUtils.isEmpty(m1178f)) {
                    if (!group.startsWith("(") && group.endsWith(JmConst.RIGHT_BRACKET)) {
                        group = group.substring(0, group.length() - 1);
                    }
                    replaceAll = replaceAll.replace(group, " 1=1 ");
                }
            }
        }
        return replaceAll.replaceAll("(?i)\\(\\s*1=1\\s*(AND|OR)", "(").replaceAll("(?i)(AND|OR)\\s*1=1", JmConst.STRING_EMPTY);
    }

    public static Map<String, Object> getSystemParam() {
        initializeTokenClient();
        Map<String, Object> userInformation = f649g.getUserInformation(null);
        if (OkConvertUtils.isEmpty(userInformation)) {
            userInformation = new HashMap(4);
        }
        Date date = new Date();
        if (userInformation.get(JmReportTokenServiceI.SYS_DATE) == null) {
            userInformation.put(JmReportTokenServiceI.SYS_DATE, CommonUtils.formatDate(date));
        }
        if (userInformation.get(JmReportTokenServiceI.SYS_DATE_TIME) == null) {
            userInformation.put(JmReportTokenServiceI.SYS_DATE_TIME, CommonUtils.formatDateTime(date));
        }
        return userInformation;
    }

    /* renamed from: b */
    public static String replaceHashPlaceholders(String str, Map<String, Object> map) {
        if (map != null) {
            Set<String> m1155a = extractHashPlaceholders(str);
            if (null != m1155a && m1155a.size() > 0) {
                for (String str2 : m1155a) {
                    if (map.get(str2) != null) {
                        str = str.replace(ExpConstant.HASH_PLACEHOLDER + str2 + "}", map.get(str2).toString());
                    } else {
                        str = str.replace(ExpConstant.HASH_PLACEHOLDER + str2 + "}", JmConst.STRING_EMPTY);
                    }
                }
            }
        } else {
            str = replacePlaceholders(str, "\\#");
        }
        return str;
    }

    /* renamed from: a */
    public static Set<String> extractHashPlaceholders(String str) {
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

    /* renamed from: b */
    public static List<String> extractDollarPlaceholders(String str) {
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        ArrayList arrayList = new ArrayList();
        Matcher matcher = Pattern.compile("\\$\\{\\w+\\}").matcher(str);
        while (matcher.find()) {
            String group = matcher.group();
            arrayList.add(group.substring(group.indexOf("{") + 1, group.indexOf("}")));
        }
        return arrayList;
    }

    /* renamed from: a */
    public static String replaceDomainUrl(String str, Map<String, Object> map, String str2) {
        String m1159a = getDomainUrl(JimuSpringContextUtils.getHttpServletRequest());
        try {
            if (OkConvertUtils.isNotEmpty(str2)) {
                m1159a = str2;
            }
        } catch (Exception e) {
        }
        return replaceHashPlaceholders(replacePattern(replacePattern(replacePattern(replacePattern(str, "\\{\\{\\s*domainURL\\s*\\}\\}", m1159a), "#\\{\\s*domainURL\\s*\\}", m1159a), "#\\{\\s*sys_base_path\\s*\\}", m1159a), "#\\{\\s*api_base_path\\s*\\}", str2), map);
    }

    /* renamed from: a */
    private static String replacePattern(String str, String str2, String str3) {
        if (Pattern.compile(str2).matcher(str).find()) {
            str = str.replaceAll(str2, str3);
        }
        return str;
    }

    /* renamed from: a */
    public static String getDomainUrl(HttpServletRequest httpServletRequest) {
        String header = httpServletRequest.getHeader(CommonConstant.X_GATEWAY_BASE_PATH);
        if (OkConvertUtils.isNotEmpty(header)) {
            return header;
        }
        return httpServletRequest.getScheme() + "://" + httpServletRequest.getServerName() + ":" + httpServletRequest.getServerPort() + httpServletRequest.getContextPath();
    }

    /* renamed from: b */
    public static String getApiResponse(String str, String str2) {
        HttpHeaders m1172a = getCustomHeaders();
        if (m1172a == null) {
            m1172a = new HttpHeaders();
            if (OkConvertUtils.isEmpty(str2) && f649g != null) {
                str2 = f649g.getToken();
            }
            m1172a.add("X-Access-Token", str2);
            m1172a.add("token", str2);
        }
        addTenantHeaders(m1172a);
        validateUrl(str);
        setHttpSession(m1172a);
        try {
            return (String) RestTemplateUtils.m1279a(str, m1172a, String.class, new Object[0]).getBody();
        } catch (Exception e) {
            log.error("GET 请求url=" + str + " , api调用专用 error: " + e.getMessage());
            return null;
        }
    }

    /* renamed from: a */
    public static String postApiResponse(String str, String str2, Map<String, Object> map) {
        HttpHeaders m1172a = getCustomHeaders();
        if (m1172a == null) {
            m1172a = new HttpHeaders();
            if (OkConvertUtils.isEmpty(str2) && f649g != null) {
                str2 = f649g.getToken();
            }
            m1172a.add("X-Access-Token", str2);
            m1172a.add("token", str2);
        }
        addTenantHeaders(m1172a);
        validateUrl(str);
        setHttpSession(m1172a);
        try {
            return (String) RestTemplateUtils.m1287a(str, m1172a, map, String.class, new Object[0]).getBody();
        } catch (Exception e) {
            log.error("POST请求 URL=" + str + " , api调用专用 error: " + e.getMessage());
            return null;
        }
    }

    /* JADX WARN: Code restructure failed: missing block: B:37:0x00ce, code lost:
    
        if (null == org.jeecg.modules.jmreport.desreport.util.C0121h.f651i) goto L41;
     */
    /* JADX WARN: Code restructure failed: missing block: B:39:0x00dc, code lost:
    
        if (org.jeecg.modules.jmreport.desreport.util.C0121h.f651i.m1209a(r0.getHostAddress()) == false) goto L41;
     */
    /* JADX WARN: Code restructure failed: missing block: B:40:0x00df, code lost:
    
        r0 = true;
     */
    /* JADX WARN: Code restructure failed: missing block: B:42:0x00e8, code lost:
    
        if (r0 == false) goto L45;
     */
    /* JADX WARN: Code restructure failed: missing block: B:48:0x00f7, code lost:
    
        throw new org.jeecg.modules.jmreport.common.expetion.JimuReportException("安全模式下,不允许调用白名单外的内网接口");
     */
    /* JADX WARN: Code restructure failed: missing block: B:50:0x00e3, code lost:
    
        r0 = false;
     */
    /* renamed from: c */
    /*
        Code decompiled incorrectly, please refer to instructions dump.
        To view partially-correct code enable 'Show inconsistent code' option in preferences
    */
    public static void validateUrl(String var0) {

        if (null == f650h) {
            f650h = (JmReportBaseConfig)JimuSpringContextUtils.getBean(JmReportBaseConfig.class);
        }
        Firewall var1 = f650h.getFirewall();
        if (var1 != null && !"dev".equals(var1.getLowCodeMode())) {
            List var2 = var1.getApiDsIpWhite();
            if (OkConvertUtils.isNotEmpty(var2) && validator == null) {
                validator = new IpWhitelistValidator(var2);
            }

            try {
                URL var3 = new URL(var0);
                String var4 = var3.getHost();
                InetAddress[] var5 = InetAddress.getAllByName(var4);
                InetAddress[] var6 = var5;
                int var7 = var5.length;

                for(int var8 = 0; var8 < var7; ++var8) {
                    InetAddress var9 = var6[var8];
                    byte[] var10 = var9.getAddress();
                    boolean var11 = var10[0] == 127 || var10[0] == 10 || var10[0] == -84 && var10[1] >= 16 && var10[1] <= 31 || var10[0] == -64 && var10[1] == -88;
                    if (var11) {
                        boolean var12 = null != validator && validator.m1209a(var9.getHostAddress());
                        if (!var12) {
                            throw new JimuReportException("安全模式下,不允许调用白名单外的内网接口");
                        }
                        break;
                    }
                }
            } catch (MalformedURLException var13) {
                log.error("无效的URL: {}", var0, var13);
            } catch (UnknownHostException var14) {
                log.error("无法解析主机: {}", var14.getMessage(), var14);
            }

        }
    }

    /* compiled from: JmReportUtil.java */
    /* renamed from: org.jeecg.modules.jmreport.desreport.util.h$a */
    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/h$a.class */
    static class IpWhitelistValidator {

        /* renamed from: a */
        private final Set<String> f657a = new HashSet();

        /* renamed from: b */
        private final Set<String> f658b = new HashSet();

        public IpWhitelistValidator(List<String> list) {
            for (String str : list) {
                if (!OkConvertUtils.isEmpty(str)) {
                    if (str.contains("/")) {
                        this.f658b.add(str);
                    } else {
                        this.f657a.add(str);
                    }
                }
            }
        }

        /* renamed from: a */
        public boolean m1209a(String str) {
            if (this.f657a.contains(str)) {
                return true;
            }
            Iterator<String> it = this.f658b.iterator();
            while (it.hasNext()) {
                if (m1210a(str, it.next())) {
                    return true;
                }
            }
            return false;
        }

        /* renamed from: a */
        private boolean m1210a(String str, String str2) {
            String[] split = str2.split("/");
            String str3 = split[0];
            int parseInt = Integer.parseInt(split[1]);
            int m1211b = m1211b(str);
            int m1211b2 = m1211b(str3);
            int i = -(1 << (32 - parseInt));
            return (m1211b & i) == (m1211b2 & i);
        }

        /* renamed from: b */
        private int m1211b(String str) {
            int i = 0;
            for (String str2 : str.split("\\.")) {
                i = (i << 8) | Integer.parseInt(str2);
            }
            return i;
        }
    }

    /* renamed from: a */
    public static String postJsonResponse(String str, String str2, JSONObject jSONObject) {
        HashMap hashMap = new HashMap(5);
        if (jSONObject != null) {
            for (Map.Entry entry : jSONObject.entrySet()) {
                hashMap.put(entry.getKey(), entry.getValue());
            }
        }
        return postApiResponse(str, str2, hashMap);
    }

    /* renamed from: a */
    private static boolean isValidImage(InputStream inputStream) {
        if (inputStream == null) {
            return false;
        }
        try {
            BufferedImage read = ImageIO.read(inputStream);
            if (read != null && read.getWidth((ImageObserver) null) > 0) {
                if (read.getHeight((ImageObserver) null) > 0) {
                    return true;
                }
            }
            return false;
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return false;
        } finally {
        }
    }

    /* renamed from: a */
    public static void downloadImage(String str, File file) {
        InputStream inputStream = null;
        OutputStream outputStream = null;
        try {
            try {
                try {
                    ByteArrayInputStream byteArrayInputStream = new ByteArrayInputStream((byte[]) RestTemplateUtils.m1275a(str, byte[].class).getBody());
                    ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
                    IOUtils.copy(byteArrayInputStream, byteArrayOutputStream);
                    if (!isValidImage(new ByteArrayInputStream(byteArrayOutputStream.toByteArray()))) {
                        throw new JimuReportException("图片格式非法，存在安全漏洞风险！");
                    }
                    ByteArrayInputStream byteArrayInputStream2 = new ByteArrayInputStream(byteArrayOutputStream.toByteArray());
                    FileOutputStream fileOutputStream = new FileOutputStream(file);
                    byte[] bArr = new byte[1024];
                    while (true) {
                        int read = byteArrayInputStream2.read(bArr, 0, 1024);
                        if (read == -1) {
                            break;
                        } else {
                            fileOutputStream.write(bArr, 0, read);
                        }
                    }
                    fileOutputStream.flush();
                    if (byteArrayInputStream2 != null) {
                        try {
                            byteArrayInputStream2.close();
                        } catch (IOException e) {
                            e.printStackTrace();
                        }
                    }
                    if (fileOutputStream != null) {
                        try {
                            fileOutputStream.close();
                        } catch (IOException e2) {
                            e2.printStackTrace();
                        }
                    }
                } catch (FileNotFoundException e3) {
                    e3.printStackTrace();
                    if (0 != 0) {
                        try {
                            inputStream.close();
                        } catch (IOException e4) {
                            e4.printStackTrace();
                        }
                    }
                    if (0 != 0) {
                        try {
                            outputStream.close();
                        } catch (IOException e5) {
                            e5.printStackTrace();
                        }
                    }
                }
            } catch (IOException e6) {
                e6.printStackTrace();
                if (0 != 0) {
                    try {
                        inputStream.close();
                    } catch (IOException e7) {
                        e7.printStackTrace();
                    }
                }
                if (0 != 0) {
                    try {
                        outputStream.close();
                    } catch (IOException e8) {
                        e8.printStackTrace();
                    }
                }
            }
        } catch (Throwable th) {
            if (0 != 0) {
                try {
                    inputStream.close();
                } catch (IOException e9) {
                    e9.printStackTrace();
                }
            }
            if (0 != 0) {
                try {
                    outputStream.close();
                } catch (IOException e10) {
                    e10.printStackTrace();
                }
            }
            throw th;
        }
    }

    /* renamed from: q */
    private static String extractToken(String str) {
        int indexOf;
        if (str.indexOf("token") < 0 || (indexOf = str.indexOf(JmConst.API_QUESTION_MARK)) < 0) {
            return null;
        }
        String[] split = str.substring(indexOf + 1).split(JmConst.ALSO);
        String str2 = null;
        int length = split.length;
        int i = 0;
        while (true) {
            if (i >= length) {
                break;
            }
            String[] split2 = split[i].split("=");
            if (!split2[0].equals("token")) {
                i++;
            } else {
                str2 = split2[1];
                break;
            }
        }
        return str2;
    }

    /* renamed from: c */
    public static Object getObject(String str, String str2) {
        if (OkConvertUtils.isNotEmpty(str2)) {
            Object obj = null;
            if (JmConst.JAVA_CLASS.equals(str)) {
                try {
                    obj = getClassByName(str2).newInstance();
                } catch (IllegalAccessException e) {
                    log.error(e.getMessage(), e);
                } catch (InstantiationException e2) {
                    log.error(e2.getMessage(), e2);
                }
            } else if (JmConst.SPRING_KEY.equals(str)) {
                obj = JimuSpringContextUtils.getBean(str2);
            }
            return obj;
        }
        return null;
    }

    /* renamed from: d */
    public static Class getClassByName(String str) {
        try {
            return Class.forName(str);
        } catch (ClassNotFoundException e) {
            e.printStackTrace();
            throw new RuntimeException(str + " not found!");
        }
    }

    /* renamed from: d */
    public static IDataSetFactory getDataSetFactory(String str, String str2) {
        Object m1167c = getObject(str, str2);
        if (m1167c != null && (m1167c instanceof IDataSetFactory)) {
            return (IDataSetFactory) m1167c;
        }
        return null;
    }

    /* renamed from: a */
    public static List<Map<String, Object>> createDataList(IDataSetFactory iDataSetFactory, Map<String, Object> map, Boolean bool) {
        List<?> createData;
        if (bool.booleanValue()) {
            createData = iDataSetFactory.createPageData(map).getRecords();
        } else {
            createData = iDataSetFactory.createData(map);
        }
        ArrayList arrayList = null;
        if (createData != null && createData.size() > 0) {
            arrayList = new ArrayList();
            int i = 1;
            Iterator it = ((Map) createData.get(0)).entrySet().iterator();
            while (it.hasNext()) {
                String str = (String) ((Map.Entry) it.next()).getKey();
                LinkedHashMap linkedHashMap = new LinkedHashMap();
                linkedHashMap.put(JmConst.FIELD_NAME, str);
                linkedHashMap.put(JmConst.FIELD_TEXT, str);
                linkedHashMap.put(JmConst.WIDGET_TYPE, JmConst.WIDGET_TYPE_STRING);
                int i2 = i;
                i++;
                linkedHashMap.put(JmConst.ORDER_NUM, Integer.valueOf(i2));
                arrayList.add(linkedHashMap);
            }
        }
        return arrayList;
    }

    /* renamed from: b */
    public static Map<String, Object> jsonToMap(JSONObject jSONObject) {
        HashMap hashMap = new HashMap(5);
        for (Map.Entry entry : jSONObject.entrySet()) {
            hashMap.put(entry.getKey(), entry.getValue());
        }
        return hashMap;
    }

    /* renamed from: a */
    private static HttpHeaders getCustomHeaders() {
        HttpHeaders httpHeaders = null;
        initializeTokenClient();
        if (f649g != null) {
            httpHeaders = f649g.customApiHeader();
        }
        return httpHeaders;
    }

    /* renamed from: b */
    private static void initializeTokenClient() {
        if (f649g == null) {
            f649g = (JmReportTokenClient) JimuSpringContextUtils.getBean(JmReportTokenClient.class);
        }
    }

    /* renamed from: e */
    public static String sanitizeJsonString(String str) {
        return str.replaceAll("\\{\"", "{'").replaceAll("\":\"", "':'").replaceAll("\",\"", "','").replaceAll("\":", "':").replaceAll(",\"", ",'").replaceAll("\"\\}", "'}").replaceAll("\"", JmConst.STRING_EMPTY).replaceAll(" ", JmConst.STRING_EMPTY).replaceAll("'", "\"").replaceAll("\\\\", JmConst.STRING_EMPTY);
    }

    /* renamed from: a */
    public static String formatDate(String str, SimpleDateFormat simpleDateFormat) {
        if (PatternConst.f669b.matcher(str).find()) {
            return simpleDateFormat.format(new Date(Long.valueOf(str).longValue()));
        }
        return JmConst.STRING_EMPTY;
    }

    /* renamed from: a */
    public static String formatDecimal(String str, Integer num) {
        double d;
        DecimalFormat decimalFormat = new DecimalFormat(ExcelUtil.formatDecimalPlaces(num, "###,##0", str));
        try {
            d = Double.parseDouble(str);
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            d = 0.0d;
        }
        return decimalFormat.format(d);
    }

    /* renamed from: a */
    public static boolean isValidDate(int i, String str, String str2) {
        if (str == null || str.length() != i) {
            return false;
        }
        SimpleDateFormat simpleDateFormat = new SimpleDateFormat(str2);
        try {
            return str.equals(simpleDateFormat.format(simpleDateFormat.parse(str)));
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return false;
        }
    }

    /* renamed from: f */
    public static String wrapSqlCall(String str) {
        if (null == str || str.isEmpty()) {
            return null;
        }
        String trim = str.toLowerCase().trim();
        if (trim.startsWith(JmConst.START_CALL) || trim.startsWith("exec")) {
            StringBuilder sb = new StringBuilder(str.length() + 10);
            sb.append("{");
            sb.append(str.trim());
            sb.append("}");
            return sb.toString();
        }
        return null;
    }

    /* renamed from: b */
    public static String m1179b(String str, Integer num) {
        double d;
        DecimalFormat decimalFormat = new DecimalFormat(ExcelUtil.formatDecimalPlaces(num, "###,##0", str));
        try {
            d = Double.parseDouble(str);
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            d = 0.0d;
        }
        return decimalFormat.format(d);
    }

    /* renamed from: c */
    public static String formatPercentage(String str, Integer num) {
        return new DecimalFormat(ExcelUtil.formatDecimalPlaces(num, "###,##0", str)).format(new BigDecimal(str)) + "%";
    }

    /* renamed from: e */
    public static String getDateFormatType(String str, String str2) {
        if ("date".equals(str)) {
            if (str2 == null || JmConst.STRING_EMPTY.equals(str2)) {
                return "date";
            }
            if (JmConst.DATE_FORMAT_TYPE_1.equalsIgnoreCase(str2)) {
                return "datetime";
            }
            if (JmConst.DATE_FORMAT_TYPE_2.equalsIgnoreCase(str2)) {
                return "date";
            }
            if ("yyyy".equalsIgnoreCase(str2)) {
                return JmConst.CELL_FORMAT_YEAR;
            }
            if (JmConst.DATE_FORMAT_TYPE_4.equalsIgnoreCase(str2)) {
                return JmConst.CELL_FORMAT_MONTH;
            }
            if ("MM".equals(str2)) {
                return JmConst.CELL_FORMAT_MONTH;
            }
            if ("dd".equals(str2)) {
                return "date";
            }
            if (PatternConst.f672e.matcher(str2).find()) {
                return JmConst.CELL_FORMAT_TIME;
            }
            return "datetime";
        }
        return str;
    }

    /* renamed from: g */
    public static JSONObject parseUrlParams(String str) {
        JSONObject jSONObject = new JSONObject();
        if (str != null && str.indexOf(JmConst.API_QUESTION_MARK) > 0) {
            for (String str2 : str.substring(str.indexOf(JmConst.API_QUESTION_MARK) + 1).split(JmConst.ALSO)) {
                String[] split = str2.split("=");
                String str3 = JmConst.STRING_EMPTY;
                if (split.length == 2) {
                    str3 = split[1];
                }
                jSONObject.put(split[0], str3);
            }
        }
        return jSONObject;
    }

    /* renamed from: a */
    public static <T> String generateInsertSql(T t, Class<T> cls, String str, Map<String, String> map) {
        ArrayList arrayList = new ArrayList();
        ArrayList arrayList2 = new ArrayList();
        if (map == null) {
            map = getFieldMappings(cls);
        }
        for (String str2 : map.keySet()) {
            try {
                String[] split = map.get(str2).split("#");
                String str3 = split[0];
                arrayList.add(split[1]);
                Object invoke = cls.getMethod(str2, new Class[0]).invoke(t, new Object[0]);
                if (invoke == null) {
                    arrayList2.add(JmConst.STRING_NULL);
                } else if (JmConst.STRING_EMPTY.equals(invoke.toString())) {
                    arrayList2.add("''");
                } else if ("date".equals(str3)) {
                    arrayList2.add("'" + ExpressUtil.getDatetimeFormat().format((Date) invoke) + "'");
                } else if ("int".equals(str3)) {
                    arrayList2.add(invoke.toString());
                } else {
                    String replaceAll = invoke.toString().replaceAll("\\'", "\\'\\'");
                    if (replaceAll.startsWith("{") && replaceAll.endsWith("}")) {
                        replaceAll = CommonUtils.escapeNewline(replaceAll);
                    }
                    arrayList2.add("'" + replaceAll + "'");
                }
            } catch (IllegalAccessException e) {
                e.printStackTrace();
            } catch (NoSuchMethodException e2) {
                e2.printStackTrace();
            } catch (InvocationTargetException e3) {
                e3.printStackTrace();
            }
        }
        return "insert into " + str + "(" + String.join(JmConst.COMMA, arrayList) + ") values (" + String.join(JmConst.COMMA, arrayList2) + ");\r\n";
    }

    /* renamed from: a */
    public static Map<String, String> getFieldMappings(Class cls) {
        Field[] declaredFields = cls.getDeclaredFields();
        HashMap hashMap = new HashMap(5);
        for (Field field : declaredFields) {
            if (isFieldSerializable(field)) {
                String name = field.getName();
                String camelToUnderline = OkConvertUtils.camelToUnderline(name);
                String str = "get" + name.substring(0, 1).toUpperCase() + name.substring(1);
                String lowerCase = field.getType().toString().toLowerCase();
                if (lowerCase.indexOf("date") >= 0) {
                    hashMap.put(str, "date#" + camelToUnderline);
                } else if (lowerCase.indexOf("int") >= 0) {
                    hashMap.put(str, "int#" + camelToUnderline);
                } else {
                    hashMap.put(str, "string#" + camelToUnderline);
                }
            }
        }
        return hashMap;
    }

    /* renamed from: a */
    public static <T> String generateBatchInsertSql(List<T> list, Class<T> cls, String str) {
        StringBuffer stringBuffer = new StringBuffer();
        Map<String, String> m1184a = getFieldMappings(cls);
        Iterator<T> it = list.iterator();
        while (it.hasNext()) {
            stringBuffer.append(generateInsertSql(it.next(), cls, str, m1184a));
        }
        stringBuffer.append("\r\n");
        return stringBuffer.toString();
    }

    /* renamed from: a */
    private static boolean isFieldSerializable(Field field) {
        String lowerCase = field.getType().toString().toLowerCase();
        if (lowerCase.indexOf("list") >= 0 || lowerCase.indexOf("map") >= 0) {
            return false;
        }
        Annotation[] annotations = field.getAnnotations();
        if (annotations != null) {
            for (Annotation annotation : annotations) {
                if (annotation.toString().toLowerCase().indexOf(JmConst.FIELDS_TYPE_TRANSIENT) >= 0) {
                    return false;
                }
            }
        }
        String lowerCase2 = Modifier.toString(field.getModifiers()).toLowerCase();
        if (lowerCase2.indexOf(JmConst.FIELDS_TYPE_TRANSIENT) >= 0 || lowerCase2.indexOf("static") >= 0) {
            return false;
        }
        return true;
    }

    /* renamed from: a */
    public static String processSqlWithJsonParams(JSONArray jSONArray, String str, Map<String, Object> map, String str2, Boolean bool) {
        HashMap hashMap = new HashMap(5);
        Matcher matcher = Pattern.compile("\\$\\{(\\S+)\\}").matcher(str);
        while (matcher.find()) {
            String replace = matcher.group().replace(ExpConstant.DOLLAR_PLACEHOLDER, JmConst.STRING_EMPTY).replace("}", JmConst.STRING_EMPTY);
            if (!replace.contains("DaoFormat")) {
                hashMap.put(replace, matcher.group());
            }
        }
        if (null != jSONArray && jSONArray.size() > 0) {
            for (int i = 0; i < jSONArray.size(); i++) {
                JSONObject jSONObject = jSONArray.getJSONObject(i);
                Object obj = jSONObject.get(JmConst.PARAM_NAME);
                Object obj2 = jSONObject.get(JmConst.PARAM_VALUE);
                hashMap.put(String.valueOf(obj), JmConst.STRING_EMPTY);
                Boolean m1320a = SqlFiledResolutionUtils.m1320a(OkConvertUtils.getString(obj, JmConst.STRING_EMPTY), str);
                if (OkConvertUtils.isNotEmpty(obj) && OkConvertUtils.isNotEmpty(obj2) && !m1320a.booleanValue() && !bool.booleanValue()) {
                    String valueOf = String.valueOf(obj);
                    if (map.containsKey(valueOf)) {
                        valueOf = valueOf + generateRandomString(5);
                    }
                    if (CommonConstant.JDBC.equals(str2)) {
                        str = str.replaceAll("'\\$\\{\\s*" + obj + "\\s*}'", ":" + valueOf).replaceAll("\\$\\{\\s*" + obj + "\\s*}", ":" + valueOf);
                    } else {
                        str = str.replaceAll("'\\$\\{\\s*" + obj + "\\s*}'", ":sqlParamsMap." + valueOf).replaceAll("\\$\\{\\s*" + obj + "\\s*}", ":sqlParamsMap." + valueOf);
                    }
                }
                if (OkConvertUtils.isNotEmpty(obj)) {
                    String valueOf2 = String.valueOf(obj);
                    if (OkConvertUtils.isNotEmpty(obj2)) {
                        String m601a = ExpressUtil.evaluateExpression(String.valueOf(obj2), (Map<String, Object>) null);
                        Object obj3 = jSONObject.get(JmConst.WIDGET_TYPE);
                        if (null != obj3 && "number".equals(obj3.toString())) {
                            map.put(valueOf2, parseNumericValue(m601a));
                        } else {
                            map.put(valueOf2, m601a);
                        }
                        if (m1320a.booleanValue() || bool.booleanValue()) {
                            hashMap.put(String.valueOf(obj), m601a);
                            SqlInjectionUtil.specialFilterContentForOnlineReport(m601a);
                        }
                    } else {
                        map.put(valueOf2, JmConst.STRING_EMPTY);
                        if (m1320a.booleanValue() || bool.booleanValue()) {
                            hashMap.put(String.valueOf(obj), JmConst.STRING_EMPTY);
                        }
                    }
                }
            }
        }
        return FreeMarkerUtils.m800a(str, hashMap);
    }

    /* renamed from: f */
    public static String updateFormulaReferences(String str, String str2) {
        String[] split;
        String join;
        if (str.startsWith("=")) {
            int indexOf = str.indexOf("(") + 1;
            int lastIndexOf = str.lastIndexOf(JmConst.RIGHT_BRACKET);
            String substring = str.substring(indexOf, lastIndexOf);
            substring.split(JmConst.COMMA);
            if (str.contains(":")) {
                split = substring.split(":");
            } else {
                split = substring.split(JmConst.COMMA);
            }
            ArrayList arrayList = new ArrayList();
            for (String str3 : split) {
                Matcher matcher = Pattern.compile(ExpressHandler.CELL_REFERENCE_PATTERN).matcher(str3);
                if (matcher.find()) {
                    String group = matcher.group(1);
                    String group2 = matcher.group(2);
                    str2 = String.format(str2, group2);
                    arrayList.add(group + formatCellReference(group2, str2));
                } else {
                    arrayList.add(str3);
                }
            }
            if (str.contains(":")) {
                join = String.join(":", arrayList);
            } else {
                join = String.join(JmConst.COMMA, arrayList);
            }
            return str.substring(0, indexOf) + join + str.substring(lastIndexOf);
        }
        return str;
    }

    /* renamed from: g */
    public static String replaceCellReferences(String str, String str2) {
        if (OkConvertUtils.isEmpty(str)) {
            return str;
        }
        if (OkConvertUtils.isEmpty(str2)) {
            return str;
        }
        String replace = str2.replace("$", "\\$").replace("{", "\\{").replace("}", "\\}");
        if (RegexMatches.m816h(str)) {
            Matcher matcher = Pattern.compile(RegexMatches.f605h).matcher(str);
            StringBuffer stringBuffer = new StringBuffer();
            while (matcher.find()) {
                String group = matcher.group();
                matcher.appendReplacement(stringBuffer, group.replaceAll("\\d", JmConst.STRING_EMPTY) + String.format(replace, group.replaceAll("\\D", JmConst.STRING_EMPTY)));
            }
            matcher.appendTail(stringBuffer);
            str = stringBuffer.toString();
        }
        return str;
    }

    /* renamed from: h */
    private static String formatCellReference(String str, String str2) {
        return str2;
    }

    /* renamed from: h */
    public static String removeBackslashes(String str) {
        return str.replaceAll("\\\\", JmConst.STRING_EMPTY);
    }

    /* renamed from: i */
    public static String encodeUrlParams(String str) {
        if (OkConvertUtils.isNotEmpty(str) && str.indexOf(JmConst.API_QUESTION_MARK) > 0) {
            String substring = str.substring(str.indexOf(JmConst.API_QUESTION_MARK), str.length());
            if (substring.indexOf("+") != -1) {
                substring = substring.replaceAll("\\+", "%2B");
            }
            if (substring.indexOf("#") != -1) {
                substring = substring.replaceAll("#", "%23");
            }
            if (substring.indexOf(JmConst.ALSO) != -1) {
                substring = substring.replaceAll("@", "%26");
            }
            str = str.substring(0, str.indexOf(JmConst.API_QUESTION_MARK)) + substring;
        }
        return str;
    }

    /* renamed from: j */
    public static String getFullUrl(String str) {
        if (str.indexOf("http") == -1) {
            str = getDomainUrl(JimuSpringContextUtils.getHttpServletRequest()) + str;
        }
        return str;
    }

    /* renamed from: k */
    public static String getColorValue(String str) {
        if (!FunctionAnalysisUtils.m1125a("^[a-z0-9A-Z#]+$", str)) {
            return JmConst.STRING_EMPTY;
        }
        if (str.contains(CommonConstant.RGB)) {
            String replace = str.replace(CommonConstant.RGB, JmConst.STRING_EMPTY).replace("(", JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
            if (replace.split(JmConst.COMMA).length == 3) {
                return replace;
            }
            return JmConst.STRING_EMPTY;
        }
        if (str.contains("#")) {
            if (str.length() == 4) {
                String replace2 = str.replace("#", JmConst.STRING_EMPTY);
                String str2 = JmConst.STRING_EMPTY;
                for (int i = 0; i < replace2.length(); i++) {
                    char charAt = replace2.charAt(i);
                    str2 = str2 + charAt + charAt;
                }
                str = "#" + str2;
            }
            if (str.length() == 7) {
                try {
                    return Integer.parseInt(str.substring(1, 3), 16) + JmConst.COMMA + Integer.parseInt(str.substring(3, 5), 16) + JmConst.COMMA + Integer.parseInt(str.substring(5, 7), 16);
                } catch (NumberFormatException e) {
                    return JmConst.STRING_EMPTY;
                }
            }
            return JmConst.STRING_EMPTY;
        }
        return JmColorUtil.getColorValue(str);
    }

    /* renamed from: b */
    public static boolean isRequestAllowed(HttpServletRequest httpServletRequest) {
        if (f656j.booleanValue()) {
            return true;
        }
        httpServletRequest.getRemoteAddr();
        String requestURI = httpServletRequest.getRequestURI();
        if (requestURI.contains("token=")) {
            requestURI = requestURI.substring(0, requestURI.indexOf("token="));
        }
        String str = requestURI;
        Long l = f648f.get(str);
        long currentTimeMillis = System.currentTimeMillis();
        if (l != null && currentTimeMillis - l.longValue() < 1000) {
            return false;
        }
        f648f.put(str, Long.valueOf(currentTimeMillis));
        return true;
    }

    /* renamed from: l */
    public static String m1196l(String str) {
        if (str.endsWith(ExpConstant.SEMICOLON)) {
            str = str.substring(0, str.length() - 1);
        }
        return str;
    }

    /* renamed from: a */
    public static Map<String, JSONObject> m1197a(JmReportDb jmReportDb, JSONObject jSONObject) {
        HashMap hashMap = new HashMap(5);
        JSONObject jsonDeepClone = OkConvertUtils.jsonDeepClone(jSONObject);
        String dbCode = jmReportDb.getDbCode();
        JSONObject jSONObject2 = new JSONObject();
        for (String str : jSONObject.keySet()) {
            String str2 = dbCode + "__";
            if (str.startsWith(str2)) {
                jSONObject2.put(str.replace(str2, JmConst.STRING_EMPTY), jSONObject.get(str));
                jsonDeepClone.remove(str);
            }
            hashMap.put(dbCode, jSONObject2);
        }
        if (OkConvertUtils.isEmpty(jSONObject)) {
            jSONObject = new JSONObject();
            hashMap.put(dbCode, jSONObject);
        }
        hashMap.put(JmConst.SHARED_QUERY_PARAM, jSONObject);
        return hashMap;
    }

    /* renamed from: a */
    public static String formatLocalDateTime(LocalDateTime localDateTime) {
        return DateTimeFormatter.ofPattern(DateUtils.YYYY_MM_DD_HH_MM_SS).format(localDateTime);
    }

    /* renamed from: a */
    public static String generateRandomString(int i) {
        char[] cArr = {'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'};
        StringBuilder sb = new StringBuilder();
        Random random = new Random();
        for (int i2 = 0; i2 < i; i2++) {
            sb.append(cArr[random.nextInt(26)]);
        }
        return sb.toString();
    }

    /* renamed from: a */
    public static String appendOrderByClause(String str, List<JmReportDbField> list) {
        if (PatternConst.f675h.matcher(str.toUpperCase()).find()) {
            return str;
        }
        if (CollectionUtils.isEmpty(list)) {
            return str;
        }
        List<JmReportDbField> list2 = (List) list.stream().filter(jmReportDbField -> {
            return jmReportDbField.getExtJson() != null && jmReportDbField.getExtJson().contains(JmExtJsonConstant.ORDER);
        }).collect(Collectors.toList());
        if (null == list2 || list2.size() == 0) {
            return str;
        }
        StringBuilder sb = new StringBuilder();
        StringBuilder sb2 = new StringBuilder();
        for (JmReportDbField jmReportDbField2 : list2) {
            String extJson = jmReportDbField2.getExtJson();
            if (OkConvertUtils.isNotEmpty(extJson)) {
                JSONObject parseObject = JSONObject.parseObject(extJson);
                if (parseObject.containsKey(JmExtJsonConstant.ORDER)) {
                    String string = parseObject.getString(JmExtJsonConstant.ORDER);
                    if ("asc".equals(string)) {
                        sb2.append(jmReportDbField2.getFieldName()).append(JmConst.COMMA);
                    } else if ("desc".equals(string)) {
                        sb.append(jmReportDbField2.getFieldName()).append(JmConst.COMMA);
                    }
                }
            }
        }
        String sb3 = sb.toString();
        String sb4 = sb2.toString();
        if (OkConvertUtils.isNotEmpty(sb3)) {
            str = str + QueryUtils.SQL_ORDER_BY + sb.substring(0, sb.lastIndexOf(JmConst.COMMA)) + " DESC";
            if (OkConvertUtils.isNotEmpty(sb4)) {
                str = str + JmConst.COMMA_SPACE + sb2.substring(0, sb2.lastIndexOf(JmConst.COMMA)) + " ASC";
            }
        } else if (OkConvertUtils.isNotEmpty(sb4)) {
            str = str + QueryUtils.SQL_ORDER_BY + sb2.substring(0, sb2.lastIndexOf(JmConst.COMMA)) + " ASC";
        }
        return str;
    }

    /* renamed from: m */
    public static Boolean isNumeric(String str) {
        if (null == str || JmConst.STRING_EMPTY.equals(str)) {
            return false;
        }
        boolean matches = PatternConst.f673f.matcher(str).matches();
        if (matches) {
            return Boolean.valueOf(matches);
        }
        return Boolean.valueOf(PatternConst.f674g.matcher(str).matches());
    }

    /* renamed from: a */
    public static String mapToJsonString(Map map) {
        return JSON.toJSONString(map);
    }

    /* renamed from: n */
    public static int getPageSize(String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            Object obj = JSONObject.parseObject(str).get(JmExtJsonConstant.SELECT_SEARCH_PAGE_SIZE);
            if (OkConvertUtils.isNotEmpty(obj)) {
                return Integer.valueOf(obj.toString()).intValue();
            }
            return 10;
        }
        return 10;
    }

    /* renamed from: c */
    public static List<JmDictModel> convertToDictModel(List<Map<String, Object>> list) {
        ArrayList arrayList = new ArrayList();
        for (Map<String, Object> map : list) {
            JmDictModel jmDictModel = new JmDictModel();
            Object obj = map.get("text");
            Object obj2 = map.get("value");
            if (OkConvertUtils.isNotEmpty(obj) && OkConvertUtils.isNotEmpty(obj2)) {
                jmDictModel.setText(obj.toString());
                jmDictModel.setValue(obj2.toString());
                arrayList.add(jmDictModel);
            }
        }
        return arrayList;
    }

    /* renamed from: a */
    private static HttpHeaders addTenantHeaders(HttpHeaders httpHeaders) {
        if (httpHeaders.containsKey(JmConst.TENANT_ID) || httpHeaders.containsKey(JmConst.HEADER_TENANT_KEY)) {
            return httpHeaders;
        }
        if (f649g != null) {
            String tenantId = f649g.getTenantId();
            httpHeaders.add(JmConst.HEADER_TENANT_KEY, tenantId);
            httpHeaders.add(JmConst.TENANT_ID, tenantId);
        }
        return httpHeaders;
    }

    /* renamed from: o */
    public static Object parseNumericValue(String str) {
        if (isNumeric(str).booleanValue()) {
            BigDecimal bigDecimal = new BigDecimal(str);
            if (m1207p(str)) {
                return Integer.valueOf(bigDecimal.intValue());
            }
            return Double.valueOf(bigDecimal.doubleValue());
        }
        return str;
    }

    /* renamed from: p */
    public static boolean m1207p(String str) {
        if (null == str || JmConst.STRING_EMPTY.equals(str)) {
            return false;
        }
        return Pattern.compile("^[-+]?[\\d]*$").matcher(str).matches();
    }

    private static void setHttpSession(HttpHeaders httpHeaders) {
        HttpSession session;
        HttpServletRequest httpServletRequest = JimuSpringContextUtils.getHttpServletRequest();
        if (null != httpServletRequest && null != (session = httpServletRequest.getSession()) && OkConvertUtils.isNotEmpty(session.getAttribute("loginFrom"))) {
            httpHeaders.add("jm_login_from", session.getAttribute("loginFrom").toString());
            httpHeaders.add("jm_spring_security_context", JSONObject.toJSONString(session.getAttribute("SPRING_SECURITY_CONTEXT")));
        }
    }
}
