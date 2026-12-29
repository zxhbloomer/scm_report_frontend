package org.jeecg.modules.jmreport.desreport.express.p015a.p016a;

import java.util.HashMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.express.Script;
import org.jeecg.modules.jmreport.desreport.express.p015a.AbstractJmExpressSupport;

/* compiled from: CellArgumentSupport.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.express.a.a.d */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/a/a/d.class */
public class CellArgumentSupport extends AbstractJmExpressSupport {
    @Override // org.jeecg.modules.jmreport.desreport.express.p015a.AbstractC0062a
    /* renamed from: a */
    public void processScript(Script script) {
        boolean z = false;
        String text = script.getText();
        Matcher matcher = Pattern.compile("^=.*\\(([A-Z]+[0-9]+)\\)$").matcher(text);
        if (matcher.find()) {
            z = true;
            script.setExpression(text.replace("=", JmConst.STRING_EMPTY));
            String group = matcher.group(1);
            HashMap hashMap = new HashMap(5);
            hashMap.put(group, JmConst.STRING_EMPTY);
            script.setEnv(hashMap);
        }
        script.setInit(z);
        if (!z && this.abstractJmExpressSupport != null) {
            this.abstractJmExpressSupport.processScript(script);
        }
    }
}
