package org.jeecg.modules.jmreport.config.firewall.service;

import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.util.ReflectHelper;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component("saasModeSecurityUtil")
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/config/firewall/service/SaasModeSecurityUtil.class */
public class SaasModeSecurityUtil<T> {
    private static final Logger log = LoggerFactory.getLogger(SaasModeSecurityUtil.class);

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private IJimuReportService jimuReportService;

    public void rejectAccessSaasData(HttpServletRequest request, String reportId) {
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            String username = this.jimuTokenClient.getUsername(request);
            JimuReport byId = this.jimuReportService.getById(reportId);
            if (OkConvertUtils.isEmpty(username) || !username.equals(byId.getCreateBy())) {
                throw new JimuReportException("开启了Saas模式：用户只能看自己的数据！");
            }
            return;
        }
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            String tenantId = this.jimuTokenClient.getTenantId();
            JimuReport byId2 = this.jimuReportService.getById(reportId);
            if (OkConvertUtils.isEmpty(tenantId) || !tenantId.equals(byId2.getTenantId())) {
                throw new JimuReportException("开启了Saas模式：用户只能看自己租户下的数据！");
            }
        }
    }

    public T initSaasParams(HttpServletRequest req, T searchObject) {
        ReflectHelper reflectHelper = new ReflectHelper(searchObject);
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            reflectHelper.setFieldValue(JmConst.CREATE_BY, OkConvertUtils.getString(this.jimuTokenClient.getUsername(req), JmConst.SAAS_NOT_GET_USERACCOUNT));
        }
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            reflectHelper.setFieldValue(JmConst.TENANT_ID, OkConvertUtils.getString(this.jimuTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT));
        }
        return searchObject;
    }

    public T initSaasParams(String username, String tenantId, T searchObject) {
        ReflectHelper reflectHelper = new ReflectHelper(searchObject);
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            reflectHelper.setFieldValue(JmConst.CREATE_BY, username);
        }
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            reflectHelper.setFieldValue(JmConst.TENANT_ID, tenantId);
        }
        return searchObject;
    }
}
