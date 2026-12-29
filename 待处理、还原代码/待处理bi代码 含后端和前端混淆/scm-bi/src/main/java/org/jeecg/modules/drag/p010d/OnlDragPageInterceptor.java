package org.jeecg.modules.drag.p010d;

import com.alibaba.fastjson2.JSON;
import java.io.IOException;
import java.text.MessageFormat;
import java.util.Base64;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.service.IOnlDragDataSourceService;
import org.jeecg.modules.drag.service.IOnlDragDatasetHeadService;
import org.jeecg.modules.drag.service.IOnlDragPageService;
import org.jeecg.modules.drag.util.CommonUtil;
import org.jeecg.modules.drag.util.OnlDragSpringContextUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

/* compiled from: OnlDragPageInterceptor.java */
/* renamed from: org.jeecg.modules.drag.d.b */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/d/b.class */
@Component
public class OnlDragPageInterceptor implements HandlerInterceptor {

    /* renamed from: a */
    private static final Logger f298a = LoggerFactory.getLogger(OnlDragPageInterceptor.class);

    @Autowired
    private IOnlDragPageService onlPageService;

    @Autowired
    private IOnlDragDataSourceService onlDragDataSourceService;

    @Autowired
    private IOnlDragDatasetHeadService onlDragDatasetHeadService;

    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        if (CommonUtil.m244b(request)) {
            if (this.onlPageService == null) {
                this.onlPageService = (IOnlDragPageService) OnlDragSpringContextUtils.getBeanByClass(IOnlDragPageService.class);
            }
            if (this.onlDragDataSourceService == null) {
                this.onlDragDataSourceService = (IOnlDragDataSourceService) OnlDragSpringContextUtils.getBeanByClass(IOnlDragDataSourceService.class);
            }
            if (this.onlDragDatasetHeadService == null) {
                this.onlDragDatasetHeadService = (IOnlDragDatasetHeadService) OnlDragSpringContextUtils.getBeanByClass(IOnlDragDatasetHeadService.class);
            }
            if (this.onlPageService.getCount().get("pageNum").intValue() >= 5000) {
                m174a("5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5Yib5bu6ezB95Liq5Luq6KGo55uYIQ==", OnlDragConstant.f108p, response);
                return false;
            }
            if (this.onlPageService.getCount().get("bigScreenNum").intValue() >= 1000) {
                m174a("5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5Yib5bu6ezB95Liq5aSn5bGPIQ==", 1000, response);
                return false;
            }
            if (this.onlDragDataSourceService.count(null).intValue() >= 100) {
                m174a("5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5Yib5bu6ezB95p2h5pWw5o2u5rqQ6L+e5o6l77yM6K+35Y2H57qn5ZWG5Lia54mI77yB", 100, response);
                return false;
            }
            if (this.onlDragDataSourceService.getTableNum() >= 1000) {
                m174a("5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5pSv5oyBezB95Liq5pWw5o2u5bqT6KGoIQ==", 1000, response);
                return false;
            }
            if (this.onlDragDatasetHeadService.count(null).intValue() >= 50000) {
                m174a("5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5Yib5bu6ezB95p2h5pWw5o2u6ZuGIQ==", OnlDragConstant.f107o, response);
                return false;
            }
            return true;
        }
        return true;
    }

    /* renamed from: a */
    private void m174a(String str, int i, HttpServletResponse httpServletResponse) {
        httpServletResponse.setCharacterEncoding("UTF-8");
        httpServletResponse.setContentType("application/json; charset=utf-8");
        try {
            httpServletResponse.getWriter().print(JSON.toJSON(Result.error(MessageFormat.format(new String(Base64.getDecoder().decode(str)), Integer.valueOf(i)))));
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
