package org.jeecg.modules.jmreport.desreport.dao;

import java.util.List;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportShare;
import org.jeecgframework.minidao.annotation.MiniDao;
import org.jeecgframework.minidao.annotation.Param;
import org.jeecgframework.minidao.annotation.Sql;
import org.springframework.stereotype.Repository;

@MiniDao
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/dao/JimuReportShareDao.class */
public interface JimuReportShareDao {
    @Sql("select * from jimu_report_share where report_id = :reportId")
    JimuReportShare selectJurisdiction(@Param("reportId") String str);

    int update(@Param("jimuReportShare") JimuReportShare jimuReportShare);

    void insert(@Param("jimuReportShare") JimuReportShare jimuReportShare);

    @Sql("select status,share_token,last_update_time,term_of_validity from jimu_report_share where share_token = :shareToken")
    JimuReportShare getShareByShareToken(@Param("shareToken") String str);

    @Sql("DELETE FROM jimu_report_share WHERE report_id = :jmReportId")
    void deleteByJmReportId(@Param("jmReportId") String str);

    @Sql("DELETE FROM jimu_report_share WHERE report_id IN (:jmReportIds)")
    void deleteByJmReportIds(@Param("jmReportIds") List<String> list);
}
