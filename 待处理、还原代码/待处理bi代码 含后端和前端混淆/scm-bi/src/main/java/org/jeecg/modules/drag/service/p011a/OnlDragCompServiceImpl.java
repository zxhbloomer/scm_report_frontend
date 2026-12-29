package org.jeecg.modules.drag.service.p011a;

import cn.hutool.core.lang.tree.Tree;
import cn.hutool.core.lang.tree.TreeNodeConfig;
import cn.hutool.core.lang.tree.TreeUtil;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import org.apache.commons.lang.StringUtils;
import org.apache.commons.lang3.ObjectUtils;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.dao.OnlDragCompDao;
import org.jeecg.modules.drag.entity.OnlDragComp;
import org.jeecg.modules.drag.p003a.SymbolConstant;
import org.jeecg.modules.drag.p014vo.OnlDragCompTreeVo;
import org.jeecg.modules.drag.service.IOnlDragCompService;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/* compiled from: OnlDragCompServiceImpl.java */
@Service("onlDragCompServiceImpl")
/* renamed from: org.jeecg.modules.drag.service.a.b */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/a/b.class */
public class OnlDragCompServiceImpl implements IOnlDragCompService {

    @Autowired
    private OnlDragCompDao onlDragCompDao;

    @Override // org.jeecg.modules.drag.service.IOnlDragCompService
    public DragPage<OnlDragComp> pageList(OnlDragComp onlDragComp, Integer pageNo, Integer pageSize) {
        return new DragPage<>(this.onlDragCompDao.getPageList(onlDragComp, pageNo.intValue(), pageSize.intValue()));
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragCompService
    public void addOnlComp(OnlDragComp onlDragComp) {
        this.onlDragCompDao.insert(onlDragComp);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragCompService
    public Result deleteOnlComp(String id) {
        if (m182a(id)) {
            return Result.error("删除失败,该分组包含子组件");
        }
        if (this.onlDragCompDao.deleteById(id) > 0) {
            return Result.m161OK("删除成功");
        }
        return Result.error("删除失败");
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragCompService
    public Result updateOnlComp(OnlDragComp onlDragComp) {
        if (m181b(onlDragComp, true)) {
            return Result.error("组件名称已存在");
        }
        if (this.onlDragCompDao.update(onlDragComp) > 0) {
            return Result.m161OK("修改成功");
        }
        return Result.error("更新失败");
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragCompService
    public List<Tree<String>> treeList(String excludeComp) {
        String[] strArr = new String[0];
        if (ObjectUtils.isNotEmpty(excludeComp)) {
            strArr = excludeComp.split(SymbolConstant.f192d);
        }
//        return TreeUtil.build(this.onlDragCompDao.getTreeList(strArr, "1"), "0", new TreeNodeConfig(), (onlDragComp, tree) -> {
//            tree.setId(onlDragComp.getId());
//            tree.setParentId(onlDragComp.getParentId());
//            tree.setName(onlDragComp.getCompName());
//            tree.put("compType", onlDragComp.getCompType());
//            tree.put("compConfig", onlDragComp.getCompConfig());
//            tree.put("icon", onlDragComp.getIcon());
//        });
        List<OnlDragComp> treeList = this.onlDragCompDao.getTreeList(strArr, "1");
        TreeNodeConfig treeNodeConfig = new TreeNodeConfig();
        List rtn = TreeUtil.build(treeList, "0", treeNodeConfig, (onlDragComp, tree) -> {
            tree.setId(onlDragComp.getId());
            tree.setParentId(onlDragComp.getParentId());
            tree.setName(onlDragComp.getCompName());
            tree.put("compType", onlDragComp.getCompType());
            tree.put("compConfig", onlDragComp.getCompConfig());
            tree.put("icon", onlDragComp.getIcon());
        });
        return rtn;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragCompService
    public List<OnlDragCompTreeVo> queryTreeListByPid(String parentId, String ids) {
        List<OnlDragComp> childList;
        if (OkConvertUtils.isNotEmptyObject((Object) ids)) {
            childList = this.onlDragCompDao.getByIds(ids.split(SymbolConstant.f192d));
        } else if (OkConvertUtils.isEmptyObject((Object) parentId)) {
            childList = this.onlDragCompDao.getChildList("0");
        } else {
            childList = this.onlDragCompDao.getChildList(parentId);
        }
        ArrayList arrayList = new ArrayList();
        for (int i = 0; i < childList.size(); i++) {
            OnlDragComp onlDragComp = childList.get(i);
            OnlDragCompTreeVo onlDragCompTreeVo = new OnlDragCompTreeVo(onlDragComp);
            onlDragCompTreeVo.setKey(onlDragCompTreeVo.getKey());
            if (Integer.valueOf(this.onlDragCompDao.hasChild(onlDragComp.getId())).intValue() > 0) {
                onlDragCompTreeVo.setLeaf(false);
            } else {
                onlDragCompTreeVo.setLeaf(true);
            }
            arrayList.add(onlDragCompTreeVo);
        }
        return arrayList;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragCompService
    public List<OnlDragCompTreeVo> searchByKeyWord(String keyWord) {
        ArrayList arrayList = new ArrayList();
        List<OnlDragComp> byKeyWord = this.onlDragCompDao.getByKeyWord(SymbolConstant.f202n + keyWord);
        if (byKeyWord.size() > 0) {
            Iterator<OnlDragComp> it = byKeyWord.iterator();
            while (it.hasNext()) {
                OnlDragCompTreeVo onlDragCompTreeVo = new OnlDragCompTreeVo(it.next());
                onlDragCompTreeVo.setChildren(null);
                arrayList.add(onlDragCompTreeVo);
            }
            return arrayList;
        }
        return null;
    }

    /* renamed from: a */
    private boolean m180a(OnlDragComp onlDragComp, Boolean bool) {
        return StringUtils.isNotEmpty(onlDragComp.getCompType()) && this.onlDragCompDao.count(onlDragComp, bool, false, true) > 0;
    }

    /* renamed from: b */
    private boolean m181b(OnlDragComp onlDragComp, Boolean bool) {
        return this.onlDragCompDao.count(onlDragComp, bool, true, false) > 0;
    }

    /* renamed from: a */
    private boolean m182a(String str) {
        return this.onlDragCompDao.hasChild(str) > 0;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragCompService
    public List<OnlDragComp> getAll(OnlDragComp onlDragComp) {
        return this.onlDragCompDao.getAll(onlDragComp);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragCompService
    public void deleteBatch(List<String> ids) {
        for (int i = 0; i < ids.size(); i++) {
            this.onlDragCompDao.deleteById(ids.get(i));
        }
    }
}
