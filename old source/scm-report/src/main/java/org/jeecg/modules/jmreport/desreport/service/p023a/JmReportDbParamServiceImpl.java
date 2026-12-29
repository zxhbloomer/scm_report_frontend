package org.jeecg.modules.jmreport.desreport.service.p023a;

import com.alibaba.fastjson2.JSONArray;
import java.util.ArrayList;
import java.util.List;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbParamDao;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDb;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbParam;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbParamService;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/* compiled from: JmReportDbParamServiceImpl.java */
@Service("jmReportDbParamServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.j */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/j.class */
public class JmReportDbParamServiceImpl implements IJmReportDbParamService {

    @Autowired
    private JimuReportDbDao reportDbDao;

    @Autowired
    private JimuReportDbParamDao reportDbParamDao;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbParamService
    public void deleteParamByIds(JSONArray deleteIds) {
        if (deleteIds == null || deleteIds.size() == 0) {
            return;
        }
        ArrayList arrayList = new ArrayList();
        for (int i = 0; i < deleteIds.size(); i++) {
            arrayList.add(deleteIds.getString(i));
        }
        this.reportDbParamDao.deleteBatchIds(arrayList);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbParamService
    @Transactional(rollbackFor = {Exception.class})
    public void deleteParamByIdsAndUpdateDbSql(JSONArray ids, String dbId, String dbDynSql) {
        deleteParamByIds(ids);
        JmReportDb jmReportDb = new JmReportDb();
        jmReportDb.setId(dbId);
        jmReportDb.setDbDynSql(dbDynSql);
        this.reportDbDao.update(jmReportDb);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbParamService
    public void deleteByReportId(String reportId) {
        this.reportDbParamDao.deleteByReportId(reportId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbParamService
    public void saveOrUpdateBatch(List<JmReportDbParam> paramList) {
        for (JmReportDbParam jmReportDbParam : paramList) {
            if (OkConvertUtils.isNotEmpty(jmReportDbParam.getId())) {
                if (null != this.reportDbParamDao.get(jmReportDbParam.getId())) {
                    this.reportDbParamDao.update(jmReportDbParam);
                } else {
                    this.reportDbParamDao.insert(jmReportDbParam);
                }
            } else {
                jmReportDbParam.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                this.reportDbParamDao.insert(jmReportDbParam);
            }
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbParamService
    public List<JmReportDbParam> list(String jimuReportHeadId) {
        return this.reportDbParamDao.list(jimuReportHeadId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbParamService
    public List<JmReportDbParam> queryParamByDbcode(String reportId, String dbCode) {
        return this.reportDbParamDao.queryParamByDbcode(reportId, dbCode);
    }
}
