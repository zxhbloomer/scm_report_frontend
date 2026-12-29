package org.jeecg.modules.drag.service;

import java.util.List;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.entity.OnlDragDataSource;
import org.jeecg.modules.drag.p014vo.DynamicDataSourceVo;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/IOnlDragDataSourceService.class */
public interface IOnlDragDataSourceService {
    DragPage<OnlDragDataSource> pageList(OnlDragDataSource onlDragDataSource, Integer num, Integer num2);

    void save(OnlDragDataSource onlDragDataSource);

    void updateById(OnlDragDataSource onlDragDataSource);

    void removeById(String str);

    void removeByIds(List<String> list);

    OnlDragDataSource getById(String str);

    List<OnlDragDataSource> getAll(OnlDragDataSource onlDragDataSource);

    DynamicDataSourceVo getDynamicDbSourceById(String str);

    Integer count(OnlDragDataSource onlDragDataSource);

    int getTableNum();

    OnlDragDataSource getByReportId(String str);
}
