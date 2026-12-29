package org.jeecg.modules.jmreport.desreport.service.p023a;

import java.util.List;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDictItemDao;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportDictItem;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportDictItemService;
import org.jeecg.modules.jmreport.desreport.util.JmPageUtil;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/* compiled from: JimuReportDictItemServiceImpl.java */
@Service("jimuDictItemServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/c.class */
public class JimuReportDictItemServiceImpl implements IJimuReportDictItemService {

    @Autowired
    private JimuReportDictItemDao jimuReportDictItemDao;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictItemService
    public List<JimuReportDictItem> selectItemsByMainId(String mainId) {
        return this.jimuReportDictItemDao.selectItemsByMainId(mainId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictItemService
    public JmPage<JimuReportDictItem> queryPageList(JimuReportDictItem dictItem, Integer pageNo, Integer pageSize) {
//        return C0120g.m1144a(this.jimuReportDictItemDao.getAll(dictItem, pageNo.intValue(), pageSize.intValue()));
        return (JmPage<JimuReportDictItem>) JmPageUtil.convertToJmPage(this.jimuReportDictItemDao.getAll(dictItem, pageNo.intValue(), pageSize.intValue()));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictItemService
    public void save(JimuReportDictItem dictItem) {
        dictItem.setId(String.valueOf(SnowflakeIdWorker.generateId()));
        this.jimuReportDictItemDao.insert(dictItem);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictItemService
    public JimuReportDictItem getById(String id) {
        return this.jimuReportDictItemDao.get(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictItemService
    public int updateById(JimuReportDictItem dictItem) {
        return this.jimuReportDictItemDao.update(dictItem);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictItemService
    public void removeByIds(List<String> asList) {
        this.jimuReportDictItemDao.removeByIds(asList);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictItemService
    public Integer removeById(String id) {
        return this.jimuReportDictItemDao.delete(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictItemService
    public int count(JimuReportDictItem dictItem) {
        return this.jimuReportDictItemDao.count(dictItem);
    }
}
