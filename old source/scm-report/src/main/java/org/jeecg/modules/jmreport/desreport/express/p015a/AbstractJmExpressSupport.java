package org.jeecg.modules.jmreport.desreport.express.p015a;

import org.jeecg.modules.jmreport.desreport.express.Script;

/* compiled from: AbstractJmExpressSupport.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.express.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/a/a.class */
public abstract class AbstractJmExpressSupport {

    /* renamed from: a */
    protected AbstractJmExpressSupport abstractJmExpressSupport;

    /* renamed from: a */
    public abstract void processScript(Script script);

    public void setNextSupport(AbstractJmExpressSupport next) {
        this.abstractJmExpressSupport = next;
    }
}
