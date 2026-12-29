package org.jeecg.modules.jmreport.desreport.render.handler;

import com.alibaba.fastjson2.JSONObject;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;

/* compiled from: RowRenderHandler.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.render.handler.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/handler/c.class */
public interface RowRenderHandler {
    /* renamed from: a */
    boolean mo689a(RenderInfo renderInfo, JSONObject jSONObject);

    /* renamed from: a */
    String mo769a(String str, Integer num, String str2, JSONObject jSONObject, JSONObject jSONObject2);

    /* renamed from: a */
    JSONObject mo708a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num, Integer num2);

    /* renamed from: a */
    Object mo692a(RenderInfo renderInfo, ReportDbInfo reportDbInfo);

    /* renamed from: b */
    default JSONObject mo690b(RenderInfo renderInfo, JSONObject jSONObject) {
        return jSONObject;
    }

    /* renamed from: a */
    default JSONObject mo691a(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num) {
        return null;
    }

    /* renamed from: a */
    default String m789a(String str) {
        String m803b = RegexMatches.m803b(str, 1);
        if (OkConvertUtils.isNotEmpty(m803b) && m803b.contains(ExpConstant.INDEX)) {
            m803b = m803b.substring(0, m803b.indexOf(ExpConstant.INDEX));
        }
        return m803b;
    }

    /* renamed from: b */
    default JSONObject mo706b(RenderInfo renderInfo, JSONObject jSONObject, JSONObject jSONObject2, Integer num) {
        return jSONObject2;
    }
}
