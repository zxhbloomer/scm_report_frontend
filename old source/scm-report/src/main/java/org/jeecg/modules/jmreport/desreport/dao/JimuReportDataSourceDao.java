package org.jeecg.modules.jmreport.desreport.dao;

import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDataSource;
import org.jeecgframework.minidao.annotation.MiniDao;
import org.jeecgframework.minidao.annotation.Param;
import org.jeecgframework.minidao.annotation.ResultType;
import org.jeecgframework.minidao.annotation.Sql;
import org.jeecgframework.minidao.pojo.MiniDaoPage;
import org.springframework.stereotype.Repository;

@MiniDao
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/dao/JimuReportDataSourceDao.class */
public interface JimuReportDataSourceDao {
    @Sql("SELECT * FROM jimu_report_data_source WHERE ID = :id")
    JmReportDataSource get(@Param("id") String str);

    @Sql("SELECT * FROM jimu_report_data_source WHERE REPORT_ID = :reportId and DB_TYPE='FILES'")
    JmReportDataSource getFileDataSource(@Param("reportId") String str);

    @Sql("UPDATE jimu_report_data_source SET connect_times = :connectTimes WHERE ID = :id")
    void updateConnectTimes(@Param("id") String str, @Param("connectTimes") Integer num);

    int update(@Param("jimuReportDataSource") JmReportDataSource jmReportDataSource);

    void insert(@Param("jimuReportDataSource") JmReportDataSource jmReportDataSource);

    @ResultType(JmReportDataSource.class)
    MiniDaoPage<JmReportDataSource> getAll(@Param("jimuReportDataSource") JmReportDataSource jmReportDataSource, @Param("page") int i, @Param("rows") int i2);

    @Sql("DELETE from jimu_report_data_source WHERE ID = :id")
    void delete(@Param("id") String str);

    @Sql("DELETE from jimu_report_data_source WHERE ID = :id")
    void deleteById(@Param("id") String str);

    @Sql("SELECT count(id) FROM jimu_report_data_source WHERE id = :id")
    Integer excelQueryId(@Param("id") String str);

    @ResultType(JmReportDataSource.class)
    List<JmReportDataSource> selectListByUser(@Param("createBy") String str, @Param("tenantId") String str2, @Param("withoutDbType") String str3);

    @Sql("SELECT ID FROM jimu_report_data_source WHERE TYPE = 'report' AND ID = :dbKey AND CREATE_BY = :username")
    String getDbKey(@Param("dbKey") String str, @Param("username") String str2);

    @ResultType(Map.class)
    @Sql("${sql}")
    List<Map<String, Object>> getAllTable(@Param("sql") String str);

    @Sql("SELECT count(id) FROM jimu_report_data_source WHERE type = 'report'")
    Integer getCount();
}
