package org.jeecg.modules.jmreport.api.data;

import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.desreport.model.JmPage;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/api/data/IDataSetFactory.class */
public interface IDataSetFactory {
    List<Map<String, Object>> createData(Map<String, Object> map);

    JmPage createPageData(Map<String, Object> map);
}
