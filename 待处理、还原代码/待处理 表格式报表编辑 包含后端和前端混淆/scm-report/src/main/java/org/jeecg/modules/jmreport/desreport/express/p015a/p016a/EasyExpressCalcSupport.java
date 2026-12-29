package org.jeecg.modules.jmreport.desreport.express.p015a.p016a;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.Script;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.jeecg.modules.jmreport.desreport.express.p015a.AbstractJmExpressSupport;

/* compiled from: EasyExpressCalcSupport.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.express.a.a.f */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/a/a/f.class */
public class EasyExpressCalcSupport extends AbstractJmExpressSupport {

    /* renamed from: b */
    public static String[] supportedFunctions = (String[]) ExpressUtil.FUNCTION_SET.toArray(new String[0]);

    /* renamed from: c */
    public static final String rangePattern = "^([A-Z]+)([0-9]+):([A-Z]+)([0-9]+)$";

    /* renamed from: d */
    public static final String functionPattern = "^[A-Za-z]+\\([A-Za-z0-9,:\\s]+\\)(\\s*[+\\-*/].*)$";

    @Override // org.jeecg.modules.jmreport.desreport.express.p015a.AbstractC0062a
    /* renamed from: a */
    public void processScript(Script script) {
        String text = script.getText();
        boolean z = false;
        int i = 0;
        while (true) {
            if (i >= supportedFunctions.length) {
                break;
            }
            String str = supportedFunctions[i];
            if (OkConvertUtils.isNotEmpty(str) && str.endsWith("(")) {
                str = str.substring(0, str.length() - 1);
            }
            if (!OkConvertUtils.isNotEmpty(text) || !text.trim().startsWith("=" + str + "(")) {
                i++;
            } else {
                if ("sum".equalsIgnoreCase(str)) {
                    script.setArgIsNumber(false);
                }
                String replace = text.replace("=", JmConst.STRING_EMPTY);
                Matcher matcher = Pattern.compile(functionPattern).matcher(replace);
                String str2 = JmConst.STRING_EMPTY;
                while (matcher.find()) {
                    str2 = matcher.group(1);
                    replace = replace.replace(str2, JmConst.STRING_EMPTY);
                    if (OkConvertUtils.isNotEmpty(str2)) {
                        str2 = str2.replaceAll("\\s", JmConst.STRING_EMPTY);
                    }
                }
                if (text.indexOf(":") > 0) {
                    replace = processRangeExpression(replace, str);
                }
                String str3 = replace + str2;
                script.setExpression(str3);
                String replace2 = str3.replace(str, JmConst.STRING_EMPTY).replace("(", JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                String[] split = replace2.split(JmConst.COMMA);
                ArrayList<String> arrayList = new ArrayList();
                for (String str4 : split) {
                    if (str4.startsWith("'") && str4.endsWith("'")) {
                        arrayList.add(str4);
                    } else {
                        arrayList.addAll(Arrays.asList(str4.split("\\s*[+\\-*/(]\\s*")));
                    }
                }
                HashMap hashMap = new HashMap(5);
                int size = arrayList.size();
                for (String str5 : arrayList) {
                    if ("AVERAGE".equalsIgnoreCase(str) || supportedFunctions[2].equalsIgnoreCase(str)) {
                        hashMap.put(str5.trim(), null);
                    } else {
                        hashMap.put(str5.trim(), 0);
                    }
                }
                if (replace2.trim().endsWith(JmConst.COMMA)) {
                    size++;
                }
                hashMap.put(JmConst.JM_EXP_ARG_SIZE, Integer.valueOf(size));
                script.setEnv(hashMap);
                z = true;
            }
        }
        script.setInit(z);
        if (!z && this.abstractJmExpressSupport != null) {
            this.abstractJmExpressSupport.processScript(script);
        }
    }

    /* renamed from: a */
    private static String processRangeExpression(String str, String str2) {
        String str3;
        String replace = str.replace(str2, JmConst.STRING_EMPTY).replace("(", JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
        Matcher matcher = Pattern.compile("^([A-Z]+)([0-9]+):([A-Z]+)([0-9]+)$").matcher(replace);
        if (replace.matches("^([A-Z]+)([0-9]+):([A-Z]+)([0-9]+)$")) {
            String str4 = JmConst.STRING_EMPTY;
            String str5 = JmConst.STRING_EMPTY;
            String str6 = JmConst.STRING_EMPTY;
            String str7 = JmConst.STRING_EMPTY;
            while (true) {
                str3 = str7;
                if (!matcher.find()) {
                    break;
                }
                str4 = matcher.group(1);
                str6 = matcher.group(2);
                str5 = matcher.group(3);
                str7 = matcher.group(4);
            }
            ArrayList arrayList = new ArrayList();
            int m596c = ExpressUtil.convertColumnToNumber(str4);
            int m596c2 = ExpressUtil.convertColumnToNumber(str5);
            int parseInt = Integer.parseInt(str6);
            int parseInt2 = Integer.parseInt(str3);
            for (int i = m596c; i <= m596c2; i++) {
                String m597a = ExpressUtil.convertNumberToColumn(i);
                for (int i2 = parseInt; i2 <= parseInt2; i2++) {
                    arrayList.add(m597a + i2);
                }
            }
            return str2 + "(" + String.join(JmConst.COMMA, arrayList) + JmConst.RIGHT_BRACKET;
        }
        return str;
    }
}
