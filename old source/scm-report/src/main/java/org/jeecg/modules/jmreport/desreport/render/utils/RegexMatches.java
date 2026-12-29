package org.jeecg.modules.jmreport.desreport.render.utils;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.Stack;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/utils/RegexMatches.class */
public class RegexMatches {

    /* renamed from: a */
    public static final String f598a = "\\{([a-zA-Z0-9_\\u4e00-\\u9fa5]+).(\\S+)}";

    /* renamed from: b */
    public static final String f599b = "([a-zA-Z0-9_\\u4e00-\\u9fa5]+).(\\S+)";

    /* renamed from: c */
    public static final String f600c = "^[#$]\\{\\s*([a-zA-Z0-9_\\u4e00-\\u9fa5]+).(\\S+)\\}$";

    /* renamed from: d */
    public static final String f601d = "([a-zA-Z0-9]+).(\\S+)";

    /* renamed from: e */
    public static final String f602e = "([0-9]+)";

    /* renamed from: f */
    public static final String f603f = "([A-Z]+)";

    /* renamed from: g */
    public static final String f604g = "([A-Z]+)";

    /* renamed from: h */
    public static final String f605h = "([A-Z]{1,2})([0-9]+)";

    /* renamed from: i */
    public static final String f606i = "^#\\{.*\\[a-zA-Z\\+]\\}$";

    /* renamed from: j */
    public static final String f607j = "^([a-zA-Z]*)\\((.*)\\)$";

    /* renamed from: k */
    public static final String f608k = "pyGroupEngine[\":]+true";

    /* renamed from: l */
    public static final String f609l = "^(select)\\s.*";

    /* renamed from: m */
    private static final Pattern f610m = Pattern.compile("[A-Z]+[0-9]+");

    /* renamed from: n */
    private static final Pattern f611n = Pattern.compile("\\d+(\\.\\d+)?");

    /* renamed from: o */
    private static final Pattern f612o = Pattern.compile("[+\\-*/]");

    public static void main(String[] args) {
        Matcher matcher = Pattern.compile(f601d).matcher("group(username)");
        if (matcher.find()) {
            System.out.println("Found value: " + matcher.group(0));
            System.out.println("Found value: " + matcher.group(1));
            System.out.println("Found value: " + matcher.group(2));
        } else {
            System.out.println("未匹配!");
        }
        m811f("=SUM(D8,D5,D6)");
        m807c("=SUM(B6,P6,N6,L6,J6,H6,F6,D6)");
        System.out.println(m802a("${test.name}天", 2));
    }

    /* renamed from: a */
    public static String m802a(String str, int i) {
        if (OkConvertUtils.isNotEmpty(str)) {
            Matcher matcher = Pattern.compile(f598a).matcher(str);
            if (matcher.find()) {
                return matcher.group(i);
            }
            return null;
        }
        return null;
    }

    /* renamed from: b */
    public static String m803b(String str, int i) {
        if (OkConvertUtils.isNotEmpty(str)) {
            Matcher matcher = Pattern.compile(f598a).matcher(str);
            if (matcher.find()) {
                String group = matcher.group();
                if (StringUtils.isNotBlank(group) && group.indexOf("jeecg.compute(") == 1) {
                    return group.split(JmConst.COMMA)[i];
                }
                return matcher.group(i);
            }
            return null;
        }
        return null;
    }

    /* renamed from: a */
    public static String m804a(String str, int i, String str2) {
        if (OkConvertUtils.isNotEmpty(str)) {
            Matcher matcher = Pattern.compile(f599b).matcher(str);
            if (matcher.find()) {
                return matcher.group(i);
            }
            return null;
        }
        return null;
    }

    /* renamed from: a */
    public static Set<String> m805a(String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            HashSet hashSet = new HashSet();
            Matcher matcher = Pattern.compile(f602e).matcher(str);
            while (matcher.find()) {
                hashSet.add(matcher.group());
            }
            return hashSet;
        }
        return null;
    }

    /* renamed from: b */
    public static Set<String> m806b(String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            HashSet hashSet = new HashSet();
            Matcher matcher = Pattern.compile("([A-Z]+)").matcher(str);
            while (matcher.find()) {
                hashSet.add(matcher.group());
            }
            return hashSet;
        }
        return null;
    }

    /* renamed from: c */
    public static Set<String> m807c(String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            LinkedHashSet linkedHashSet = new LinkedHashSet();
            Matcher matcher = Pattern.compile("([A-Z]+)").matcher(str);
            while (matcher.find()) {
                if (matcher.group().length() <= 2) {
                    linkedHashSet.add(matcher.group());
                }
            }
            return linkedHashSet;
        }
        return null;
    }

    /* renamed from: d */
    public static List<String> m808d(String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            ArrayList arrayList = new ArrayList();
            Matcher matcher = Pattern.compile(f607j).matcher(str);
            while (matcher.find()) {
                arrayList.add(matcher.group(0));
                arrayList.add(matcher.group(1));
                arrayList.add(matcher.group(2));
            }
            return arrayList;
        }
        return null;
    }

    /* renamed from: c */
    public static String m809c(String str, int i) {
        if (OkConvertUtils.isNotEmpty(str)) {
            Matcher matcher = Pattern.compile(f601d).matcher(str);
            if (matcher.find()) {
                return matcher.group(i);
            }
            return null;
        }
        return null;
    }

    /* renamed from: e */
    public static JSONObject m810e(String str) {
        StringBuffer stringBuffer = new StringBuffer();
        if (OkConvertUtils.isNotEmpty(str)) {
            Matcher matcher = Pattern.compile("[\\\"' ]*[^:\\\"' ]*[\\\"' ]*:").matcher(str);
            while (matcher.find()) {
                matcher.appendReplacement(stringBuffer, matcher.group());
            }
            matcher.appendTail(stringBuffer);
            return JSONObject.parseObject(stringBuffer.toString());
        }
        return null;
    }

    /* renamed from: f */
    public static List<String> m811f(String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            ArrayList arrayList = new ArrayList();
            Matcher matcher = Pattern.compile(f605h).matcher(str);
            while (matcher.find()) {
                arrayList.add(matcher.group(0));
                arrayList.add(matcher.group(1));
                arrayList.add(matcher.group(2));
            }
            return arrayList;
        }
        return null;
    }

    /* renamed from: a */
    public static List<String> m812a(String str, String str2) {
        if (OkConvertUtils.isNotEmpty(str)) {
            ArrayList arrayList = new ArrayList();
            Matcher matcher = Pattern.compile(str2).matcher(str);
            while (matcher.find()) {
                arrayList.addAll(Arrays.asList(matcher.group(2).split("[\\+\\,\\-\\*\\/]{1}")));
            }
            return arrayList;
        }
        return null;
    }

    /* renamed from: g */
    public static List<String> m813g(String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            ArrayList arrayList = new ArrayList();
            arrayList.addAll(Arrays.asList(str.split("[\\+\\,\\-\\*\\/]{1}")));
            return arrayList;
        }
        return null;
    }

    /* renamed from: a */
    public static JSONArray m814a(List<Map<String, Object>> list) {
        StringBuffer stringBuffer = new StringBuffer();
        if (OkConvertUtils.isNotEmpty(list)) {
            Matcher matcher = Pattern.compile("[\\\"' ]*[^:\\\"' ]*[\\\"' ]*:").matcher(JSON.toJSONString(list));
            while (matcher.find()) {
                matcher.appendReplacement(stringBuffer, matcher.group().toLowerCase());
            }
            matcher.appendTail(stringBuffer);
            return JSON.parseArray(stringBuffer.toString());
        }
        return null;
    }

    /* renamed from: a */
    public static boolean m815a(JSONObject jSONObject) {
        return jSONObject.containsKey("pyGroupEngine") && jSONObject.getBoolean("pyGroupEngine").booleanValue();
    }

    /* renamed from: h */
    public static boolean m816h(String str) {
        boolean z;
        if (OkConvertUtils.isEmpty(str) || !str.startsWith("=")) {
            return false;
        }
        String substring = str.replaceAll("\\s+", JmConst.STRING_EMPTY).substring(1);
        Stack stack = new Stack();
        boolean z2 = true;
        int i = 0;
        while (i < substring.length()) {
            char charAt = substring.charAt(i);
            if (charAt == '(') {
                stack.push(Character.valueOf(charAt));
                z = true;
            } else if (charAt == ')') {
                if (stack.isEmpty()) {
                    return false;
                }
                stack.pop();
                z = false;
            } else if (Character.isLetter(charAt)) {
                int i2 = i;
                while (i < substring.length() && Character.isLetter(substring.charAt(i))) {
                    i++;
                }
                while (i < substring.length() && Character.isDigit(substring.charAt(i))) {
                    i++;
                }
                if (!f610m.matcher(substring.substring(i2, i)).matches()) {
                    return false;
                }
                i--;
                z = false;
            } else if (Character.isDigit(charAt)) {
                int i3 = i;
                while (i < substring.length() && (Character.isDigit(substring.charAt(i)) || substring.charAt(i) == '.')) {
                    i++;
                }
                if (!f611n.matcher(substring.substring(i3, i)).matches()) {
                    return false;
                }
                i--;
                z = false;
            } else {
                if ("+-*/".indexOf(charAt) == -1 || z2 || !f612o.matcher(String.valueOf(charAt)).matches()) {
                    return false;
                }
                z = true;
            }
            z2 = z;
            i++;
        }
        return stack.isEmpty() && !z2;
    }

    /* renamed from: i */
    public static boolean m817i(String str) {
        return Pattern.compile(f609l, 2).matcher(str).matches();
    }
}
