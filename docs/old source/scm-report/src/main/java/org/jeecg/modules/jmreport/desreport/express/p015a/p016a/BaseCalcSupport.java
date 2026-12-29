package org.jeecg.modules.jmreport.desreport.express.p015a.p016a;

import java.util.HashMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.express.Script;
import org.jeecg.modules.jmreport.desreport.express.p015a.AbstractJmExpressSupport;
import org.jeecg.modules.jmreport.desreport.util.PatternConst;

/* compiled from: BaseCalcSupport.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.express.a.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/a/a/a.class */
public class BaseCalcSupport extends AbstractJmExpressSupport {
    @Override // org.jeecg.modules.jmreport.desreport.express.p015a.AbstractC0062a
    /* renamed from: a */
    public void processScript(Script script) {
        boolean z = false;
        String replace = script.getText().replace("=", JmConst.STRING_EMPTY);
        String replaceAll = replace.replaceAll("\\(", JmConst.STRING_EMPTY).replaceAll("\\)", JmConst.STRING_EMPTY);
        Matcher matcher = PatternConst.f681n.matcher(replaceAll);
        if (matcher.find()) {
            z = true;
            String m623a = formatExpression(replace, replaceAll);
            script.setExpression(m623a);
            String[] split = replaceAll.split("\\s*[\\+\\-\\*\\/\\(]{1}\\s*");
            HashMap hashMap = new HashMap(5);
            for (String str : split) {
                if (str != null && !JmConst.STRING_EMPTY.equals(str)) {
                    Matcher matcher2 = Pattern.compile("\\s*[\\+\\-\\*\\/\\(]{1}\\s*" + str).matcher(m623a);
                    while (matcher2.find()) {
                        if (matcher.group(0).indexOf("/") >= 0) {
                            hashMap.put(str, 1);
                        }
                    }
                    if (hashMap.get(str) == null) {
                        hashMap.put(str, 0);
                    }
                }
            }
            script.setEnv(hashMap);
        }
        script.setInit(z);
        if (!z && this.abstractJmExpressSupport != null) {
            this.abstractJmExpressSupport.processScript(script);
        }
    }

    /* renamed from: a */
    private String formatExpression(String str, String str2) {
        if (str2.matches("^[-+*/]")) {
            str = "0" + str;
        }
        if (str2.matches(".*[-+*/]$")) {
            str = str + "0";
        }
        return str.replaceAll("(\\()([+\\-*/]+)", "$10$2").replaceAll("([+\\-*/]+)(\\))", "$10$2").replaceAll("([\\+|\\-|\\*|\\/])(\\s*)([\\+|\\-|\\*|\\/])", "$10$3");
    }
}
