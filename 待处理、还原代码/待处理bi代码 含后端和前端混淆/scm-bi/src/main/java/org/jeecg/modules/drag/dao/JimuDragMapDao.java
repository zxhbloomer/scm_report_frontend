package org.jeecg.modules.drag.dao;

import org.jeecg.modules.drag.entity.JimuDragMap;
import org.jeecgframework.minidao.annotation.MiniDao;
import org.jeecgframework.minidao.annotation.Param;
import org.springframework.stereotype.Repository;

@MiniDao
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/dao/JimuDragMapDao.class */
public interface JimuDragMapDao {
    void insert(@Param("jimuDragMap") JimuDragMap jimuDragMap);
}
