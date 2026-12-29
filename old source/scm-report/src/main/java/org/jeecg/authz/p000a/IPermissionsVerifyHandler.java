package org.jeecg.authz.p000a;

import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.authz.annotation.RequiresPermissions;
import org.jeecg.authz.annotation.RequiresRoles;
import org.jeecg.modules.jmreport.common.p009vo.Result;

/* compiled from: IPermissionsVerifyHandler.java */
/* renamed from: org.jeecg.authz.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/authz/a/a.class */
public interface IPermissionsVerifyHandler {
    default Result<?> verifyPermissions(HttpServletRequest request, RequiresPermissions requiresPermissions) {
        return Result.OK();
    }

    default Result<?> verifyRoles(HttpServletRequest request, RequiresRoles requiresPermissions, String requestPath) {
        return Result.OK();
    }
}
