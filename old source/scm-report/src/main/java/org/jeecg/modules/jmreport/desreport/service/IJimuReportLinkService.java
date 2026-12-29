package org.jeecg.modules.jmreport.desreport.service;

import java.util.List;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportLink;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/IJimuReportLinkService.class */
public interface IJimuReportLinkService {
    String saveAndEdit(JimuReportLink jimuReportLink);

    List<JimuReportLink> queryByIds(String str);

    void removeById(String str);

    List<JimuReportLink> getLinkData(String str, String str2);
}
