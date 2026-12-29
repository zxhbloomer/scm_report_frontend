package org.jeecg.modules.jmreport.desreport.service;

import com.alibaba.fastjson2.JSONObject;
import java.util.List;
import java.util.Map;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/IJmReportExportExcel.class */
public interface IJmReportExportExcel {
    Map<String, Object> exportExcel(String str, JSONObject jSONObject, List list, Boolean bool) throws Exception;
}
