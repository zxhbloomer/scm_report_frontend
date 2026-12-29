package org.jeecg.modules.jmreport.desreport.p011b.p012a;

import com.alibaba.fastjson2.JSONArray;
import java.io.IOException;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.p011b.p012a.p013a.BaseExportPdf;
import org.jeecg.modules.jmreport.desreport.p011b.p014b.OpenPdfTableRender;
import org.springframework.stereotype.Component;

/* compiled from: OpenPdfExportHandler.java */
@Component("openPdfExportStrategy")
/* renamed from: org.jeecg.modules.jmreport.desreport.b.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/b/a/a.class */
public class OpenPdfExportHandler implements BaseExportPdf {
    @Override // org.jeecg.modules.jmreport.desreport.p011b.p012a.p013a.InterfaceC0054a
    /* renamed from: a */
    public void exportToPdf(JimuReport jimuReport, JSONArray jSONArray, float f, HttpServletResponse httpServletResponse) {
        OpenPdfTableRender openPdfTableRender = new OpenPdfTableRender(jimuReport.getJsonStrJson(), f);
        openPdfTableRender.m527a(jSONArray);
        try {
            openPdfTableRender.m529a(httpServletResponse);
        } catch (IOException e) {
            httpServletResponse.setStatus(500);
            e.printStackTrace();
        }
    }
}
