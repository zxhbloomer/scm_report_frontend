package org.jeecg.modules.drag.dao;

import java.util.List;
import org.jeecg.modules.drag.entity.OnlDragDatasetItem;
import org.jeecgframework.minidao.annotation.MiniDao;
import org.jeecgframework.minidao.annotation.Param;
import org.jeecgframework.minidao.annotation.ResultType;
import org.jeecgframework.minidao.annotation.Sql;
import org.jeecgframework.minidao.pojo.MiniDaoPage;
import org.springframework.stereotype.Repository;

@MiniDao
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/dao/OnlDragDatasetItemDao.class */
public interface OnlDragDatasetItemDao {
    @Sql("SELECT * FROM onl_drag_dataset_item WHERE ID = :id")
    OnlDragDatasetItem get(@Param("id") String str);

    int update(@Param("onlDragDatasetItem") OnlDragDatasetItem onlDragDatasetItem);

    void insert(@Param("onlDragDatasetItem") OnlDragDatasetItem onlDragDatasetItem);

    @ResultType(OnlDragDatasetItem.class)
    MiniDaoPage<OnlDragDatasetItem> getAll(@Param("onlDragDatasetItem") OnlDragDatasetItem onlDragDatasetItem, @Param("page") int i, @Param("rows") int i2);

    @Sql("DELETE from onl_drag_dataset_item WHERE ID = :id")
    void deleteById(@Param("id") String str);

    @Sql("DELETE from onl_drag_dataset_item WHERE head_id = :headId")
    void deleteByMainId(@Param("headId") String str);

    @Sql("SELECT *  from onl_drag_dataset_item WHERE head_id = :headId")
    List<OnlDragDatasetItem> selectByMainId(@Param("headId") String str);
}
