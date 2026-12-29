package org.jeecg.modules.jmreport.desreport.render.p018a.p019a;

import com.alibaba.fastjson2.JSONObject;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/* compiled from: FormBaseRenderStrategy.java */
@Component("formRenderStrategy")
/* renamed from: org.jeecg.modules.jmreport.desreport.render.a.a.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/a/a/c.class */
public class FormBaseRenderStrategy extends BaseBaseRenderStrategy {

    /* renamed from: a */
    private static final Logger f542a = LoggerFactory.getLogger(FormBaseRenderStrategy.class);

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.p019a.C0077b, org.jeecg.modules.jmreport.desreport.render.p018a.p019a.AbstractC0076a, org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0090a
    /* renamed from: a */
    public boolean handleRender(RenderInfo renderInfo) {
        return isStrategyMatch(FormBaseRenderStrategy.class, renderInfo);
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.p018a.p019a.C0077b
    /* renamed from: a */
    public JSONObject mo684a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num, Integer num2, Boolean bool) {
        return null;
    }
}
