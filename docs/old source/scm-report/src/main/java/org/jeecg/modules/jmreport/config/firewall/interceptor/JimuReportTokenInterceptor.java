package org.jeecg.modules.jmreport.config.firewall.interceptor;

import com.alibaba.fastjson2.JSON;
import java.io.IOException;
import java.io.PrintWriter;
import java.lang.reflect.Method;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.authz.annotation.RequiresPermissions;
import org.jeecg.authz.annotation.RequiresRoles;
import org.jeecg.authz.p000a.IPermissionsVerifyHandler;
import org.jeecg.modules.jmreport.common.annotation.JimuNoLoginRequired;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.XssCheckUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.method.HandlerMethod;
import org.springframework.web.servlet.HandlerInterceptor;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/config/firewall/interceptor/JimuReportTokenInterceptor.class */
public class JimuReportTokenInterceptor implements HandlerInterceptor {

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired
    private IJimuReportShareService jimuReportShareService;

    @Autowired
    private IPermissionsVerifyHandler permissionsVerifyHandler;
    private static final Logger log = LoggerFactory.getLogger(JimuReportTokenInterceptor.class);
    private static String NO_PERMISSION_PROMPT_MSG = "权限不足，此功能需要分配角色！";
    private static final Integer GEN_TEST_DATA_CODE = 402;

    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        if (!(handler instanceof HandlerMethod)) {
            return true;
        }
        String m252j = CommonUtils.normalizePath(request.getRequestURI().substring(request.getContextPath().length()));
        if (XssCheckUtils.containsXss(m252j)) {
            log.error("请注意，请求地址有xss攻击风险！" + m252j);
            backError(response, "请求地址有xss攻击风险!", 500);
            return false;
        }
        String customPrePath = this.jmBaseConfig.getCustomPrePath();
        if (OkConvertUtils.isNotEmpty(customPrePath) && !customPrePath.startsWith("/")) {
            customPrePath = "/" + customPrePath;
        }
        request.setAttribute("customPrePath", customPrePath);
        Method method = ((HandlerMethod) handler).getMethod();
        if (m252j.contains(CommonConstant.SHAREVIEW) || OkConvertUtils.isNotEmpty((JimuNoLoginRequired) method.getAnnotation(JimuNoLoginRequired.class))) {
            return true;
        }
        boolean z = false;
        try {
            z = verifyToken(request);
        } catch (Exception e) {
        }
        if (!z) {
            if (this.jimuReportShareService.isSharingEffective(m252j, request)) {
                return true;
            }
            if (OkConvertUtils.isNotEmpty(request.getParameter("previousPage"))) {
                if (!m252j.startsWith("/jmreport/view")) {
                    log.error("不被允许的钻取请求地址(" + request.getMethod() + ")：" + m252j);
                    backError(response, "Token校验失败，无权限访问！", 500);
                    return false;
                }
                if (this.jimuReportShareService.isShareingToken(m252j, request)) {
                    return true;
                }
                log.error("分享链接失效或分享token不匹配(" + request.getMethod() + ")：" + m252j);
                backError(response, "分享链接失效或分享token不匹配，禁止钻取!", 500);
                return false;
            }
            log.error("Token校验失败！请求无权限(" + request.getMethod() + ")：" + m252j);
            backError(response, "Token校验失败，无权限访问！", 500);
            return false;
        }
        Result<?> verifyRoles = this.permissionsVerifyHandler.verifyRoles(request, (RequiresRoles) method.getAnnotation(RequiresRoles.class), m252j);
        if (OkConvertUtils.isNotEmpty(verifyRoles) && !verifyRoles.isSuccess()) {
            backError(response, OkConvertUtils.getString(verifyRoles.getMessage(), "没有权限，请联系管理员分配权限！"), Integer.valueOf(OkConvertUtils.getInt(verifyRoles.getCode(), 500)));
            return false;
        }
        Result<?> verifyPermissions = this.permissionsVerifyHandler.verifyPermissions(request, (RequiresPermissions) method.getAnnotation(RequiresPermissions.class));
        if (OkConvertUtils.isNotEmpty(verifyPermissions) && !verifyPermissions.isSuccess()) {
            backError(response, OkConvertUtils.getString(verifyPermissions.getMessage(), "没有权限，请联系管理员分配权限！"), Integer.valueOf(OkConvertUtils.getInt(verifyPermissions.getCode(), 500)));
            return false;
        }
        return true;
    }

    private boolean verifyToken(HttpServletRequest request) {
        return this.jimuTokenClient.verifyToken(request).booleanValue();
    }

    private void backError(HttpServletResponse response, String msg, Integer msgCode) {
        PrintWriter printWriter = null;
        response.setCharacterEncoding("UTF-8");
        response.setContentType("application/json; charset=utf-8");
        response.setHeader("auth", "fail");
        try {
            try {
                printWriter = response.getWriter();
                printWriter.print(JSON.toJSON(Result.error(msgCode.intValue(), msg)));
                if (printWriter != null) {
                    printWriter.close();
                }
            } catch (IOException e) {
                log.error(e.getMessage());
                if (printWriter != null) {
                    printWriter.close();
                }
            }
        } catch (Throwable th) {
            if (printWriter != null) {
                printWriter.close();
            }
            throw th;
        }
    }

    public static String getIpAddr(HttpServletRequest request) {
        String str = null;
        try {
            str = request.getHeader("x-forwarded-for");
            if (StringUtils.isEmpty(str) || "unknown".equalsIgnoreCase(str)) {
                str = request.getHeader("Proxy-Client-IP");
            }
            if (StringUtils.isEmpty(str) || str.length() == 0 || "unknown".equalsIgnoreCase(str)) {
                str = request.getHeader("WL-Proxy-Client-IP");
            }
            if (StringUtils.isEmpty(str) || "unknown".equalsIgnoreCase(str)) {
                str = request.getHeader("HTTP_CLIENT_IP");
            }
            if (StringUtils.isEmpty(str) || "unknown".equalsIgnoreCase(str)) {
                str = request.getHeader("HTTP_X_FORWARDED_FOR");
            }
            if (StringUtils.isEmpty(str) || "unknown".equalsIgnoreCase(str)) {
                str = request.getRemoteAddr();
            }
        } catch (Exception e) {
            log.error("IPUtils ERROR ", e);
        }
        return str;
    }
}
