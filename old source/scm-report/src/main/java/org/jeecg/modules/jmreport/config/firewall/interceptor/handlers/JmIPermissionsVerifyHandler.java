package org.jeecg.modules.jmreport.config.firewall.interceptor.handlers;

import java.util.Arrays;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.authz.annotation.RequiresPermissions;
import org.jeecg.authz.annotation.RequiresRoles;
import org.jeecg.authz.p000a.IPermissionsVerifyHandler;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/config/firewall/interceptor/handlers/JmIPermissionsVerifyHandler.class */
public class JmIPermissionsVerifyHandler implements IPermissionsVerifyHandler {

    @Autowired
    private JmReportTokenClient jimuTokenClient;
    private static final Logger log = LoggerFactory.getLogger(JmIPermissionsVerifyHandler.class);
    private static final Integer GEN_TEST_DATA_CODE = 402;

    @Override // org.jeecg.authz.p000a.InterfaceC0000a
    public Result<?> verifyPermissions(HttpServletRequest request, RequiresPermissions requiresPermissions) {
        if (requiresPermissions == null) {
            return Result.OK();
        }
        String[] value = requiresPermissions.value();
        String[] permissions = this.jimuTokenClient.getPermissions(request);
        boolean z = false;
        if (OkConvertUtils.isNotEmpty(permissions) && OkConvertUtils.isNotEmpty(value)) {
            final String[]  valueFinal = value;
            z = Arrays.stream(permissions).anyMatch(code -> {
                return OkConvertUtils.isIn(code, valueFinal);
            });
        }
        if (!z) {
            if (OkConvertUtils.isEmpty(value)) {
                value = new String[0];
            }
            log.error("Subject does not have permission {}", Arrays.toString(value));
        }
        return z ? Result.OK() : Result.error("没有权限，请联系管理员分配权限！");
    }

    @Override // org.jeecg.authz.p000a.InterfaceC0000a
    public Result<?> verifyRoles(HttpServletRequest request, RequiresRoles requiresRoles, String requestPath) {
        if (requiresRoles == null) {
            return Result.OK();
        }
        String[] value = requiresRoles.value();
        String[] roles = this.jimuTokenClient.getRoles(request);
        Integer num = 500;
        if (OkConvertUtils.isEmpty(roles)) {
            log.error("此接口需要角色权限，请联系管理员！请求无权限(" + request.getMethod() + ")：" + requestPath);
            if ("/jmreport/loadTableData".equals(requestPath)) {
                num = GEN_TEST_DATA_CODE;
            }
            return Result.error(num.intValue(), "没有权限，请联系管理员分配角色！");
        }
        if (!Arrays.stream(roles).anyMatch(code -> {
            return OkConvertUtils.isIn(code, value);
        })) {
            log.error("此接口需要角色权限，请联系管理员！请求无权限(" + request.getMethod() + ")：" + requestPath);
            if ("/jmreport/loadTableData".equals(requestPath)) {
                num = GEN_TEST_DATA_CODE;
            }
            return Result.error(num.intValue(), "没有权限，请联系管理员分配角色！");
        }
        return Result.OK();
    }
}
