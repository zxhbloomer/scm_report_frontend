package org.jeecg.modules.jmreport.desreport.express.p015a.p016a;

import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.express.Script;
import org.jeecg.modules.jmreport.desreport.express.p015a.AbstractJmExpressSupport;

/* compiled from: MathSupport.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.express.a.a.h */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/a/a/h.class */
public class MathSupport extends AbstractJmExpressSupport {

    /* renamed from: b */
    public static final String EXP_PATTERN = "^=EXP\\(([0-9\\.]*)\\s*,\\s*[0-9]{1}\\)$";

    /* renamed from: c */
    public static final String[] MATH_FUNCTIONS = {"ROUND", "FLOOR", "round", "floor"};

    @Override // org.jeecg.modules.jmreport.desreport.express.p015a.AbstractC0062a
    /* renamed from: a */
    public void processScript(Script script) {
        boolean z = false;
        String text = script.getText();
        String[] strArr = MATH_FUNCTIONS;
        int length = strArr.length;
        int i = 0;
        while (true) {
            if (i >= length) {
                break;
            }
            Matcher matcher = Pattern.compile(EXP_PATTERN.replace("EXP", strArr[i])).matcher(text);
            if (!matcher.find()) {
                i++;
            } else {
                z = true;
                String replace = text.replace("=", JmConst.STRING_EMPTY);
                if (matcher.group(1).length() == 0) {
                    String[] split = replace.split(JmConst.COMMA);
                    script.setExpression(split[0] + "0," + split[1]);
                } else {
                    script.setExpression(replace);
                }
            }
        }
        script.setInit(z);
        if (!z && this.abstractJmExpressSupport != null) {
            this.abstractJmExpressSupport.processScript(script);
        }
    }
}
