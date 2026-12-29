package org.jeecg.modules.jmreport.desreport.p011b.p012a.p013a;

import com.alibaba.fastjson2.JSONArray;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;

/* compiled from: BaseExportPdf.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.b.a.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/b/a/a/a.class */
public interface BaseExportPdf {
    /* renamed from: a */
    void exportToPdf(JimuReport jimuReport, JSONArray jSONArray, float f, HttpServletResponse httpServletResponse);
}
