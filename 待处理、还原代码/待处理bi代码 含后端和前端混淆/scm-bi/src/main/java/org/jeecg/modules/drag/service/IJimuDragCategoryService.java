package org.jeecg.modules.drag.service;

import java.util.List;
import java.util.Map;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.entity.JimuDragCategory;
import org.jeecg.modules.drag.p014vo.OnlDragRecycleVo;
import org.jeecg.modules.drag.p014vo.TreeModel;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/IJimuDragCategoryService.class */
public interface IJimuDragCategoryService {
    JimuDragCategory getById(String str);

    List<TreeModel> queryList(JimuDragCategory jimuDragCategory);

    void save(JimuDragCategory jimuDragCategory);

    void updateById(JimuDragCategory jimuDragCategory);

    JimuDragCategory updateDelFlag(Integer num, String str);

    DragPage<OnlDragRecycleVo> queryRecycleList(OnlDragRecycleVo onlDragRecycleVo, Integer num, Integer num2);

    void physicalDelete(String str);

    void clearRecovery(JimuDragCategory jimuDragCategory);

    Map<String, Integer> queryRecycleCount(OnlDragRecycleVo onlDragRecycleVo);

    Map<String, Integer> queryCountById(String str);
}
