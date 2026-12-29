package org.jeecg.modules.drag.dao;

import java.util.List;
import org.jeecg.modules.drag.entity.OnlDragPage;
import org.jeecgframework.minidao.annotation.MiniDao;
import org.jeecgframework.minidao.annotation.Param;
import org.jeecgframework.minidao.annotation.ResultType;
import org.jeecgframework.minidao.annotation.Sql;
import org.jeecgframework.minidao.pojo.MiniDaoPage;
import org.springframework.stereotype.Repository;

@MiniDao
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/dao/OnlDragPageDao.class */
public interface OnlDragPageDao {
    @Sql("SELECT * FROM onl_drag_page WHERE ID = :id")
    OnlDragPage get(@Param("id") String str);

    @Sql("SELECT id,name,visits_num FROM onl_drag_page WHERE ID = :id")
    OnlDragPage getByIdForVisitsNum(@Param("id") String str);

    int update(@Param("onlDragPage") OnlDragPage onlDragPage);

    void insert(@Param("onlDragPage") OnlDragPage onlDragPage);

    @ResultType(OnlDragPage.class)
    MiniDaoPage<OnlDragPage> getAll(@Param("onlDragPage") OnlDragPage onlDragPage, @Param("page") int i, @Param("rows") int i2);

    @Sql("DELETE from onl_drag_page WHERE ID = :id")
    void deleteById(@Param("id") String str);

    @Sql("SELECT * FROM onl_drag_page WHERE ID = :id")
    OnlDragPage getById(@Param("id") String str);

    Integer count();

    @Sql("UPDATE onl_drag_page SET VISITS_NUM = :onlDragPage.visitsNum WHERE ID = :onlDragPage.id")
    void updateVisitsNum(@Param("onlDragPage") OnlDragPage onlDragPage);

    List<String> queryIdList(@Param("onlDragPage") OnlDragPage onlDragPage);

    @Sql("DELETE FROM onl_drag_page WHERE id IN ( ${DaoFormat.getInStrs(ids)} )")
    void deleteByIds(@Param("ids") List<String> list);

    @Sql("SELECT count(id) FROM onl_drag_page WHERE style = :style")
    Integer countByStyle(@Param("style") String str);

    @Sql("SELECT id FROM onl_drag_page WHERE type = :type")
    List<String> queryIdByType(@Param("type") String str);

    @ResultType(OnlDragPage.class)
    MiniDaoPage<OnlDragPage> pageList(@Param("onlDragPage") OnlDragPage onlDragPage, @Param("page") int i, @Param("rows") int i2);

    @Sql("UPDATE onl_drag_page SET del_flag = :delFlag WHERE type = :type ")
    void updateDelFlagByType(@Param("type") String str, @Param("delFlag") Integer num);
}
