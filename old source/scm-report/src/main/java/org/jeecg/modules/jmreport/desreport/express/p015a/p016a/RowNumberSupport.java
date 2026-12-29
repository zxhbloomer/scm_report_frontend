package org.jeecg.modules.jmreport.desreport.express.p015a.p016a;

import java.util.HashMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.express.Script;
import org.jeecg.modules.jmreport.desreport.express.p015a.AbstractJmExpressSupport;

/* compiled from: RowNumberSupport.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.express.a.a.i */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/a/a/i.class */
public class RowNumberSupport extends AbstractJmExpressSupport {
    @Override // org.jeecg.modules.jmreport.desreport.express.p015a.AbstractC0062a
    /* renamed from: a */
    public void processScript(Script script) {
        boolean z = false;
        Matcher matcher = Pattern.compile("^(row|ROW)\\((\\d{0,3}?)\\)$").matcher(script.getText().replace("=", JmConst.STRING_EMPTY));
        if (matcher.find()) {
            z = true;
            script.setExpression("row(index)");
            String group = matcher.group(2);
            if (group == null || JmConst.STRING_EMPTY.equals(group)) {
                group = JmConst.JSON_ROW;
            }
            HashMap hashMap = new HashMap(5);
            hashMap.put("index", 1);
            script.setEnv(hashMap);
            script.setRowNumKey(group);
        }
        script.setInit(z);
        if (!z && this.abstractJmExpressSupport != null) {
            this.abstractJmExpressSupport.processScript(script);
        }
    }
}
