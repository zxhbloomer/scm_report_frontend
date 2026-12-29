package org.jeecg.modules.jmreport.desreport.express.p015a.p016a;

import java.util.ArrayList;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.express.Script;
import org.jeecg.modules.jmreport.desreport.express.p015a.AbstractJmExpressSupport;
import org.springframework.util.CollectionUtils;

/* compiled from: CaseSupport.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.express.a.a.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/a/a/c.class */
public class CaseSupport extends AbstractJmExpressSupport {

    /* renamed from: b */
    private static final String LOGICAL_OPERATORS_REGEX = "\\&\\&|\\|\\|";

    /* renamed from: c */
    private static final Pattern LOGICAL_OPERATORS_PATTERN = Pattern.compile(LOGICAL_OPERATORS_REGEX);

    @Override // org.jeecg.modules.jmreport.desreport.express.p015a.AbstractC0062a
    /* renamed from: a */
    public void processScript(Script script) {
        boolean z = false;
        String text = script.getText();
        if (Pattern.compile("=case(\\(.*\\s*,\\s*.*\\s*,*\\s*.*\\))").matcher(text).find()) {
            z = true;
            script.setExpression(processCaseExpression(text));
        }
        script.setInit(z);
        if (!z && this.abstractJmExpressSupport != null) {
            this.abstractJmExpressSupport.processScript(script);
        }
    }

    /* renamed from: a */
    private static String processCaseExpression(String str) {
        String replace = str.replace("=case", "case");
        int indexOf = replace.indexOf("(");
        int indexOf2 = replace.indexOf(JmConst.COMMA);
        String substring = replace.substring(indexOf + 1, indexOf2);
        ArrayList arrayList = new ArrayList();
        Matcher matcher = LOGICAL_OPERATORS_PATTERN.matcher(substring);
        while (matcher.find()) {
            arrayList.add(matcher.group());
        }
        String[] split = substring.split(LOGICAL_OPERATORS_REGEX);
        StringBuilder sb = new StringBuilder();
        int i = 0;
        int length = split.length;
        for (int i2 = 0; i2 < length; i2++) {
            String str2 = split[i2];
            Matcher matcher2 = Pattern.compile("([^=!><]*)([=!><]{1,2})([^=!><]*)").matcher(str2);
            if (matcher2.find() && matcher2.groupCount() == 3) {
                String trim = matcher2.group(1).trim();
                if (trim.length() == 0) {
                    trim = "nil";
                }
                String group = matcher2.group(2);
                String trim2 = matcher2.group(3).trim();
                if (trim2.length() == 0) {
                    trim2 = "nil";
                }
                str2 = trim + group + trim2;
            }
            if (!CollectionUtils.isEmpty(arrayList) && arrayList.size() > i) {
                sb.append(str2).append((String) arrayList.get(i));
            } else {
                sb.append(str2);
            }
            i++;
        }
        return replace.substring(0, indexOf + 1) + ((Object) sb) + replace.substring(indexOf2);
    }
}
