package org.jeecg.modules.drag.dao;

import com.alibaba.fastjson2.JSONArray;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.drag.entity.OnlDragDataSource;
import org.jeecgframework.minidao.annotation.MiniDao;
import org.jeecgframework.minidao.annotation.Param;
import org.jeecgframework.minidao.annotation.ResultType;
import org.jeecgframework.minidao.annotation.Sql;
import org.jeecgframework.minidao.pojo.MiniDaoPage;
import org.springframework.stereotype.Repository;

@MiniDao
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/dao/OnlDragDataSourceDao.class */
public interface OnlDragDataSourceDao {
    @ResultType(OnlDragDataSource.class)
    MiniDaoPage<OnlDragDataSource> getAll(@Param("onlDragDataSource") OnlDragDataSource onlDragDataSource, @Param("page") Integer num, @Param("rows") Integer num2);

    void insert(@Param("onlDragDataSource") OnlDragDataSource onlDragDataSource);

    void update(@Param("onlDragDataSource") OnlDragDataSource onlDragDataSource);

    @Sql("DELETE from jimu_report_data_source WHERE ID = :id")
    void deleteById(@Param("id") String str);

    @Sql("SELECT * FROM jimu_report_data_source WHERE ID = :id")
    OnlDragDataSource get(@Param("id") String str);

    List<OnlDragDataSource> getAll(@Param("onlDragDataSource") OnlDragDataSource onlDragDataSource);

    @ResultType(Map.class)
    List<Map<String, Object>> selectListBySql(@Param("tableName") String str, @Param("queryFields") Map<String, Object> map, @Param("timeCondition") Map map2);

    @ResultType(Map.class)
    List<Map<String, Object>> selectRawTableList(@Param("tableName") String str, @Param("queryCondition") JSONArray jSONArray);

    @ResultType(Map.class)
    List<Map<String, Object>> selectTableBySql(@Param("tableName") String str, @Param("queryFields") Map<String, Object> map, @Param("timeCondition") Map map2);

    Integer count(@Param("onlDragDataSource") OnlDragDataSource onlDragDataSource);

    @ResultType(Map.class)
    @Sql("${sql}")
    List<Map<String, Object>> getAllTable(@Param("sql") String str);

    @Sql("SELECT * FROM jimu_report_data_source WHERE report_id = :reportId")
    OnlDragDataSource getByReportId(@Param("reportId") String str);

    @ResultType(Map.class)
    @Sql("SELECT id,table_name FROM onl_cgform_head")
    List<Map<String, String>> getOnlineTable();

    @Sql("SELECT db_field_name FROM onl_cgform_field WHERE cgform_head_id = :headId")
    List<String> getOnlineTableByHeadId(@Param("headId") String str);
}
