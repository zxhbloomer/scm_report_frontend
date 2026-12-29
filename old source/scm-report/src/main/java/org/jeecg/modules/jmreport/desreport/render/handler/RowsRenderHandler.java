package org.jeecg.modules.jmreport.desreport.render.handler;

import com.alibaba.fastjson2.JSONObject;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;

/* compiled from: RowsRenderHandler.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.render.handler.d */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/handler/d.class */
public interface RowsRenderHandler {
    /* renamed from: a */
    boolean mo649a(RenderInfo renderInfo, JSONObject jSONObject);

    /* renamed from: b */
    JSONObject mo651b(RenderInfo renderInfo, JSONObject jSONObject);

    /* renamed from: a */
    Object mo652a(ReportDbInfo reportDbInfo);

    /* renamed from: a */
    default String m790a(String str, Integer num, String str2, JSONObject jSONObject, JSONObject jSONObject2) {
        return null;
    }

    /* renamed from: a */
    default String m791a(String str) {
        return RegexMatches.m802a(str, 1);
    }

    /* renamed from: a */
    default JSONObject m792a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num) {
        return jSONObject2;
    }
}
