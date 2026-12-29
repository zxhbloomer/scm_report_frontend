package org.jeecg.modules.jmreport.desreport.dao;

import java.util.List;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportExportJob;
import org.jeecgframework.minidao.annotation.MiniDao;
import org.jeecgframework.minidao.annotation.Param;
import org.jeecgframework.minidao.annotation.ResultType;
import org.jeecgframework.minidao.annotation.Sql;
import org.jeecgframework.minidao.pojo.MiniDaoPage;
import org.springframework.stereotype.Repository;

@MiniDao
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/dao/JimuReportExportJobDao.class */
public interface JimuReportExportJobDao {
    @Sql("SELECT * FROM jimu_report_export_job WHERE ID = :id")
    JimuReportExportJob get(@Param("id") String str);

    int insert(@Param("jimuReportExportJob") JimuReportExportJob jimuReportExportJob);

    int update(@Param("jimuReportExportJob") JimuReportExportJob jimuReportExportJob);

    @ResultType(JimuReportExportJob.class)
    MiniDaoPage<JimuReportExportJob> pageList(@Param("jimuReportExportJob") JimuReportExportJob jimuReportExportJob, @Param("page") int i, @Param("rows") int i2);

    @ResultType(JimuReportExportJob.class)
    List<JimuReportExportJob> queryAllByStatus(@Param("status") Integer num);

    @Sql("DELETE from jimu_report_export_job WHERE id = :id")
    int deleteById(@Param("id") String str);
}
