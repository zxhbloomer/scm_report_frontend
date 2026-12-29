package org.jeecg.modules.jmreport.common.interceptor.pdf;

import java.sql.SQLException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.jmreport.common.interceptor.pdfhelper.JimuReportPdfHelper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.servlet.HandlerInterceptor;

/* compiled from: JimuReportPdfHelperInterceptor.java */
/* renamed from: org.jeecg.modules.jmreport.common.interceptor.a.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/interceptor/a/b.class */
public class JimuReportPdfHelperInterceptor implements HandlerInterceptor {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportPdfHelperInterceptor.class);

    public boolean preHandle(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, Object obj) throws SQLException {
//        return ((Boolean) C0149c.getInstance().m1509a("am1yZXBvcnQuZGVzcmVwb3J0LnRlbXBsYXRlLmNvbXBvbmVudHMuYmFyX3BoX3NldHRpbmc=", "Y29tbW9uLmludGVyY2VwdG9yLnBkZmhlbHBlci5KaW11UmVwb3J0UGRmSGVscGVy", "doPreCheck", httpServletRequest, httpServletResponse)).booleanValue();
//        return ((Boolean) JmPackLoaderUtils.getInstance().invokeMethod("jmreport.desreport.template.components.bar_ph_setting", "common.interceptor.pdfhelper.JimuReportPdfHelper", "doPreCheck", httpServletRequest, httpServletResponse)).booleanValue();
        return JimuReportPdfHelper.doPreCheck(httpServletRequest, httpServletResponse);
    }
}
