package org.jeecg.modules.drag.service;

import java.util.List;
import org.jeecg.modules.drag.entity.OnlDragDatasetItem;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/IOnlDragDatasetItemService.class */
public interface IOnlDragDatasetItemService {
    List<OnlDragDatasetItem> selectByMainId(String str);
}
