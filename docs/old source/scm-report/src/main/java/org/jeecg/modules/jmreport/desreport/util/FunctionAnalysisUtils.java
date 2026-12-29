package org.jeecg.modules.jmreport.desreport.util;

import com.alibaba.fastjson2.JSONObject;
import com.googlecode.aviator.AviatorEvaluator;
import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorString;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.ExcelUtil;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.render.utils.ExcelColumn;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/FunctionAnalysisUtils.class */
public class FunctionAnalysisUtils {

    /* renamed from: a */
    private static final Logger f639a = LoggerFactory.getLogger(FunctionAnalysisUtils.class);

    /* renamed from: a */
    public static String m1118a(Object obj, JSONObject jSONObject) {
        String str = JmConst.STRING_EMPTY;
        if (OkConvertUtils.isNotEmpty(obj)) {
            String obj2 = obj.toString();
            if (obj2.contains(JmConst.SUM)) {
                obj2 = obj2.replaceAll(JmConst.SUM, JmConst.STRING_EMPTY).replace("(", JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                str = m1119a(JmConst.SUM, obj2, jSONObject);
            }
            if (obj2.contains(JmConst.AVERAGE)) {
                obj2 = obj2.replaceAll(JmConst.AVERAGE, JmConst.STRING_EMPTY).replace("(", JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                str = m1119a(JmConst.AVERAGE, obj2, jSONObject);
            }
            if (obj2.contains(JmConst.MAX)) {
                obj2 = obj2.replaceAll(JmConst.MAX, JmConst.STRING_EMPTY).replace("(", JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                str = m1119a(JmConst.MAX, obj2, jSONObject);
            }
            if (obj2.contains(JmConst.MIN)) {
                obj2 = obj2.replaceAll(JmConst.MIN, JmConst.STRING_EMPTY).replace("(", JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                str = m1119a(JmConst.MIN, obj2, jSONObject);
            }
            if (obj2.contains("=")) {
                str = m1119a("=", obj2.replaceAll("=", JmConst.STRING_EMPTY), jSONObject);
            }
        }
        return str;
    }

    /* JADX WARN: Multi-variable type inference failed */
    /* renamed from: a */
    public static String m1119a(String str, String str2, JSONObject jSONObject) {
        HashMap hashMap = new HashMap(5);
        Map<String, Object> m1123a = m1123a(str2);
        if (null != m1123a && m1123a.size() > 0) {
            int intValue = Integer.valueOf(String.valueOf(m1123a.get("type"))).intValue();
            String valueOf = String.valueOf(m1123a.get(JmConst.JSON_ROW));
            String valueOf2 = String.valueOf(m1123a.get(JmConst.JSON_COL));
            List list = (List) m1123a.get("list");
            ArrayList arrayList = new ArrayList();
            if (JmConst.PDF_NUMBER_1.intValue() == intValue) {
                m1121a(valueOf, valueOf2, jSONObject, arrayList);
            }
            if (JmConst.PDF_NUMBER_2.intValue() == intValue) {
                m1122b(valueOf, valueOf2, jSONObject, arrayList);
            }
            Map hashMap2 = new HashMap(5);
            if (JmConst.PDF_NUMBER_3.intValue() == intValue) {
                hashMap2 = m1120a(jSONObject, (List<String>) list);
            }
            if (JmConst.SUM.equals(str)) {
                AviatorEvaluator.addFunction(new SumFunction());
                hashMap.put("list", arrayList);
                return (String) AviatorEvaluator.execute("sum(list)", hashMap);
            }
            if (JmConst.AVERAGE.equals(str)) {
                AviatorEvaluator.addFunction(new AverageFunction());
                hashMap.put("list", arrayList);
                return (String) AviatorEvaluator.execute("average(list)", hashMap);
            }
            if (JmConst.MAX.equals(str)) {
                AviatorEvaluator.addFunction(new MaxFunction());
                hashMap.put("list", arrayList);
                return (String) AviatorEvaluator.execute("max(list)", hashMap);
            }
            if (JmConst.MIN.equals(str)) {
                AviatorEvaluator.addFunction(new MinFunction());
                hashMap.put("list", arrayList);
                return (String) AviatorEvaluator.execute("min(list)", hashMap);
            }
            if ("=".equals(str)) {
                if (null != hashMap2 && hashMap2.size() > 0) {
                    return String.valueOf(AviatorEvaluator.execute(str2, hashMap2));
                }
                return str2;
            }
            return null;
        }
        return null;
    }

    /* renamed from: a */
    private static Map<String, Object> m1120a(JSONObject jSONObject, List<String> list) {
        HashMap hashMap = new HashMap(5);
        for (String str : jSONObject.keySet()) {
            if (!JmConst.JSON_CELLS.equals(str) && !JmConst.IS_DRAG.equals(str) && !"len".equals(str)) {
                Integer valueOf = Integer.valueOf(Integer.parseInt(str) + 1);
                JSONObject jSONObject2 = jSONObject.getJSONObject(str).getJSONObject(JmConst.JSON_CELLS);
                for (String str2 : jSONObject2.keySet()) {
                    Integer valueOf2 = Integer.valueOf(str2);
                    if (!"-1".equals(str2)) {
                        String m794a = ExcelColumn.m794a(Integer.valueOf(valueOf2.intValue() + 1));
                        Object obj = jSONObject2.getJSONObject(str2).get("text");
                        String str3 = m794a + valueOf;
                        int i = 0;
                        while (true) {
                            if (i < list.size()) {
                                String str4 = list.get(i);
                                if (!str4.equals(str3) || !OkConvertUtils.isNotEmpty(obj) || !m1125a(CommonConstant.REGEX, String.valueOf(obj))) {
                                    i++;
                                } else {
                                    hashMap.put(str4, Double.valueOf(obj.toString()));
                                    break;
                                }
                            }
                        }
                    }
                }
            }
        }
        return hashMap;
    }

    /* renamed from: a */
    public static void m1121a(String str, String str2, JSONObject jSONObject, List<Double> list) {
        String[] split = str.split(JmConst.COMMA);
        String[] split2 = str2.split(JmConst.COMMA);
        if (split.length > 1) {
            String str3 = split[0];
            String str4 = split[1];
            for (int parseInt = Integer.parseInt(str3) - 1; parseInt < Integer.parseInt(str4); parseInt++) {
                JSONObject jSONObject2 = jSONObject.getJSONObject(String.valueOf(parseInt));
                if (null != jSONObject2) {
                    JSONObject jSONObject3 = jSONObject2.getJSONObject(JmConst.JSON_CELLS);
                    for (String str5 : split2) {
                        Object obj = jSONObject3.getJSONObject(String.valueOf(Integer.parseInt(str5) - 1)).get("text");
                        if (OkConvertUtils.isNotEmpty(obj) && m1125a(CommonConstant.REGEX, String.valueOf(obj))) {
                            list.add(Double.valueOf(obj.toString()));
                        }
                    }
                }
            }
            return;
        }
        if (split2.length > 1) {
            String str6 = split2[0];
            String str7 = split2[1];
            for (String str8 : split) {
                JSONObject jSONObject4 = jSONObject.getJSONObject(String.valueOf(Integer.parseInt(str8) - 1));
                if (null != jSONObject4) {
                    JSONObject jSONObject5 = jSONObject4.getJSONObject(JmConst.JSON_CELLS);
                    for (int parseInt2 = Integer.parseInt(str6) - 1; parseInt2 < Integer.parseInt(str7); parseInt2++) {
                        Object obj2 = jSONObject5.getJSONObject(String.valueOf(parseInt2)).get("text");
                        if (OkConvertUtils.isNotEmpty(obj2) && m1125a(CommonConstant.REGEX, String.valueOf(obj2))) {
                            list.add(Double.valueOf(obj2.toString()));
                        }
                    }
                }
            }
        }
    }

    /* renamed from: b */
    public static void m1122b(String str, String str2, JSONObject jSONObject, List<Double> list) {
        String[] split = str.split(JmConst.COMMA);
        String[] split2 = str2.split(JmConst.COMMA);
        for (String str3 : split) {
            JSONObject jSONObject2 = jSONObject.getJSONObject(String.valueOf(Integer.parseInt(str3) - 1));
            if (null != jSONObject2) {
                JSONObject jSONObject3 = jSONObject2.getJSONObject(JmConst.JSON_CELLS);
                for (String str4 : split2) {
                    Object obj = jSONObject3.getJSONObject(String.valueOf(Integer.parseInt(str4) - 1)).get("text");
                    if (OkConvertUtils.isNotEmpty(obj) && m1125a(CommonConstant.REGEX, String.valueOf(obj))) {
                        list.add(Double.valueOf(obj.toString()));
                    }
                }
            }
        }
    }

    /* renamed from: a */
    public static Map<String, Object> m1123a(String str) {
        String[] strArr = new String[0];
        HashMap hashMap = new HashMap(5);
        int i = 0;
        if (str.contains(":")) {
            strArr = str.split(":");
            i = 1;
        }
        if (str.contains(JmConst.COMMA)) {
            strArr = str.split(JmConst.COMMA);
            i = 2;
        }
        ArrayList arrayList = new ArrayList();
        if (ExcelUtil.containsAny(JmConst.OPERATOR, str)) {
            Matcher matcher = Pattern.compile("[A-Z]+[0-9]+").matcher(str);
            while (matcher.find()) {
                arrayList.add(matcher.group());
            }
            i = 3;
        }
        StringBuilder sb = new StringBuilder();
        StringBuilder sb2 = new StringBuilder();
        StringBuilder sb3 = new StringBuilder();
        StringBuilder sb4 = new StringBuilder();
        for (int i2 = 0; i2 < strArr.length; i2++) {
            String str2 = strArr[i2];
            String str3 = strArr[i2];
            String replaceAll = str3.replaceAll("[^a-zA-Z].*", JmConst.STRING_EMPTY);
            if (!sb3.toString().contains(replaceAll)) {
                sb2.append(ExcelColumn.m793a(replaceAll, replaceAll.length())).append(JmConst.COMMA);
            }
            String replaceAll2 = str2.replaceAll("[^0-9]", JmConst.STRING_EMPTY);
            if (!sb4.toString().contains(replaceAll2)) {
                sb.append(replaceAll2).append(JmConst.COMMA);
            }
            sb3.append(str3).append(JmConst.COMMA);
            sb4.append(replaceAll2).append(JmConst.COMMA);
        }
        hashMap.put("type", Integer.valueOf(i));
        hashMap.put(JmConst.JSON_ROW, sb.toString());
        hashMap.put(JmConst.JSON_COL, sb2.toString());
        hashMap.put("list", arrayList);
        return hashMap;
    }

    /* renamed from: a */
    public static String m1124a(String str, List<String> list) {
        StringBuilder sb = new StringBuilder();
        String str2 = str;
        for (int i = 0; i < str.length(); i++) {
            char charAt = str.charAt(i);
            String str3 = str2;
            String valueOf = String.valueOf(charAt);
            if ("+".equals(valueOf)) {
                list.add(valueOf);
                String substring = str3.substring(0, str3.indexOf(charAt));
                str2 = str2.substring(str3.indexOf(charAt) + 1);
                sb.append(substring).append(JmConst.COMMA);
            } else if ("-".equals(valueOf)) {
                list.add(valueOf);
                String substring2 = str3.substring(0, str3.indexOf(charAt));
                str2 = str2.substring(str3.indexOf(charAt) + 1);
                sb.append(substring2).append(JmConst.COMMA);
            } else if (JmConst.PDF_RIDE.equals(valueOf)) {
                list.add(valueOf);
                String substring3 = str3.substring(0, str3.indexOf(charAt));
                str2 = str2.substring(str3.indexOf(charAt) + 1);
                sb.append(substring3).append(JmConst.COMMA);
            } else {
                if ("/".equals(valueOf)) {
                    list.add(valueOf);
                    String substring4 = str3.substring(0, str3.indexOf(charAt));
                    str2 = str2.substring(str3.indexOf(charAt) + 1);
                    sb.append(substring4).append(JmConst.COMMA);
                }
                if (i == str.length() - 1) {
                    sb.append(str2);
                }
            }
        }
        return sb.toString();
    }

    /* renamed from: a */
    public static boolean m1125a(String str, String str2) {
        return Pattern.compile(str).matcher(String.valueOf(str2)).matches();
    }

    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/FunctionAnalysisUtils$SumFunction.class */
    public static class SumFunction extends AbstractFunction {
        public AviatorObject call(Map<String, Object> env, AviatorObject arg1) {
            Object value = arg1.getValue(env);
            float f = 0.0f;
            if (List.class.isAssignableFrom(value.getClass())) {
                Iterator it = ((List) value).iterator();
                while (it.hasNext()) {
                    f += Float.parseFloat(String.valueOf((Double) it.next()));
                }
            }
            return new AviatorString(String.valueOf(f));
        }

        public String getName() {
            return "sum";
        }
    }

    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/FunctionAnalysisUtils$AverageFunction.class */
    public static class AverageFunction extends AbstractFunction {
        public AviatorObject call(Map<String, Object> env, AviatorObject arg1) {
            Object value = arg1.getValue(env);
            float f = 0.0f;
            if (List.class.isAssignableFrom(value.getClass())) {
                List list = (List)value;
                Iterator it = ((List) value).iterator();
                while (it.hasNext()) {
                    f += Float.parseFloat(String.valueOf((Double) it.next()));
                }
//                f /= r0.size();
                f /=  list.size();
            }
            return new AviatorString(String.valueOf(f));
        }

        public String getName() {
            return "average";
        }
    }

    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/FunctionAnalysisUtils$MaxFunction.class */
    public static class MaxFunction extends AbstractFunction {
        public AviatorObject call(Map<String, Object> env, AviatorObject arg1) {
            Object value = arg1.getValue(env);
            float f = 0.0f;
            if (List.class.isAssignableFrom(value.getClass())) {
//                for (Double d : (List) value) {
//                    if (d.doubleValue() > f) {
//                        f = Float.parseFloat(String.valueOf(d));
//                    }
//                }
                for (Object obj : (List) value) {
                    if (obj instanceof Number) { // 确保元素是 Number 类型
                        double d = ((Number) obj).doubleValue();
                        if (d > f) {
                            f = (float) d;
                        }
                    }
                }
            }
            return new AviatorString(String.valueOf(f));
        }

        public String getName() {
            return "max";
        }
    }

    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/FunctionAnalysisUtils$MinFunction.class */
    public static class MinFunction extends AbstractFunction {
        public AviatorObject call(Map<String, Object> env, AviatorObject arg1) {
            Object value = arg1.getValue(env);
            float f = 0.0f;
            if (List.class.isAssignableFrom(value.getClass())) {
//                for (Double d : (List) value) {
//                    if (f == 0.0d) {
//                        f = Float.parseFloat(String.valueOf(d));
//                    }
//                    if (d.doubleValue() < f) {
//                        f = Float.parseFloat(String.valueOf(d));
//                    }
//                }
                for (Object obj : (List) value) {
                    if (obj instanceof Number) {  // 确保每个元素是数字类型
                        double d = ((Number) obj).doubleValue();
                        if (d < f) {
                            f = (float) d;
                        }
                    }
                }
            }
            return new AviatorString(String.valueOf(f));
        }

        public String getName() {
            return "min";
        }
    }

    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/FunctionAnalysisUtils$CustomFunction.class */
    public static class CustomFunction extends AbstractFunction {
        public AviatorObject call(Map<String, Object> env, AviatorObject arg1, AviatorObject arg2) {
            Object value = arg1.getValue(env);
            Object value2 = arg2.getValue(env);
            Class<?> cls = value.getClass();
            Class<?> cls2 = value2.getClass();
            float f = 0.0f;
            String str = JmConst.STRING_EMPTY;
            if (List.class.isAssignableFrom(cls) && List.class.isAssignableFrom(cls2)) {
                List list = (List) value;
                List list2 = (List) value2;
                int i = -1;
                for (int i2 = 0; i2 < list.size(); i2++) {
                    Double d = (Double) list.get(i2);
                    String str2 = JmConst.STRING_EMPTY;
                    if (i <= list2.size() && i > -1) {
                        str2 = (String) list2.get(i);
                    }
                    str = str + str2 + d;
                    i++;
                }
                f = ((Double) AviatorEvaluator.execute(str)).floatValue();
            }
            return new AviatorString(String.valueOf(f));
        }

        public String getName() {
            return "custom";
        }
    }
}
