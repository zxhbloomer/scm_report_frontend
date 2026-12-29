package org.jeecg.modules.drag.dao;

import java.util.List;
import org.jeecg.modules.drag.entity.OnlDragComp;
import org.jeecgframework.minidao.annotation.MiniDao;
import org.jeecgframework.minidao.annotation.Param;
import org.jeecgframework.minidao.annotation.ResultType;
import org.jeecgframework.minidao.annotation.Sql;
import org.jeecgframework.minidao.pojo.MiniDaoPage;
import org.springframework.stereotype.Repository;

@MiniDao
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/dao/OnlDragCompDao.class */
public interface OnlDragCompDao {
    @ResultType(OnlDragComp.class)
    MiniDaoPage<OnlDragComp> getPageList(@Param("onlDragComp") OnlDragComp onlDragComp, @Param("page") int i, @Param("rows") int i2);

    @Sql("SELECT * FROM onl_drag_comp WHERE ID = :id")
    OnlDragComp get(@Param("id") String str);

    int update(@Param("onlDragComp") OnlDragComp onlDragComp);

    void insert(@Param("onlDragComp") OnlDragComp onlDragComp);

    @ResultType(OnlDragComp.class)
    List<OnlDragComp> getAll(@Param("onlDragComp") OnlDragComp onlDragComp);

    @Sql("DELETE from onl_drag_comp WHERE ID = :id")
    int deleteById(@Param("id") String str);

    List<OnlDragComp> getTreeList(@Param("comp_type_list") String[] strArr, @Param("status") String str);

    @Sql("SELECT count(*) FROM onl_drag_comp WHERE parent_id = :id")
    int hasChild(@Param("id") String str);

    int count(@Param("onlDragComp") OnlDragComp onlDragComp, @Param("isUpdate") Boolean bool, @Param("checkName") Boolean bool2, @Param("checkType") Boolean bool3);

    @Sql("SELECT * FROM onl_drag_comp WHERE parent_id = :parentId ORDER BY order_num ASC")
    List<OnlDragComp> getChildList(@Param("parentId") String str);

    @Sql("SELECT * FROM onl_drag_comp WHERE id IN ( ${DaoFormat.getInStrs(ids)} )")
    List<OnlDragComp> getByIds(@Param("ids") String[] strArr);

    @Sql("SELECT * FROM onl_drag_comp WHERE comp_name LIKE :name")
    List<OnlDragComp> getByKeyWord(@Param("name") String str);
}
