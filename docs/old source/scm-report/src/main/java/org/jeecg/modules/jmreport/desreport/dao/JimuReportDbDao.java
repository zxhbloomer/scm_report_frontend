package org.jeecg.modules.jmreport.desreport.dao;

import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDb;
import org.jeecgframework.minidao.annotation.MiniDao;
import org.jeecgframework.minidao.annotation.Param;
import org.jeecgframework.minidao.annotation.ResultType;
import org.jeecgframework.minidao.annotation.Sql;
import org.jeecgframework.minidao.pojo.MiniDaoPage;
import org.springframework.stereotype.Repository;

@MiniDao
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/dao/JimuReportDbDao.class */
public interface JimuReportDbDao {
    @Sql("SELECT * FROM jimu_report_db WHERE ID = :id")
    JmReportDb get(@Param("id") String str);

    int update(@Param("jimuReportDb") JmReportDb jmReportDb);

    void insert(@Param("jimuReportDb") JmReportDb jmReportDb);

    @ResultType(JmReportDb.class)
    MiniDaoPage<JmReportDb> getAll(@Param("jimuReportDb") JmReportDb jmReportDb, @Param("page") int i, @Param("rows") int i2);

    @Sql("DELETE from jimu_report_db WHERE ID = :id")
    void delete(@Param("id") String str);

    @Sql("DELETE from jimu_report_db WHERE ID = :id")
    void deleteById(@Param("id") String str);

    @ResultType(JmReportDb.class)
    @Sql("SELECT * FROM jimu_report_db WHERE JIMU_REPORT_ID = :jimuReportId")
    List<JmReportDb> selectList(@Param("jimuReportId") String str);

    @ResultType(Map.class)
    List<Map<String, Object>> selectListBySql(@Param("dbDynSql") String str, @Param("sqlParamsMap") Map<String, Object> map);

    @Sql("SELECT COUNT(*) FROM jimu_report_db WHERE JIMU_REPORT_ID=:reportId and is_page='1' <#if dbCode?? && dbCode ?length gt 0>and db_code!=:dbCode</#if>")
    int getCountByReportId(@Param("reportId") String str, @Param("dbCode") String str2);

    @ResultType(Map.class)
    MiniDaoPage<Map<String, Object>> selectPageBySql(@Param("querySql") String str, @Param("page") int i, @Param("rows") int i2, @Param("sqlParamsMap") Map<String, Object> map);

    @Sql("SELECT COUNT(*) FROM jimu_report_db WHERE JIMU_REPORT_ID=:reportId and db_code=:code")
    int getCount(@Param("reportId") String str, @Param("code") String str2);

    @ResultType(JmReportDb.class)
    @Sql("SELECT * FROM jimu_report_db WHERE JIMU_REPORT_ID=:reportId and db_code=:code")
    JmReportDb getReportDb(@Param("reportId") String str, @Param("code") String str2);

    @ResultType(JimuReport.class)
    @Sql("SELECT id FROM jimu_report WHERE code=:code")
    JimuReport getReportByCode(@Param("code") String str);

    @Sql("SELECT count(id) FROM jimu_report_db")
    Integer getDbCount();

    @Sql("DELETE FROM jimu_report_db WHERE jimu_report_id = :jmReportId")
    void deleteByJmReportId(@Param("jmReportId") String str);

    @Sql("DELETE FROM jimu_report_db WHERE jimu_report_id IN (:jmReportIds)")
    void deleteByJmReportIds(@Param("jmReportIds") List<String> list);

    @ResultType(JmReportDb.class)
    MiniDaoPage<JmReportDb> getJmReportSharedDbPageList(@Param("name") String str, @Param("page") Integer num, @Param("rows") Integer num2);

    @ResultType(Long.class)
    @Sql("SELECT count(id) FROM jimu_report_db where JIMU_REPORT_ID = :jimuReportId and JIMU_SHARED_SOURCE_ID = :jimuSharedSourceId")
    Long getCountByReportIdAndDbId(@Param("jimuReportId") String str, @Param("jimuSharedSourceId") String str2);

    @Sql("DELETE FROM jimu_report_db where JIMU_REPORT_ID = :jimuReportId and JIMU_SHARED_SOURCE_ID = :jimuSharedSourceId")
    void unlinkDbByReportIdAndDbId(@Param("jimuReportId") String str, @Param("jimuSharedSourceId") String str2);

    @ResultType(JmReportDb.class)
    @Sql("SELECT id,db_code,db_ch_name,is_list,is_page FROM jimu_report_db where  ID = :jimuSharedSourceId")
    JmReportDb getDbDataByShareReportId(@Param("jimuSharedSourceId") String str);

    @ResultType(JmReportDb.class)
    @Sql("SELECT id,db_code,is_page,jimu_shared_source_id,db_type FROM jimu_report_db where jimu_shared_source_id = :jimuSharedSourceId and jimu_report_id = :reportId")
    JmReportDb getDbCodeByReportDbIdAndShareSourceId(@Param("reportId") String str, @Param("jimuSharedSourceId") String str2);

    @Sql("SELECT count(id) FROM jimu_report_db where jimu_shared_source_id = :jimuSharedSourceId")
    Long getCountByReportShareSourceId(@Param("jimuSharedSourceId") String str);
}
