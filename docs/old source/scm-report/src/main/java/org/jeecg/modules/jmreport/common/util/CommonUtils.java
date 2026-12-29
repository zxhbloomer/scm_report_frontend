package org.jeecg.modules.jmreport.common.util;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.io.UnsupportedEncodingException;
import java.lang.reflect.Array;
import java.math.BigDecimal;
import java.net.URLEncoder;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.Date;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.regex.PatternSyntaxException;
import jakarta.servlet.http.HttpServletRequest;
import javax.sql.DataSource;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.storage.MinioUtil;
import org.jeecg.modules.jmreport.common.util.storage.OssBootUtil;
import org.jeecg.modules.jmreport.dyndb.JmreportDataSourceCachePool;
import org.jeecg.modules.jmreport.dyndb.p024vo.JmreportDynamicDataSourceVo;
import org.jeecgframework.minidao.util.MiniDaoUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.multipart.MultipartFile;

/* compiled from: CommonUtils.java */
/* renamed from: org.jeecg.modules.jmreport.common.util.e */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/e.class */
public class CommonUtils {

    /* renamed from: c */
    private static final Logger log = LoggerFactory.getLogger(CommonUtils.class);

    /* renamed from: a */
    public static ThreadLocal<SimpleDateFormat> dateFormatter = new ThreadLocal<SimpleDateFormat>() { // from class: org.jeecg.modules.jmreport.common.util.e.1
        /* JADX INFO: Access modifiers changed from: protected */
        @Override // java.lang.ThreadLocal
        /* renamed from: a, reason: merged with bridge method [inline-methods] */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat(DateUtils.YYYY_MM_DD);
        }
    };

    /* renamed from: b */
    public static ThreadLocal<SimpleDateFormat> dateTimeFormatter = new ThreadLocal<SimpleDateFormat>() { // from class: org.jeecg.modules.jmreport.common.util.e.2
        /* JADX INFO: Access modifiers changed from: protected */
        @Override // java.lang.ThreadLocal
        /* renamed from: a, reason: merged with bridge method [inline-methods] */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat(DateUtils.YYYY_MM_DD_HH_MM_SS);
        }
    };

    /* renamed from: d */
    private static String cachedDatabaseType = JmConst.STRING_EMPTY;

    /* renamed from: e */
    private static final Map<String, String> dataSourceTypeCache = new ConcurrentHashMap();

    /* renamed from: a */
    public static String formatDateTime(Date date) {
        if (date == null) {
            date = new Date();
        }
        return dateTimeFormatter.get().format(date);
    }

    /* renamed from: b */
    public static String formatDate(Date date) {
        if (date == null) {
            date = new Date();
        }
        return dateFormatter.get().format(date);
    }

    /**
     * 清理文件名中的特殊字符
     * @param str
     * @return
     */
    /* renamed from: a */
    public static String sanitizeFileName(String str) {
        int lastIndexOf = str.lastIndexOf(47);
        int lastIndexOf2 = str.lastIndexOf(92);
        int i = lastIndexOf2 > lastIndexOf ? lastIndexOf2 : lastIndexOf;
        if (i != -1) {
            str = str.substring(i + 1);
        }
        return Pattern.compile("[`《》~!@%^&*()+=|{}':;',\\[\\]<>?~！@#￥%……&*（）——+|{}【】‘；：”“’。，、？]").matcher(str.replace("=", JmConst.STRING_EMPTY).replace(JmConst.COMMA, JmConst.STRING_EMPTY).replace(JmConst.ALSO, JmConst.STRING_EMPTY).replace("#", JmConst.STRING_EMPTY)).replaceAll(JmConst.STRING_EMPTY).trim();
    }

    /* renamed from: a */
    public static String uploadFileToStorage(MultipartFile multipartFile, String str, String str2) {
        String m161a;
        if (CommonConstant.MINIO.equals(str2)) {
            m161a = MinioUtil.uploadMultipartFileToMinio(multipartFile, str);
        } else {
            m161a = OssBootUtil.uploadMultipartFilePath(multipartFile, str);
        }
        return m161a;
    }

    /* renamed from: a */
    public static String uploadFileWithBucket(MultipartFile multipartFile, String str, String str2, String str3) {
        String m160a;
        if (CommonConstant.MINIO.equals(str2)) {
            m160a = MinioUtil.uploadMultipartFileToMinio(multipartFile, str, str3);
        } else {
            m160a = OssBootUtil.uploadMultipartFile(multipartFile, str, str3);
        }
        return m160a;
    }

    public static String getDatabaseType() {
        if (OkConvertUtils.isNotEmpty(cachedDatabaseType)) {
            return cachedDatabaseType;
        }
        try {
            return MiniDaoUtil.getDbType((DataSource) JimuSpringContextUtils.getApplicationContext().getBean(DataSource.class));
        } catch (Exception e) {
            log.warn(e.getMessage(), e);
            return JmConst.STRING_EMPTY;
        }
    }

    /**
     * 根据数据源ID获取数据库类型
     * @param str
     * @return
     */
    /* renamed from: b */
    public static String getDatabaseTypeByDataSourceId(String str) {
        if (OkConvertUtils.isEmpty(str)) {
            return getDatabaseType();
        }
        if (dataSourceTypeCache.containsKey(str)) {
            return dataSourceTypeCache.get(str);
        }
        try {
            JmreportDynamicDataSourceVo cacheDynamicDataSourceModel = JmreportDataSourceCachePool.getCacheDynamicDataSourceModel(str);
            if (!JmConst.DATA_SOURCE_DB_TYPE_FILES.equals(cacheDynamicDataSourceModel.getDbType())) {
                String dbType = MiniDaoUtil.getDbType(cacheDynamicDataSourceModel.getDbUrl());
                dataSourceTypeCache.put(str, dbType);
                return dbType;
            }
            return JmConst.STRING_EMPTY;
        } catch (Exception e) {
            log.warn(e.getMessage(), e);
            return JmConst.STRING_EMPTY;
        }
    }

    /* renamed from: a */
    public static Integer getRequestParamAsInteger(String str, Integer num) {
        String parameter = JimuSpringContextUtils.getHttpServletRequest().getParameter(str);
        if (isNotEmpty((Object) parameter)) {
            return Integer.valueOf(Integer.parseInt(parameter.toString()));
        }
        return num;
    }

    /* renamed from: a */
    public static Integer getRequestParamAsInt(HttpServletRequest httpServletRequest, String str, Integer num) {
        String parameter = httpServletRequest.getParameter(str);
        if (isNotEmpty((Object) parameter)) {
            return Integer.valueOf(Integer.parseInt(parameter.toString()));
        }
        return num;
    }

    /* renamed from: c */
    public static String removeSpecialCharacters(String str) throws PatternSyntaxException {
        return Pattern.compile("[`_《》~!@#$%^&*()+=|{}':;',\\[\\].<>?~！@#￥%……&*（）——+|{}【】‘；：”“’。，、？]").matcher(str).replaceAll(JmConst.STRING_EMPTY).trim();
    }

    /* renamed from: a */
    public static boolean isAnyEmpty(Object... objArr) {
        for (Object obj : objArr) {
            if (isEmpty(obj)) {
                return true;
            }
        }
        return false;
    }

    /* renamed from: b */
    public static boolean isAnyNotEmpty(Object... objArr) {
        for (Object obj : objArr) {
            if (isNotEmpty(obj)) {
                return true;
            }
        }
        return false;
    }

//    /* renamed from: c */
//    public static boolean m219c(Object... objArr) {
//        int length = objArr.length;
//        int i = 0;
//        for (Object obj : objArr) {
//            if (isEmpty(obj)) {
//                i++;
//            }
//        }
//        if (i == length) {
//            return true;
//        }
//        return false;
//    }

    /* renamed from: a */
    public static <T> Long[] convertToLongArray(List<T> list) {
        return (Long[]) list.toArray(new Long[list.size()]);
    }

    /* renamed from: a */
    public static Boolean isGreaterThan(BigDecimal bigDecimal, BigDecimal bigDecimal2) {
        Boolean bool = false;
        if (bigDecimal.compareTo(bigDecimal2) == 1) {
            bool = true;
        }
        return bool;
    }

    /* renamed from: b */
    public static Boolean isGreaterOrEqual(BigDecimal bigDecimal, BigDecimal bigDecimal2) {
        Boolean bool = false;
        if (bigDecimal.compareTo(bigDecimal2) == 1) {
            bool = true;
        }
        if (bigDecimal.compareTo(bigDecimal2) == 0) {
            bool = true;
        }
        return bool;
    }

    /* renamed from: c */
    public static Boolean isLessThan(BigDecimal bigDecimal, BigDecimal bigDecimal2) {
        Boolean bool = false;
        if (bigDecimal.compareTo(bigDecimal2) == -1) {
            bool = true;
        }
        return bool;
    }

    /* renamed from: d */
    public static Boolean isEqual(BigDecimal bigDecimal, BigDecimal bigDecimal2) {
        Boolean bool = false;
        if (isNotEmpty((Object) bigDecimal) && bigDecimal.compareTo(bigDecimal2) == 0) {
            bool = true;
        }
        return bool;
    }

    /* renamed from: e */
    public static Boolean isLessOrEqual(BigDecimal bigDecimal, BigDecimal bigDecimal2) {
        Boolean bool = false;
        if (isNotEmpty((Object) bigDecimal)) {
            if (bigDecimal.compareTo(bigDecimal2) == -1) {
                bool = true;
            }
            if (bigDecimal.compareTo(bigDecimal2) == 0) {
                bool = true;
            }
        }
        return bool;
    }

    /* renamed from: a */
    public static Boolean isPositive(BigDecimal bigDecimal) {
        Boolean bool = false;
        if (isNotEmpty((Object) bigDecimal) && bigDecimal.doubleValue() > 0.0d) {
            bool = true;
        }
        return bool;
    }

    /* renamed from: b */
    public static Boolean isNonNegative(BigDecimal bigDecimal) {
        Boolean bool = false;
        if (isNotEmpty((Object) bigDecimal) && (bigDecimal.compareTo(BigDecimal.ZERO) == 0 || bigDecimal.compareTo(BigDecimal.ZERO) == 1)) {
            bool = true;
        }
        return bool;
    }

    /* renamed from: c */
    public static Boolean isZero(BigDecimal bigDecimal) {
        Boolean bool = false;
        if (isNotEmpty((Object) bigDecimal) && bigDecimal.compareTo(BigDecimal.ZERO) == 0) {
            bool = true;
        }
        return bool;
    }

    /* renamed from: d */
    public static Boolean isNotZero(BigDecimal bigDecimal) {
        Boolean bool = true;
        if (isNotEmpty((Object) bigDecimal) && bigDecimal.compareTo(BigDecimal.ZERO) == 0) {
            bool = false;
        }
        return bool;
    }

    /* renamed from: e */
    public static Boolean isNegative(BigDecimal bigDecimal) {
        Boolean bool = false;
        if (isNotEmpty((Object) bigDecimal) && bigDecimal.doubleValue() < 0.0d) {
            bool = true;
        }
        return bool;
    }

    /* renamed from: f */
    public static Boolean isNonPositive(BigDecimal bigDecimal) {
        Boolean bool = false;
        if (isNotEmpty((Object) bigDecimal)) {
            if (bigDecimal.compareTo(BigDecimal.ZERO) == 0) {
                bool = true;
            }
            if (bigDecimal.compareTo(BigDecimal.ZERO) == -1) {
                bool = true;
            }
        }
        return bool;
    }

    /* renamed from: a */
    public static boolean containsString(String[] strArr, String str) {
        if (Arrays.asList(strArr).contains(str)) {
            return true;
        }
        return false;
    }

    /* renamed from: a */
    public static boolean containsElement(List<String> list, String str) {
        if (list.contains(str)) {
            return true;
        }
        return false;
    }

    /* renamed from: d */
    public static boolean allNotEmpty(Object... objArr) {
        return !isAnyEmpty(objArr);
    }

    /* renamed from: a */
    public static boolean isNotEmpty(Object obj) {
        return !isEmpty(obj);
    }

    /* renamed from: b */
    public static boolean isEmpty(Object obj) {
        if (obj == null) {
            return true;
        }
        if (obj.getClass().isArray()) {
            return Array.getLength(obj) == 0;
        }
        if (obj instanceof CharSequence) {
            return ((CharSequence) obj).length() == 0;
        }
        if (obj instanceof String) {
            return JmConst.STRING_EMPTY.equals(((String) obj).trim());
        }
        if (obj instanceof Collection) {
            return ((Collection) obj).isEmpty();
        }
        if (obj instanceof Map) {
            return ((Map) obj).isEmpty();
        }
        return false;
    }

    /**
     * 获取字符串或默认值
     * @param str
     * @return
     */
    /* renamed from: d */
    public static String generateUniqueFileName(String str) {
        return UUID.randomUUID().toString().replace("-", JmConst.STRING_EMPTY) + str.substring(str.lastIndexOf(JmConst.DIAN));
    }

    /**
     * 获取BigDecimal或默认值
     * @param bigDecimal
     * @param str
     * @return
     */
    /* renamed from: a */
    public static BigDecimal defaultBigDecimal(BigDecimal bigDecimal, String str) {
        if (isEmpty((Object) bigDecimal)) {
            return new BigDecimal(str);
        }
        return bigDecimal;
    }

    /**
     * 获取BigDecimal或默认值
     * @param bigDecimal
     * @param bigDecimal2
     * @return
     */
    /* renamed from: f */
    public static BigDecimal getOrDefaultBigDecimal(BigDecimal bigDecimal, BigDecimal bigDecimal2) {
        if (isEmpty((Object) bigDecimal)) {
            return bigDecimal2;
        }
        return bigDecimal;
    }

    /**
     * 获取字符串或默认值
     * @param str
     * @return
     */
    /* renamed from: e */
    public static String getStringSafe(String str) {
        if (isEmpty((Object) str)) {
            return JmConst.STRING_EMPTY;
        }
        return str;
    }

    /**
     * 获取字符串或默认值
     * @param str
     * @param str2
     * @return
     */
    /* renamed from: a */
    public static String getStringOrDefault(String str, String str2) {
        if (isEmpty((Object) str)) {
            return str2;
        }
        return str;
    }

    /**
     * 获取字符串或默认值
     * @param num
     * @param num2
     * @return
     */
    /* renamed from: a */
    public static Integer getIntegerOrDefault(Integer num, Integer num2) {
        if (isEmpty(num)) {
            return num2;
        }
        return num;
    }

    /**
     * 解析字符串为整数或默认值
     * @param str
     * @param num
     * @return
     */
    /* renamed from: b */
    public static Integer parseIntegerOrDefault(String str, Integer num) {
        if (isEmpty((Object) str)) {
            return num;
        }
        return Integer.valueOf(Integer.parseInt(str));
    }

    /**
     * 数字转中文大写
     * @param str
     * @return
     */
    /* renamed from: f */
    public static String numberToChinese(String str) {
        String str2;
        String[] strArr = {"零", "一", "二", "三", "四", "五", "六", "七", "八", "九"};
        String[] strArr2 = {"十", "百", "千", "万", "十", "百", "千", "亿", "十", "百", "千"};
        String str3 = JmConst.STRING_EMPTY;
        int length = str.length();
        for (int i = 0; i < length; i++) {
            int charAt = str.charAt(i) - '0';
            if (i != length - 1 && charAt != 0) {
                str2 = str3 + strArr[charAt] + strArr2[(length - 2) - i];
            } else {
                str2 = str3 + strArr[charAt];
            }
            str3 = str2;
            System.out.println("  " + str3);
        }
        return str3;
    }

    /**
     * 获取字符串缩写
     * @param str
     * @return
     */
    /* renamed from: g */
    public static String getAbbreviation(String str) {
        String[] split = str.split(CommonConstant.UNDERSCORE);
        String str2 = JmConst.STRING_EMPTY;
        if (split.length > 2) {
            for (String str3 : split) {
                str2 = str2 + str3.substring(0, 1);
            }
        } else {
            str2 = split[split.length - 1];
        }
        return str2;
    }

    /**
     * 转义字符串
     * @param str
     * @return
     */
    /* renamed from: h */
    public static String unicodeEncode(String str) {
        String str2 = JmConst.STRING_EMPTY;
        if (isNotEmpty((Object) str)) {
            StringBuffer stringBuffer = new StringBuffer();
            for (int i = 0; i < str.length(); i++) {
                stringBuffer.append("\\u" + Integer.toHexString(str.charAt(i)));
            }
            str2 = stringBuffer.toString();
        }
        return str2;
    }

    /**
     * 解析字符串数组
     * @param strArr
     * @return
     */
    /* renamed from: a */
    public static Long[] parseLongArray(String[] strArr) {
        ArrayList arrayList = new ArrayList();
        for (String str : strArr) {
            try {
                arrayList.add(Long.valueOf(Long.parseLong(str)));
            } catch (NumberFormatException e) {
                e.printStackTrace();
            }
        }
        return (Long[]) arrayList.toArray(new Long[arrayList.size()]);
    }

    /**
     * 获取字符串值
     * @param obj
     * @param str
     * @return
     */
    /* renamed from: a */
    public static String getStringValue(Object obj, String str) {
        return OkConvertUtils.isNotEmpty(obj) ? obj.toString() : str;
    }

    /**
     * 获取Long值
     * @param obj
     * @param l
     * @return
     */
    /* renamed from: a */
    public static Long getLongValue(Object obj, Long l) {
        return Long.valueOf(OkConvertUtils.isNotEmpty(obj) ? Long.parseLong(obj.toString()) : l.longValue());
    }

    /**
     *  转换为字符串
     * @param str
     * @return
     */
    /* renamed from: i */
    public static String escapeNewline(String str) {
        if (StringUtils.isNotBlank(str) && str.contains("\\n")) {
            str = str.replaceAll("\\\\n", "\\\\\\\\n");
        }
        return str;
    }

    /**
     * 检查两个数组是否有共同元素
     * @param strArr
     * @param strArr2
     * @return
     */
    /* renamed from: a */
    public static boolean hasCommonElements(String[] strArr, String[] strArr2) {
        if (strArr != null && strArr.length > 0) {
            HashSet hashSet = new HashSet(Arrays.asList(strArr));
            for (String str : strArr2) {
                if (hashSet.contains(str)) {
                    return true;
                }
            }
            return false;
        }
        return false;
    }

    /**
     * 规范化文件路径（替换斜杠）
     * @param str
     * @return
     */
    /* renamed from: j */
    public static String normalizePath(String str) {
        String str2 = JmConst.STRING_EMPTY;
        if (OkConvertUtils.isNotEmpty(str)) {
            str2 = str.replace(ExpConstant.BACKSLASH, "/").replace(JmConst.TWO_FORWARD_SLASH, "/");
            if (str2.indexOf(JmConst.TWO_FORWARD_SLASH) >= 0) {
                str2 = normalizePath(str2);
            }
        }
        return str2;
    }

    /**
     * 自定义日期格式
     * @param date
     * @param str
     * @return
     */
    /* renamed from: a */
    public static String formatDateCustom(Date date, String str) {
        return new SimpleDateFormat(str).format(date);
    }

    /**
     * URL编码对象
     * @param obj
     * @return
     */
    /* renamed from: c */
    public static String urlEncodeObject(Object obj) {
        try {
            if (obj instanceof List) {
                return URLEncoder.encode(JSONArray.parseArray(JSON.toJSONString(obj)).toJSONString(), "UTF-8");
            }
            return URLEncoder.encode(JSON.toJSONString(obj), "UTF-8");
        } catch (UnsupportedEncodingException e) {
            throw new RuntimeException(e);
        }
    }

    /**
     * 替换字符串中的占位符
     * @param str
     * @param map
     * @return
     */
    /* renamed from: a */
    public static String replacePlaceholders(String str, Map<String, String> map) {
        for (Map.Entry<String, String> entry : map.entrySet()) {
            str = str.replace(entry.getKey(), entry.getValue());
        }
        return str;
    }

    /**
     * 正则查找所有匹配项（指定分组）
     * @param str
     * @param charSequence
     * @param i
     * @param t
     * @return
     * @param <T>
     */
    /* renamed from: a */
    public static <T extends Collection<String>> T regexFindAll(String str, CharSequence charSequence, int i, T t) {
        return null == str ? t : (T) regexFindAllWithPattern(Pattern.compile(str, 32), charSequence, i, t);
    }

    /**
     * 使用预编译正则模式查找匹配项
     * @param pattern
     * @param charSequence
     * @param i
     * @param t
     * @return
     * @param <T>
     */
    /* renamed from: a */
    public static <T extends Collection<String>> T regexFindAllWithPattern(Pattern pattern, CharSequence charSequence, int i, T t) {
        if (null != pattern && null != charSequence) {
            if (null == t) {
                throw new NullPointerException("Null collection param provided!");
            }
            Matcher matcher = pattern.matcher(charSequence);
            while (matcher.find()) {
                t.add(matcher.group(i));
            }
            return t;
        }
        return null;
    }

    /* renamed from: a */
    public static boolean containsKeywordsInJson(JSONObject jSONObject, String... strArr) {
        if (jSONObject == null) {
            return false;
        }
        Iterator it = jSONObject.keySet().iterator();
        while (it.hasNext()) {
            Object obj = jSONObject.get((String) it.next());
            if (obj != null) {
                if (obj instanceof JSONObject) {
                    if (containsKeywordsInJson((JSONObject) obj, strArr)) {
                        return true;
                    }
                } else if ((obj instanceof String) && containsAnySubstring((String) obj, strArr)) {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * 检查字符串是否包含任意子字符串
     * @param str
     * @param strArr
     * @return
     */
    /* renamed from: a */
    private static boolean containsAnySubstring(String str, String... strArr) {
        for (String str2 : strArr) {
            if (str.contains(str2)) {
                return true;
            }
        }
        return false;
    }
}
