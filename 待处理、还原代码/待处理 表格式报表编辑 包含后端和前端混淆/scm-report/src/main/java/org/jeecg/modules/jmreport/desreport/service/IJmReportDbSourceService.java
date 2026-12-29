package org.jeecg.modules.jmreport.desreport.service;

import java.sql.SQLException;
import java.util.List;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDataSource;
import org.jeecg.modules.jmreport.dyndb.p024vo.JmreportDynamicDataSourceVo;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/IJmReportDbSourceService.class */
public interface IJmReportDbSourceService {
    JmReportDataSource selectById(String str);

    Integer excelQueryCode(String str);

    List<JmReportDataSource> querySourceList(String str, String str2);

    boolean isNoSql(String str) throws Exception;

    boolean isFileDataSource(String str) throws Exception;

    boolean isHave(String[] strArr, String str);

    JmreportDynamicDataSourceVo getByDbKey(String str) throws Exception;

    JmReportDataSource getById(String str);

    void saveOrUpdate(JmReportDataSource jmReportDataSource);

    void removeById(String str);

    void updateConnectTimes(String str, Integer num);

    String getDbKey(String str, String str2);

    void verifyConnectNumber();

    Integer getCount();

    int getTableNum() throws SQLException;
}
