package org.jeecg.modules.drag.util;

import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: TokenUtils.java */
/* renamed from: org.jeecg.modules.drag.util.l */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/l.class */
public class TokenUtils {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(TokenUtils.class);

    /**
     * 从请求中获取令牌
     * @param httpServletRequest
     * @return
     */
    /* renamed from: a */
    public static String getTokenFromRequest(HttpServletRequest httpServletRequest) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("MzNmN2UyZDA3ODMzODA3MWU0NzkyNmQzZDA3MmU3MzQ=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmxKY2w=", "a", String.class, null, httpServletRequest);
        return lJcl.getToken(httpServletRequest);
    }

    public static String getTokenByRequest() {
//        return (String) JeecgPackLoaderUtils.invokeMethod("MzNmN2UyZDA3ODMzODA3MWU0NzkyNmQzZDA3MmU3MzQ=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmxKY2w=", "getTokenByRequest", String.class, null, null);
        return lJcl.getTokenByRequest();
    }

    /**
     * 从请求中获取用户ID
     * @param httpServletRequest
     * @return
     */
    /* renamed from: b */
    public static String getUserIdFromRequest(HttpServletRequest httpServletRequest) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("MzNmN2UyZDA3ODMzODA3MWU0NzkyNmQzZDA3MmU3MzQ=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmxKY2w=", "b", String.class, null, httpServletRequest);
        return lJcl.getTenant(httpServletRequest);
    }

    /**
     * 从请求中获取用户角色
     * @param httpServletRequest
     * @return
     */
    /* renamed from: c */
    public static String getUserRoleFromRequest(HttpServletRequest httpServletRequest) {
        /**
         * MzNmN2UyZDA3ODMzODA3MWU0NzkyNmQzZDA3MmU3MzQ=:33f7e2d078338071e47926d3d072e734
         * b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmxKY2w=:org.jeecg.modules.drag.util.Jcl
         */
//        return (String) JeecgPackLoaderUtils.invokeMethod("MzNmN2UyZDA3ODMzODA3MWU0NzkyNmQzZDA3MmU3MzQ=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmxKY2w=", "c", String.class, null, httpServletRequest);
        return lJcl.getLowAppId(httpServletRequest);

    }

    /* renamed from: a */
    public static boolean validateToken(HttpServletRequest httpServletRequest, Object obj, DragRedisUtil dragRedisUtil) {
        /**
         * MzNmN2UyZDA3ODMzODA3MWU0NzkyNmQzZDA3MmU3MzQ=:33f7e2d078338071e47926d3d072e734
         * b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmxKY2w=:org.jeecg.modules.drag.util.Jcl
         */

//        Object object = JeecgPackLoaderUtils.invokeMethod("MzNmN2UyZDA3ODMzODA3MWU0NzkyNmQzZDA3MmU3MzQ=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmxKY2w=", "a", Boolean.TYPE, null, httpServletRequest, obj, dragRedisUtil);
        Object object = lJcl.getToken(httpServletRequest, obj, dragRedisUtil);
        return null == object ? false : ((Boolean) object).booleanValue();
    }
}
