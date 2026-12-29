package org.jeecg.modules.jmreport.desreport.service.p023a;

import com.alibaba.fastjson2.JSONArray;
import java.util.Arrays;
import java.util.List;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbFieldDao;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbField;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbFieldService;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/* compiled from: JmReportDbFieldServiceImpl.java */
@Service("jmReportDbFieldServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.i */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/i.class */
public class JmReportDbFieldServiceImpl implements IJmReportDbFieldService {

    @Autowired
    private JimuReportDbFieldDao dbFieldDao;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbFieldService
    public List<JmReportDbField> getByDbId(String id) {
        return this.dbFieldDao.listByDbId(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbFieldService
    public void deleteFieldByIds(JSONArray deleteIds) {
        if (deleteIds == null || deleteIds.size() == 0) {
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < deleteIds.size(); i++) {
            sb.append(deleteIds.getString(i)).append(JmConst.COMMA);
        }
        String sb2 = sb.toString();
        if (!JmConst.STRING_EMPTY.equals(sb2)) {
            sb2 = sb2.substring(0, sb2.lastIndexOf(JmConst.COMMA));
        }
        this.dbFieldDao.deleteBatchIds(Arrays.asList(sb2.split(JmConst.COMMA)));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbFieldService
    public void saveOrUpdateBatch(List<JmReportDbField> fieldList) {
        for (JmReportDbField jmReportDbField : fieldList) {
            if (OkConvertUtils.isNotEmpty(jmReportDbField.getId())) {
                if (null != this.dbFieldDao.get(jmReportDbField.getId())) {
                    this.dbFieldDao.update(jmReportDbField);
                } else {
                    this.dbFieldDao.insert(jmReportDbField);
                }
            } else {
                jmReportDbField.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                this.dbFieldDao.insert(jmReportDbField);
            }
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbFieldService
    public void deleteByReportId(String reportId) {
        this.dbFieldDao.deleteByReportId(reportId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbFieldService
    public List<JmReportDbField> queryFieldsByDbcode(String reportId, String dbCode) {
        return this.dbFieldDao.queryFieldsByDbcode(reportId, dbCode);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbFieldService
    public void deleteByIds(String ids) {
        this.dbFieldDao.deleteBatchIds(Arrays.asList(ids.split(JmConst.COMMA)));
    }
}
