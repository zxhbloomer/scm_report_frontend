package org.jeecg.modules.drag.util;

import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

public class lJcl {
    private static final Logger log = LoggerFactory.getLogger(lJcl.class);

    public lJcl() {
    }

    public static String getToken(HttpServletRequest var0) {
        String var1 = var0.getParameter("token");
        if (var1 == null) {
            var1 = var0.getHeader("X-Access-Token");
        }

        return var1;
    }

    public static String getTokenByRequest() {
        String var0 = null;

        try {
//            HttpServletRequest var1 = i.getHttpServletRequest();
            var0 = getToken(((ServletRequestAttributes) RequestContextHolder.currentRequestAttributes()).getRequest());
        } catch (Exception var2) {
        }

        return var0;
    }

    public static String getTenant(HttpServletRequest var0) {
        String var1 = var0.getParameter("tenantId");
        if (var1 == null) {
//            var1 = h.c(var0.getHeader("X-Tenant-Id"));
            var1 = OkConvertUtils.trimOrDefault(var0.getHeader("X-Tenant-Id"));
        }

        return var1;
    }

    public static String getLowAppId(HttpServletRequest var0) {
        String var1 = var0.getParameter("lowAppId");
        if (var1 == null) {
//            var1 = h.c(var0.getHeader("X-Low-App-ID"));
            var1 = OkConvertUtils.trimOrDefault(var0.getHeader("X-Low-App-ID"));
        }

        return var1;
    }

    public static boolean getToken(HttpServletRequest var0, Object var1, DragRedisUtil var2) {
        log.debug(" -- url --" + var0.getRequestURL());
        String var3 = getToken(var0);
        return false;
    }
}
