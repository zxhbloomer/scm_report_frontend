package org.jeecg.modules.jmreport.desreport.render.handler;

import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;

/* compiled from: BaseRenderHandler.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.render.handler.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/handler/a.class */
public interface BaseRenderHandler {
    /* renamed from: a */
    boolean handleRender(RenderInfo renderInfo);

    /* renamed from: b */
    void initializeRenderInfo(RenderInfo renderInfo);

    /* renamed from: c */
    JimuReport mo679c(RenderInfo renderInfo);
}
