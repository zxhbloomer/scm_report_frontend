package com.jeecg.modules.jmreport.config;


import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authorization.AuthorizationDecision;
import org.springframework.security.authorization.AuthorizationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.access.intercept.RequestAuthorizationContext;
import org.springframework.stereotype.Component;

import jakarta.servlet.http.HttpServletRequest;
import java.util.function.Supplier;

@Component("viewPageAuthorizationManager")
public class ViewPageAuthorizationManager implements AuthorizationManager<RequestAuthorizationContext> {

    @Value("${spring.security.open-view-page:false}")
    private boolean openViewPage;

    @Override
    public AuthorizationDecision check(Supplier<Authentication> authentication, RequestAuthorizationContext context) {
        HttpServletRequest request = context.getRequest();
        Authentication auth = authentication.get();
        Object principal = auth.getPrincipal();
        if (OkConvertUtils.isEmpty(principal) || "anonymousUser".equalsIgnoreCase(principal.toString())) {
            if (openViewPage) {
                return new AuthorizationDecision(true);
            }
            String previousPage = request.getParameter("previousPage");
            String jmLink = request.getParameter("jmLink");
            if (OkConvertUtils.isNotEmpty(previousPage) && OkConvertUtils.isNotEmpty(jmLink)) {
                return new AuthorizationDecision(true);
            }
            return new AuthorizationDecision(false);
        }
        return new AuthorizationDecision(true);
    }
}