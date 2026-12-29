package org.jeecg.modules.jmreport.desreport.service.p023a;

import java.util.Arrays;
import java.util.List;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportLinkDao;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportLink;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportLinkService;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/* compiled from: JimuReportLinkServiceImpl.java */
@Service("jimuReportLinkServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.e */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/e.class */
public class JimuReportLinkServiceImpl implements IJimuReportLinkService {

    @Autowired
    private JimuReportLinkDao linkDao;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportLinkService
    public String saveAndEdit(JimuReportLink jimuReportLink) {
        if (OkConvertUtils.isEmpty(jimuReportLink.getId())) {
            jimuReportLink.setId(String.valueOf(SnowflakeIdWorker.generateId()));
            this.linkDao.insert(jimuReportLink);
            return jimuReportLink.getId();
        }
        this.linkDao.update(jimuReportLink);
        return jimuReportLink.getId();
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportLinkService
    public List<JimuReportLink> queryByIds(String ids) {
        return this.linkDao.queryByIds(Arrays.asList(ids.split(JmConst.COMMA)));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportLinkService
    public void removeById(String id) {
        this.linkDao.deleteById(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportLinkService
    public List<JimuReportLink> getLinkData(String linkType, String reportId) {
        return this.linkDao.getLinkData(linkType, reportId);
    }
}
