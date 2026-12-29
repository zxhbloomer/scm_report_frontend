package org.jeecg.modules.drag.dao;

import java.util.List;
import org.jeecg.modules.drag.entity.OnlDragDatasetParam;
import org.jeecgframework.minidao.annotation.MiniDao;
import org.jeecgframework.minidao.annotation.Param;
import org.jeecgframework.minidao.annotation.ResultType;
import org.jeecgframework.minidao.annotation.Sql;
import org.jeecgframework.minidao.pojo.MiniDaoPage;
import org.springframework.stereotype.Repository;

@MiniDao
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/dao/OnlDragDatasetParamDao.class */
public interface OnlDragDatasetParamDao {
    @Sql("SELECT * FROM onl_drag_dataset_param WHERE ID = :id")
    OnlDragDatasetParam get(@Param("id") String str);

    int update(@Param("onlDragDatasetParam") OnlDragDatasetParam onlDragDatasetParam);

    void insert(@Param("onlDragDatasetParam") OnlDragDatasetParam onlDragDatasetParam);

    @ResultType(OnlDragDatasetParam.class)
    MiniDaoPage<OnlDragDatasetParam> getAll(@Param("onlDragDatasetParam") OnlDragDatasetParam onlDragDatasetParam, @Param("page") int i, @Param("rows") int i2);

    @Sql("DELETE from onl_drag_dataset_param WHERE ID = :id")
    void deleteById(@Param("id") String str);

    @Sql("DELETE from onl_drag_dataset_param WHERE head_id = :headId")
    void deleteByMainId(@Param("headId") String str);

    @Sql("SELECT * from onl_drag_dataset_param WHERE head_id = :headId")
    List<OnlDragDatasetParam> selectByMainId(@Param("headId") String str);
}
