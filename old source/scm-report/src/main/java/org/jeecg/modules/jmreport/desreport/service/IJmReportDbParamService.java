package org.jeecg.modules.jmreport.desreport.service;

import com.alibaba.fastjson2.JSONArray;
import java.util.List;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbParam;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/IJmReportDbParamService.class */
public interface IJmReportDbParamService {
    void deleteParamByIds(JSONArray jSONArray);

    void deleteParamByIdsAndUpdateDbSql(JSONArray jSONArray, String str, String str2);

    void deleteByReportId(String str);

    void saveOrUpdateBatch(List<JmReportDbParam> list);

    List<JmReportDbParam> list(String str);

    List<JmReportDbParam> queryParamByDbcode(String str, String str2);
}
