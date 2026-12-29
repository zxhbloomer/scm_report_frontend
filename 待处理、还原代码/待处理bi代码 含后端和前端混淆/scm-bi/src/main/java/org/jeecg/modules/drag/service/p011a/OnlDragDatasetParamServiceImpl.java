package org.jeecg.modules.drag.service.p011a;

import java.util.List;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.dao.OnlDragDatasetParamDao;
import org.jeecg.modules.drag.entity.OnlDragDatasetParam;
import org.jeecg.modules.drag.service.IOnlDragDatasetParamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/* compiled from: OnlDragDatasetParamServiceImpl.java */
@Service("onlDragDatasetParamServiceImpl")
/* renamed from: org.jeecg.modules.drag.service.a.f */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/a/f.class */
public class OnlDragDatasetParamServiceImpl implements IOnlDragDatasetParamService {

    @Autowired
    private OnlDragDatasetParamDao onlDragDatasetParamDao;

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetParamService
    public void save(OnlDragDatasetParam onlDragDatasetParam) {
        this.onlDragDatasetParamDao.insert(onlDragDatasetParam);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetParamService
    public void updateById(OnlDragDatasetParam onlDragDatasetParam) {
        this.onlDragDatasetParamDao.update(onlDragDatasetParam);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetParamService
    public void removeById(String id) {
        this.onlDragDatasetParamDao.deleteById(id);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetParamService
    public void removeByIds(List<String> ids) {
        for (int i = 0; i < ids.size(); i++) {
            this.onlDragDatasetParamDao.deleteById(ids.get(i));
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetParamService
    public OnlDragDatasetParam getById(String id) {
        return this.onlDragDatasetParamDao.get(id);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDatasetParamService
    public DragPage<OnlDragDatasetParam> pageList(OnlDragDatasetParam onlDragDatasetParam, Integer pageNo, Integer pageSize) {
        return new DragPage<>(this.onlDragDatasetParamDao.getAll(onlDragDatasetParam, pageNo.intValue(), pageSize.intValue()));
    }
}
