package org.jeecg.modules.jmreport.desreport.express.p015a.p016a;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.Script;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.jeecg.modules.jmreport.desreport.express.p015a.AbstractJmExpressSupport;

/* compiled from: EasyExpressChangeColonSupport.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.express.a.a.g */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/a/a/g.class */
public class EasyExpressChangeColonSupport extends AbstractJmExpressSupport {

    /* renamed from: b */
    public static String[] supportedFunctions = (String[]) ExpressUtil.FUNCTION_SET.toArray(new String[0]);

    /* renamed from: c */
    public static final String rangePattern = "^([A-Z]+)([0-9]+):([A-Z]+)([0-9]+)$";

    /* renamed from: d */
    public static final String expressionPattern = "exp\\([A-Z]+\\d+:+[A-Z]+\\d+\\)";

    /* renamed from: e */
    public static final String operatorPattern = "[=,(]";

    @Override // org.jeecg.modules.jmreport.desreport.express.p015a.AbstractC0062a
    /* renamed from: a */
    public void processScript(Script script) {
        String text = script.getText();
        boolean z = false;
        HashMap hashMap = new HashMap(5);
        for (int i = 0; i < supportedFunctions.length; i++) {
            String str = supportedFunctions[i];
            String replace = text.replace("=", JmConst.STRING_EMPTY);
            Matcher matcher = Pattern.compile(operatorPattern + str.replace("(", "\\(")).matcher(text.trim());
            if (OkConvertUtils.isNotEmpty(text) && matcher.find()) {
                Matcher matcher2 = Pattern.compile(expressionPattern.replace("exp", str.replace("(", JmConst.STRING_EMPTY))).matcher(replace.trim());
                while (matcher2.find()) {
                    String group = matcher2.group();
                    String str2 = JmConst.STRING_EMPTY;
                    if (group.indexOf(":") > 0) {
                        str2 = convertRangeExpression(group, str);
                        replace = replace.replace(group, str2);
                    }
                    replace = replace.replaceAll("\\s", JmConst.STRING_EMPTY);
                    script.setExpression(replace);
                    for (String str3 : str2.replace(str, JmConst.STRING_EMPTY).replace("(", JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY).split("\\s*[+\\-*/(,]\\s*")) {
                        if ("AVERAGE".equalsIgnoreCase(str) || supportedFunctions[2].equalsIgnoreCase(str)) {
                            hashMap.put(str3.trim(), null);
                        } else {
                            hashMap.put(str3.trim(), 0);
                        }
                    }
                }
                z = true;
            }
        }
        if (z) {
            script.setEnv(hashMap);
        }
        if (this.abstractJmExpressSupport != null) {
            this.abstractJmExpressSupport.processScript(script);
        }
    }

    /* renamed from: a */
    private static String convertRangeExpression(String str, String str2) {
        String str3;
        Matcher matcher = Pattern.compile("^([A-Z]+)([0-9]+):([A-Z]+)([0-9]+)$").matcher(str.replace(str2, JmConst.STRING_EMPTY).replace("(", JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY));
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
        return str2 + String.join(JmConst.COMMA, arrayList) + JmConst.RIGHT_BRACKET;
    }
}
