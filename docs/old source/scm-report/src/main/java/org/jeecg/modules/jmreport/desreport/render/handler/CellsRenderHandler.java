package org.jeecg.modules.jmreport.desreport.render.handler;

import com.alibaba.fastjson2.JSONObject;
import java.util.Map;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;

/* compiled from: CellsRenderHandler.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.render.handler.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/handler/b.class */
public interface CellsRenderHandler {
    /* renamed from: a */
    boolean mo742a(JSONObject jSONObject, String str);

    /* renamed from: a */
    void mo743a(RenderInfo renderInfo, JSONObject jSONObject, String str);

    /* renamed from: a */
    default Map mo744a(RenderInfo renderInfo, JSONObject jSONObject, Integer num, JSONObject jSONObject2, JSONObject jSONObject3, String str, String str2, Map map) {
        return null;
    }
}
