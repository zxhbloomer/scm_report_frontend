package org.jeecg.modules.jmreport.desreport.service;

import org.jeecg.modules.jmreport.desreport.entity.JmReportMap;
import org.jeecg.modules.jmreport.desreport.model.JmPage;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/IJmReportMapService.class */
public interface IJmReportMapService {
    void saveMapSource(JmReportMap jmReportMap);

    JmPage<JmReportMap> queryPageList(JmReportMap jmReportMap, Integer num, Integer num2);

    void removeById(String str);

    JmReportMap queryMapByCode(String str, String str2, String str3, String str4);
}
