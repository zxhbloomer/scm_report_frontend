package org.jeecg.modules.drag.service.p011a;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.dao.JimuDragCategoryDao;
import org.jeecg.modules.drag.dao.OnlDragPageCompDao;
import org.jeecg.modules.drag.dao.OnlDragPageDao;
import org.jeecg.modules.drag.entity.JimuDragCategory;
import org.jeecg.modules.drag.entity.OnlDragPage;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.p014vo.OnlDragRecycleVo;
import org.jeecg.modules.drag.p014vo.TreeModel;
import org.jeecg.modules.drag.service.IJimuDragCategoryService;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.CollectionUtils;

/* compiled from: JimuDragCategoryServiceImpl.java */
@Service("jimuDragCategoryServiceImpl")
/* renamed from: org.jeecg.modules.drag.service.a.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/a/a.class */
public class JimuDragCategoryServiceImpl implements IJimuDragCategoryService {

    @Autowired
    private JimuDragCategoryDao jimuDragCategoryDao;

    @Autowired
    private OnlDragPageDao onlDragPageDao;

    @Autowired
    private OnlDragPageCompDao onlDragPageCompDao;

    @Override // org.jeecg.modules.drag.service.IJimuDragCategoryService
    public JimuDragCategory getById(String id) {
        return this.jimuDragCategoryDao.get(id);
    }

    @Override // org.jeecg.modules.drag.service.IJimuDragCategoryService
    public List<TreeModel> queryList(JimuDragCategory category) {
        List<JimuDragCategory> queryList = this.jimuDragCategoryDao.queryList(category);
        ArrayList arrayList = new ArrayList();
        queryList.forEach(jimuDragCategory -> {
            arrayList.add(new TreeModel(jimuDragCategory.getId(), jimuDragCategory.getParentId(), jimuDragCategory.getId(), jimuDragCategory.getName(), jimuDragCategory.getIzLeaf()));
        });
        return arrayList;
    }

    @Override // org.jeecg.modules.drag.service.IJimuDragCategoryService
    @Transactional(rollbackFor = {Exception.class})
    public void save(JimuDragCategory category) {
        String parentId = category.getParentId();
        category.setIzLeaf(1);
        if (OkConvertUtils.isEmptyObject((Object) category.getSourceType())) {
            category.setSourceType(OnlDragConstant.DRAG);
        }
        category.setDelFlag(CommonConstant.f13h);
        category.setUpdateTime(new Date());
        this.jimuDragCategoryDao.insert(category);
        if (StringUtils.isNotBlank(parentId) && !parentId.equals("0")) {
            JimuDragCategory jimuDragCategory = this.jimuDragCategoryDao.get(parentId);
            jimuDragCategory.setIzLeaf(0);
            this.jimuDragCategoryDao.update(jimuDragCategory);
        }
    }

    @Override // org.jeecg.modules.drag.service.IJimuDragCategoryService
    public void updateById(JimuDragCategory category) {
        this.jimuDragCategoryDao.update(category);
    }

    @Override // org.jeecg.modules.drag.service.IJimuDragCategoryService
    @Transactional(rollbackFor = {Exception.class})
    public JimuDragCategory updateDelFlag(Integer delFlag, String id) {
        JimuDragCategory jimuDragCategory = this.jimuDragCategoryDao.get(id);
        jimuDragCategory.setDelFlag(delFlag);
        this.jimuDragCategoryDao.update(jimuDragCategory);
        String parentId = jimuDragCategory.getParentId();
        if (StringUtils.isNotBlank(parentId) && !parentId.equals("0")) {
            int countByParentId = this.jimuDragCategoryDao.countByParentId(parentId);
            JimuDragCategory jimuDragCategory2 = this.jimuDragCategoryDao.get(parentId);
            jimuDragCategory2.setIzLeaf(Integer.valueOf(countByParentId == 0 ? 1 : 0));
            this.jimuDragCategoryDao.update(jimuDragCategory2);
        }
        m176a(id, delFlag == CommonConstant.f12g ? CommonConstant.f14i : delFlag);
        return jimuDragCategory;
    }

    @Override // org.jeecg.modules.drag.service.IJimuDragCategoryService
    public DragPage<OnlDragRecycleVo> queryRecycleList(OnlDragRecycleVo recycleVo, Integer pageNo, Integer pageSize) {
        return new DragPage<>(this.jimuDragCategoryDao.queryRecycleBin(recycleVo, pageNo.intValue(), pageSize.intValue()));
    }

    @Override // org.jeecg.modules.drag.service.IJimuDragCategoryService
    @Transactional(rollbackFor = {Exception.class})
    public void physicalDelete(String id) {
        this.jimuDragCategoryDao.delete(id);
        List<String> queryIdByType = this.onlDragPageDao.queryIdByType(id);
        if (!CollectionUtils.isEmpty(queryIdByType)) {
            this.onlDragPageCompDao.deleteByPageIds(queryIdByType);
            this.onlDragPageDao.deleteByIds(queryIdByType);
        }
        m177a(id);
    }

    @Override // org.jeecg.modules.drag.service.IJimuDragCategoryService
    @Transactional(rollbackFor = {Exception.class})
    public void clearRecovery(JimuDragCategory jimuDragCategory) {
        List<String> queryIdList = this.jimuDragCategoryDao.queryIdList(jimuDragCategory.getDelFlag(), jimuDragCategory.getSourceType());
        if (!CollectionUtils.isEmpty(queryIdList)) {
            for (String str : queryIdList) {
                this.jimuDragCategoryDao.delete(str);
                List<String> queryIdByType = this.onlDragPageDao.queryIdByType(str);
                if (!CollectionUtils.isEmpty(queryIdByType)) {
                    this.onlDragPageCompDao.deleteByPageIds(queryIdByType);
                    this.onlDragPageDao.deleteByIds(queryIdByType);
                }
                m177a(str);
            }
        }
        if (OkConvertUtils.isNotEmptyObject((Object) jimuDragCategory.getDragType())) {
            OnlDragPage onlDragPage = new OnlDragPage();
            onlDragPage.setDelFlag(CommonConstant.f12g);
            onlDragPage.setStyle(jimuDragCategory.getDragType());
            List<String> queryIdList2 = this.onlDragPageDao.queryIdList(onlDragPage);
            if (!CollectionUtils.isEmpty(queryIdList2)) {
                this.onlDragPageCompDao.deleteByPageIds(queryIdList2);
                this.onlDragPageDao.deleteByIds(queryIdList2);
            }
        }
    }

    @Override // org.jeecg.modules.drag.service.IJimuDragCategoryService
    public Map<String, Integer> queryRecycleCount(OnlDragRecycleVo recycleVo) {
        List<Map<String, Integer>> queryRecycleCount = this.jimuDragCategoryDao.queryRecycleCount(recycleVo);
        HashMap hashMap = new HashMap();
        if (!CollectionUtils.isEmpty(queryRecycleCount)) {
            hashMap.put("categoryTotal", Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(queryRecycleCount.get(0).get("total"), 0)));
            hashMap.put("dragTotal", Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(queryRecycleCount.get(1).get("total"), 0)));
        }
        return hashMap;
    }

    @Override // org.jeecg.modules.drag.service.IJimuDragCategoryService
    public Map<String, Integer> queryCountById(String id) {
        HashMap hashMap = new HashMap();
        List<String> childIds = this.jimuDragCategoryDao.getChildIds(id);
        List<String> queryIdByType = this.onlDragPageDao.queryIdByType(id);
        Integer valueOf = Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(Integer.valueOf(childIds.size()), 0));
        Integer valueOf2 = Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(Integer.valueOf(queryIdByType.size()), 0));
        Integer[] m175a = m175a(childIds);
        Integer valueOf3 = Integer.valueOf(valueOf.intValue() + m175a[0].intValue());
        Integer valueOf4 = Integer.valueOf(valueOf2.intValue() + m175a[1].intValue());
        hashMap.put("categoryNum", valueOf3);
        hashMap.put("dragNum", valueOf4);
        return hashMap;
    }

    /* renamed from: a */
    private Integer[] m175a(List<String> list) {
        Integer num = 0;
        Integer num2 = 0;
        if (OkConvertUtils.isNotEmptyObject(list)) {
            for (String str : list) {
                List<String> childIds = this.jimuDragCategoryDao.getChildIds(str);
                List<String> queryIdByType = this.onlDragPageDao.queryIdByType(str);
                num = Integer.valueOf(num.intValue() + OkConvertUtils.parseObjectToIntOrDefault(Integer.valueOf(childIds.size()), 0));
                num2 = Integer.valueOf(num2.intValue() + OkConvertUtils.parseObjectToIntOrDefault(Integer.valueOf(queryIdByType.size()), 0));
                if (OkConvertUtils.isNotEmptyObject(childIds)) {
                    Integer[] m175a = m175a(childIds);
                    num = Integer.valueOf(num.intValue() + m175a[0].intValue());
                    num2 = Integer.valueOf(num2.intValue() + m175a[1].intValue());
                }
            }
        }
        return new Integer[]{num, num2};
    }

    /* renamed from: a */
    private void m176a(String str, Integer num) {
        for (String str2 : this.jimuDragCategoryDao.getChildIds(str)) {
            this.jimuDragCategoryDao.updateDelFlagById(str2, num);
            m176a(str2, num);
        }
    }

    /* renamed from: a */
    private void m177a(String str) {
        Iterator<String> it = this.jimuDragCategoryDao.getChildIds(str).iterator();
        while (it.hasNext()) {
            m178b(it.next());
        }
    }

    /* renamed from: b */
    private void m178b(String str) {
        if (OkConvertUtils.isNotEmptyObject((Object) str)) {
            this.jimuDragCategoryDao.delete(str);
            List<String> queryIdByType = this.onlDragPageDao.queryIdByType(str);
            if (!CollectionUtils.isEmpty(queryIdByType)) {
                this.onlDragPageCompDao.deleteByPageIds(queryIdByType);
                this.onlDragPageDao.deleteByIds(queryIdByType);
            }
            m177a(str);
        }
    }
}
