package org.jeecg.modules.jmreport.desreport.service;

import com.alibaba.fastjson2.JSONArray;
import java.util.List;
import java.util.Map;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/IJmReportExportPdf.class */
public interface IJmReportExportPdf {
    Map<String, Object> exportPdf(HttpServletResponse httpServletResponse, JimuReport jimuReport, List list);

    Map<String, Object> exportPdf(JimuReport jimuReport, JSONArray jSONArray, float f);

    void exportPdf(JimuReport jimuReport, JSONArray jSONArray, float f, HttpServletResponse httpServletResponse);
}
