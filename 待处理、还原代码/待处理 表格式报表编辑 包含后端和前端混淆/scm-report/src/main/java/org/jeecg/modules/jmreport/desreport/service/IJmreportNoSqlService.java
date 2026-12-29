package org.jeecg.modules.jmreport.desreport.service;

import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.dyndb.p024vo.JmreportDynamicDataSourceVo;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/IJmreportNoSqlService.class */
public interface IJmreportNoSqlService {
    List<Map<String, Object>> findList(String str, String str2);

    Boolean testConnection(JmreportDynamicDataSourceVo jmreportDynamicDataSourceVo);

    List<Map<String, Object>> findListByCalcite(String str, String str2, Map<String, Object> map);

    Object findOneByCalcite(String str, String str2, Map<String, Object> map);
}
