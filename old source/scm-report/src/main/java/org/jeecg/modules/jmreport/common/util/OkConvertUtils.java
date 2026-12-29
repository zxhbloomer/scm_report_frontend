package org.jeecg.modules.jmreport.common.util;

import com.alibaba.fastjson2.JSONObject;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.lang.reflect.Array;
import java.lang.reflect.Field;
import java.math.BigDecimal;
import java.net.InetAddress;
import java.net.UnknownHostException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import org.apache.commons.codec.binary.Base64;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/OkConvertUtils.class */
public class OkConvertUtils {
    private static final Logger log = LoggerFactory.getLogger(OkConvertUtils.class);

    public static boolean isEmptyString(CharSequence str) {
        return str == null || str.length() == 0 || JmConst.STRING_NULL.equals(str) || JmConst.STRING_EMPTY.equals(str);
    }

    public static boolean isEmptyMap(Map<?, ?> map) {
        return null == map || map.isEmpty();
    }

    public static boolean isEmptyIterable(Iterable<?> iterable) {
        return null == iterable || isEmpty(iterable.iterator());
    }

    public static boolean isEmptyIterator(Iterator<?> iterator) {
        return null == iterator || false == iterator.hasNext();
    }

    public static boolean isArray(Object obj) {
        if (null == obj) {
            return false;
        }
        return obj.getClass().isArray();
    }

    public static boolean isEmptyArray(Object array) {
        if (null == array) {
            return true;
        }
        if (isArray(array)) {
            return 0 == Array.getLength(array);
        }
        throw new JimuReportException("Object to provide is not a Array !");
    }

    public static boolean isEmpty(Object obj) {
        if (null == obj) {
            return true;
        }
        if (obj instanceof CharSequence) {
            return isEmptyString((CharSequence) obj);
        }
        if (obj instanceof Map) {
            return isEmptyMap((Map) obj);
        }
        if (obj instanceof Iterable) {
            return isEmptyIterable((Iterable) obj);
        }
        if (obj instanceof Iterator) {
            return isEmptyIterator((Iterator) obj);
        }
        if (isArray(obj)) {
            return isEmptyArray(obj);
        }
        return false;
    }

    public static boolean isNotEmpty(Object object) {
        return !isEmpty(object);
    }

    public static String decode(String strIn, String sourceCode, String targetCode) {
        return code2code(strIn, sourceCode, targetCode);
    }

    public static boolean isNumeric(String str) {
        return str.matches("-?[0-9]+.?[0-9]*");
    }

    private static String code2code(String strIn, String sourceCode, String targetCode) {
        if (strIn == null || JmConst.STRING_EMPTY.equals(strIn.trim())) {
            return strIn;
        }
        try {
            byte[] bytes = strIn.getBytes(sourceCode);
            for (byte b : bytes) {
                System.out.print(((int) b) + "  ");
            }
            return new String(bytes, targetCode);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    public static int getInt(String s, int defval) {
        if (isEmpty(s)) {
            return defval;
        }
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            log.error(e.getMessage(), e);
            return defval;
        }
    }

    public static int getInt(String s) {
        if (s == null || s == JmConst.STRING_EMPTY) {
            return 0;
        }
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            log.error(e.getMessage(), e);
            return 0;
        }
    }

    public static int getInt(String s, Integer df) {
        if (s == null || s == JmConst.STRING_EMPTY) {
            return df.intValue();
        }
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            log.error(e.getMessage(), e);
            return 0;
        }
    }

    public static int getInt(Object object, int defval) {
        if (isEmpty(object)) {
            return defval;
        }
        try {
            if (object instanceof Float) {
                return ((Float) object).intValue();
            }
            return Integer.parseInt(object.toString());
        } catch (NumberFormatException e) {
            log.error(e.getMessage(), e);
            return defval;
        }
    }

    public static Integer getInt(Object object) {
        if (isEmpty(object)) {
            return null;
        }
        try {
            if (object instanceof Float) {
                return Integer.valueOf(((Float) object).intValue());
            }
            return Integer.valueOf(Integer.parseInt(object.toString()));
        } catch (NumberFormatException e) {
            log.error(e.getMessage(), e);
            return null;
        }
    }

    public static int getInt(BigDecimal s, int defval) {
        if (s == null) {
            return defval;
        }
        return s.intValue();
    }

    public static String getString(String s) {
        return getString(s, JmConst.STRING_EMPTY);
    }

    public static String getString(Object object) {
        if (isEmpty(object)) {
            return JmConst.STRING_EMPTY;
        }
        return object.toString().trim();
    }

    public static String getString(int i) {
        return String.valueOf(i);
    }

    public static String getString(float i) {
        return String.valueOf(i);
    }

    public static String getString(String s, String defval) {
        if (isEmpty(s)) {
            return defval;
        }
        return s.trim();
    }

    public static String getString(Object s, String defval) {
        if (isEmpty(s)) {
            return defval;
        }
        return s.toString().trim();
    }

    public static String getJmString(Object s) {
        if (isEmpty(s)) {
            return JmConst.STRING_EMPTY;
        }
        return s.toString();
    }

    public static String getIp() {
        String str = null;
        try {
            str = InetAddress.getLocalHost().getHostAddress();
        } catch (UnknownHostException e) {
            e.printStackTrace();
        }
        return str;
    }

    public static String camelToUnderline(String para) {
        if (para.length() < 3) {
            return para.toLowerCase();
        }
        StringBuilder sb = new StringBuilder(para);
        int i = 0;
        for (int i2 = 2; i2 < para.length(); i2++) {
            if (Character.isUpperCase(para.charAt(i2))) {
                sb.insert(i2 + i, CommonConstant.UNDERSCORE);
                i++;
            }
        }
        return sb.toString().toLowerCase();
    }

    public static Field[] getAllFields(Object object) {
        ArrayList arrayList = new ArrayList();
        for (Class<?> cls = object.getClass(); cls != null; cls = cls.getSuperclass()) {
            arrayList.addAll(new ArrayList(Arrays.asList(cls.getDeclaredFields())));
        }
        Field[] fieldArr = new Field[arrayList.size()];
        arrayList.toArray(fieldArr);
        return fieldArr;
    }

    public static String join(Object[] array, String separator, int startIndex, int endIndex) {
        if (array == null) {
            return null;
        }
        if (separator == null) {
            separator = JmConst.STRING_EMPTY;
        }
        int i = endIndex - startIndex;
        if (i <= 0) {
            return JmConst.STRING_EMPTY;
        }
        StringBuilder newStringBuilder = newStringBuilder(i);
        if (array[startIndex] != null) {
            newStringBuilder.append(array[startIndex]);
        }
        for (int i2 = startIndex + 1; i2 < endIndex; i2++) {
            newStringBuilder.append(separator);
            if (array[i2] != null) {
                newStringBuilder.append(array[i2]);
            }
        }
        return newStringBuilder.toString();
    }

    private static StringBuilder newStringBuilder(int noOfItems) {
        return new StringBuilder(noOfItems * 16);
    }

    public static int indexOfIgnoreCase(CharSequence str, CharSequence searchStr, int startPos) {
        if (str == null || searchStr == null) {
            return -1;
        }
        if (startPos < 0) {
            startPos = 0;
        }
        int length = (str.length() - searchStr.length()) + 1;
        if (startPos > length) {
            return -1;
        }
        if (searchStr.length() == 0) {
            return startPos;
        }
        for (int i = startPos; i < length; i++) {
            if (regionMatches(str, true, i, searchStr, 0, searchStr.length())) {
                return i;
            }
        }
        return -1;
    }

    public static boolean regionMatches(CharSequence cs, boolean ignoreCase, int thisStart, CharSequence substring, int start, int length) {
        if ((cs instanceof String) && (substring instanceof String)) {
            return ((String) cs).regionMatches(ignoreCase, thisStart, (String) substring, start, length);
        }
        int i = thisStart;
        int i2 = start;
        int i3 = length;
        int length2 = cs.length() - thisStart;
        int length3 = substring.length() - start;
        if (thisStart < 0 || start < 0 || length < 0 || length2 < length || length3 < length) {
            return false;
        }
        while (true) {
            int i4 = i3;
            i3--;
            if (i4 > 0) {
                int i5 = i;
                i++;
                char charAt = cs.charAt(i5);
                int i6 = i2;
                i2++;
                char charAt2 = substring.charAt(i6);
                if (charAt != charAt2) {
                    if (!ignoreCase) {
                        return false;
                    }
                    if (Character.toUpperCase(charAt) != Character.toUpperCase(charAt2) && Character.toLowerCase(charAt) != Character.toLowerCase(charAt2)) {
                        return false;
                    }
                }
            } else {
                return true;
            }
        }
    }

    public static byte[] decodeBase64(String base64Str) {
        return Base64.decodeBase64(base64Str);
    }

    public static <T> List<T> deepCopy(List<T> list) {
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        ObjectOutputStream objectOutputStream = null;
        ObjectInputStream objectInputStream = null;
        ByteArrayInputStream byteArrayInputStream = null;
        try {
            try {
                objectOutputStream = new ObjectOutputStream(byteArrayOutputStream);
                objectOutputStream.writeObject(list);
                byteArrayInputStream = new ByteArrayInputStream(byteArrayOutputStream.toByteArray());
                objectInputStream = new ObjectInputStream(byteArrayInputStream);
                List<T> list2 = (List) objectInputStream.readObject();
                if (objectOutputStream != null) {
                    try {
                        objectOutputStream.flush();
                        objectOutputStream.close();
                    } catch (IOException e) {
                    }
                }
                if (objectInputStream != null) {
                    try {
                        objectInputStream.close();
                    } catch (IOException e2) {
                    }
                }
                try {
                    byteArrayOutputStream.flush();
                    byteArrayOutputStream.close();
                } catch (IOException e3) {
                }
                if (byteArrayInputStream != null) {
                    try {
                        byteArrayInputStream.close();
                    } catch (IOException e4) {
                    }
                }
                return list2;
            } catch (Throwable th) {
                if (objectOutputStream != null) {
                    try {
                        objectOutputStream.flush();
                        objectOutputStream.close();
                    } catch (IOException e5) {
                    }
                }
                if (objectInputStream != null) {
                    try {
                        objectInputStream.close();
                    } catch (IOException e6) {
                    }
                }
                try {
                    byteArrayOutputStream.flush();
                    byteArrayOutputStream.close();
                } catch (IOException e7) {
                }
                if (byteArrayInputStream != null) {
                    try {
                        byteArrayInputStream.close();
                    } catch (IOException e8) {
                    }
                }
                throw th;
            }
        } catch (Exception e9) {
            e9.printStackTrace();
            if (objectOutputStream != null) {
                try {
                    objectOutputStream.flush();
                    objectOutputStream.close();
                } catch (IOException e10) {
                }
            }
            if (objectInputStream != null) {
                try {
                    objectInputStream.close();
                } catch (IOException e11) {
                }
            }
            try {
                byteArrayOutputStream.flush();
                byteArrayOutputStream.close();
            } catch (IOException e12) {
            }
            if (byteArrayInputStream != null) {
                try {
                    byteArrayInputStream.close();
                } catch (IOException e13) {
                }
            }
            return Collections.emptyList();
        }
    }

    public static JSONObject jsonDeepClone(JSONObject jsonObject) {
        if (null != jsonObject && jsonObject.size() > 0) {
            return JSONObject.parseObject(jsonObject.toJSONString());
        }
        return new JSONObject();
    }

    public static <T> boolean isIn(T obj, T... objs) {
        if (isEmpty(objs)) {
            return false;
        }
        for (T t : objs) {
            if (isEqualsRegardingNull(obj, t)) {
                return true;
            }
        }
        return false;
    }

    public static <T> boolean isNotIn(T obj, T... objs) {
        return !isIn(obj, objs);
    }

    public static boolean isEqualsRegardingNull(Object expected, Object actual) {
        if (expected == null) {
            return actual == null;
        }
        return isEquals(expected, actual);
    }

    public static boolean isEquals(Object expected, Object actual) {
        return expected.equals(actual);
    }

    public static boolean isGt(Date src, Date des) {
        if (null == src || null == des) {
            throw new IllegalArgumentException("参数不能为空");
        }
        if (DateUtils.compareDates(src, des) == 1) {
            return true;
        }
        return false;
    }

    public static boolean isGt(Number src, Number des) {
        if (null == src || null == des) {
            throw new IllegalArgumentException("参数不能为空");
        }
        if (src.doubleValue() > des.doubleValue()) {
            return true;
        }
        return false;
    }

    public static boolean isGe(Date src, Date des) {
        if (null == src || null == des) {
            throw new IllegalArgumentException("参数不能为空");
        }
        if (DateUtils.compareDates(src, des) < 0) {
            return false;
        }
        return true;
    }

    public static boolean isGe(Number src, Number des) {
        if (null == src || null == des) {
            throw new IllegalArgumentException("参数不能为空");
        }
        if (src.doubleValue() < des.doubleValue()) {
            return false;
        }
        return true;
    }

    public static <T> T createFrom(Map<String, Object> map, Class<T> cls) {
        if (isEmpty(map)) {
            return null;
        }
        return (T) JSONObject.parseObject(JSONObject.toJSONString(map), cls);
    }

    public static <T> List<T> createFromListMap(List<Map<String, Object>> sources, Class<T> targetClazz) {
        ArrayList arrayList = new ArrayList();
        if (isNotEmpty(sources)) {
            sources.forEach(source -> {
                arrayList.add(createFrom(source, targetClazz));
            });
        }
        return arrayList;
    }
}
