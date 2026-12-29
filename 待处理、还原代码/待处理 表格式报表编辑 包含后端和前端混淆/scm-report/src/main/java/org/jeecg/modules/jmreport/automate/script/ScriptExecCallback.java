package org.jeecg.modules.jmreport.automate.script;

import org.jeecg.modules.jmreport.common.p009vo.Result;

/* compiled from: ScriptExecCallback.java */
@FunctionalInterface
/* renamed from: org.jeecg.modules.jmreport.automate.c.d */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/c/d.class */
public interface ScriptExecCallback {
    /* renamed from: a */
    void onExecResult(Result<?> result);
}
