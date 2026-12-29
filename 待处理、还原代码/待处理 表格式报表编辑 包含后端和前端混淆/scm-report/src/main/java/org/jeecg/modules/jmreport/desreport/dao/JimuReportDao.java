package org.jeecg.modules.jmreport.desreport.dao;

import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.p009vo.JmDictModel;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbParam;
import org.jeecg.modules.jmreport.desreport.model.JmExpBacker;
import org.jeecgframework.minidao.annotation.MiniDao;
import org.jeecgframework.minidao.annotation.Param;
import org.jeecgframework.minidao.annotation.ResultType;
import org.jeecgframework.minidao.annotation.Sql;
import org.jeecgframework.minidao.pojo.MiniDaoPage;
import org.springframework.stereotype.Repository;

@MiniDao
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/dao/JimuReportDao.class */
public interface JimuReportDao {
    @Sql("SELECT * FROM jimu_report WHERE ID = :id")
    JimuReport get(@Param("id") String str);

    int update(@Param("jimuReport") JimuReport jimuReport);

    @Sql("update jimu_report set VIEW_COUNT = VIEW_COUNT +1 WHERE ID = :id")
    int updateViewCount(@Param("id") String str);

    void insert(@Param("jimuReport") JimuReport jimuReport);

    @ResultType(JimuReport.class)
    MiniDaoPage<JimuReport> getAll(@Param("jimuReport") JimuReport jimuReport, @Param("page") int i, @Param("rows") int i2);

    @Sql("DELETE from jimu_report WHERE ID = :id")
    void delete(@Param("id") String str);

    @Sql("DELETE from jimu_report WHERE ID = :id")
    void deleteById(@Param("id") String str);

    @Sql("SELECT COUNT(name) FROM jimu_report WHERE del_flag = '0' AND name = :name")
    Integer excelQueryName(@Param("name") String str);

    Integer getCountByName(@Param("name") String str, @Param("tenantId") String str2);

    @ResultType(JmReportDbParam.class)
    List<JmReportDbParam> queryReportParam(@Param("reportId") String str);

    @ResultType(JmDictModel.class)
    List<JmDictModel> queryDictBySql(@Param("sql") String str);

    @ResultType(JmDictModel.class)
    MiniDaoPage<JmDictModel> queryDictBySqlPage(@Param("sql") String str, @Param("page") int i, @Param("rows") int i2, @Param("sqlParamsMap") Map<String, Object> map);

    @ResultType(JimuReport.class)
    List<JimuReport> getReportByUser(@Param("username") String str, @Param("reportId") String str2);

    @ResultType(JmExpBacker.class)
    JmExpBacker queryExpValue(@Param("expFullSql") String str, @Param("sqlParamsMap") Map<String, Object> map);

    @ResultType(JimuReport.class)
    MiniDaoPage<JimuReport> pageList(@Param("jimuReport") JimuReport jimuReport, @Param("page") int i, @Param("rows") int i2, @Param("typeList") List<String> list);

    @ResultType(JimuReport.class)
    MiniDaoPage<JimuReport> pageReportFolderList(@Param("jimuReport") JimuReport jimuReport, @Param("page") int i, @Param("rows") int i2, @Param("typeList") List<String> list, @Param("parentId") String str);

    @ResultType(JimuReport.class)
    @Sql("select id  from  jimu_report where create_by=:username and id=:id")
    JimuReport getReportData(@Param("id") String str, @Param("username") String str2);

    @Sql("SELECT COUNT(*) FROM jimu_report WHERE del_flag = '0' AND id = :reportId")
    Long count(@Param("reportId") String str);

    Integer getCount(@Param("submitForm") Integer num);

    @Sql("DELETE from jimu_report WHERE id IN (:jmReportIds) ")
    void deleteByReportIds(@Param("jmReportIds") List<String> list);

    @ResultType(String.class)
    List<String> selectDelReportIds(@Param("username") String str, @Param("tenantId") String str2);

    @Sql("update jimu_report set update_count=:updateCount+1 WHERE id=:id and update_count = :updateCount")
    int modifyUpdateCount(@Param("id") String str, @Param("updateCount") Integer num);

    @Sql("select count(1) from jimu_report where type = :categoryId")
    Long selectCountByCategoryId(@Param("categoryId") String str);

    @ResultType(JmDictModel.class)
    MiniDaoPage<JmDictModel> queryInitValueDict(@Param("sql") String str, @Param("sqlParamsMap") Map<String, Object> map);
}
