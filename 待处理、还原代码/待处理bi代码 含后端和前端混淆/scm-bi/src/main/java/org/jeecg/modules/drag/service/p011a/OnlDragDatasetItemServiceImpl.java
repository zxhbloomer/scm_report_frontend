package org.jeecg.modules.drag.service.p011a;

import java.util.List;
import org.jeecg.modules.drag.dao.OnlDragDatasetItemDao;
import org.jeecg.modules.drag.entity.OnlDragDatasetItem;
import org.jeecg.modules.drag.service.IOnlDragDatasetItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/* compiled from: OnlDragDatasetItemServiceImpl.java */
@Service("onlDragDatasetItemServiceImpl")
/* renamed from: org.jeecg.modules.drag.service.a.e */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/a/e.class */
public class OnlDragDatasetItemServiceImpl implements IOnlDragDatasetItemService {

    @Autowired
    private OnlDragDatasetItemDao onlDragDatasetItemDao;

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetItemService
    public List<OnlDragDatasetItem> selectByMainId(String mainId) {
        return this.onlDragDatasetItemDao.selectByMainId(mainId);
    }
}
