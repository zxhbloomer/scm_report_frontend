package org.jeecg.modules.jmreport.common.interceptor.pdf;

import java.util.ArrayList;
import java.util.List;

import org.jeecg.modules.jmreport.common.interceptor.pdfhelper.JimuReportPdfHelper;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/* compiled from: JimuReportPdfHelperConfiguration.java */
@Configuration("jimuReportPdfHelperConfiguration")
/* renamed from: org.jeecg.modules.jmreport.common.interceptor.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/interceptor/a/a.class */
public class JimuReportPdfHelperConfiguration implements WebMvcConfigurer {

    /* renamed from: a */
    private List<String> list = new ArrayList();

    /* renamed from: a */
    public JimuReportPdfHelperInterceptor pdfHelperInterceptor() {
        return new JimuReportPdfHelperInterceptor();
    }

    /* JADX WARN: Type inference failed for: r1v1, types: [java.lang.Object, java.util.List<java.lang.String>] */
    public void addInterceptors(InterceptorRegistry registry) {
//        this.f241a = C0149c.getInstance().m1509a("am1yZXBvcnQuZGVzcmVwb3J0LnRlbXBsYXRlLmNvbXBvbmVudHMuYmFyX3BoX3NldHRpbmc=", "Y29tbW9uLmludGVyY2VwdG9yLnBkZmhlbHBlci5KaW11UmVwb3J0UGRmSGVscGVy", "jimuReportInterceptUrls", new Object[0]);
//        registry.addInterceptor(m73a()).addPathPatterns(this.f241a);
//        this.f241a = (List<String>) C0149c.getInstance().m1509a("jmreport.desreport.template.components.bar_ph_setting", "common.interceptor.pdfhelper.JimuReportPdfHelper", "jimuReportInterceptUrls", new Object[0]);

        this.list = JimuReportPdfHelper.jimuReportInterceptUrls();
        registry.addInterceptor(pdfHelperInterceptor()).addPathPatterns(this.list);
    }
}
