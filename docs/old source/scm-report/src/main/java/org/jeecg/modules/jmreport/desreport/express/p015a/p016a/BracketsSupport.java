package org.jeecg.modules.jmreport.desreport.express.p015a.p016a;

import java.util.HashMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.Script;
import org.jeecg.modules.jmreport.desreport.express.p015a.AbstractJmExpressSupport;

/* compiled from: BracketsSupport.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.express.a.a.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/a/a/b.class */
public class BracketsSupport extends AbstractJmExpressSupport {
    @Override // org.jeecg.modules.jmreport.desreport.express.p015a.AbstractC0062a
    /* renamed from: a */
    public void processScript(Script script) {
        boolean z = false;
        String text = script.getText();
        if (text.startsWith(JmConst.EQUAL_LEFT_BRACKET) && text.endsWith(JmConst.RIGHT_BRACKET)) {
            z = true;
            String replaceFirst = text.replaceFirst("=\\(", JmConst.STRING_EMPTY);
            String substring = replaceFirst.substring(0, replaceFirst.length() - 1);
            script.setExpression(substring);
            Matcher matcher = Pattern.compile("[A-Z]{1,2}[0-9]{1,3}").matcher(substring);
            HashMap hashMap = new HashMap(5);
            while (matcher.find()) {
                hashMap.put(matcher.group(), 0);
            }
            if (OkConvertUtils.isNotEmpty(hashMap)) {
                script.setEnv(hashMap);
            }
        }
        script.setInit(z);
        if (!z && this.abstractJmExpressSupport != null) {
            this.abstractJmExpressSupport.processScript(script);
        }
    }
}
