package org.jeecg.modules.drag.util;

import java.util.Arrays;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.drag.service.IOnlDragExternalService;
import org.springframework.beans.BeansException;
import org.springframework.context.ApplicationContext;
import org.springframework.context.ApplicationContextAware;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

/* compiled from: OnlDragSpringContextUtils.java */
@Component("dragSpringContextUtils")
/* renamed from: org.jeecg.modules.drag.util.i */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/i.class */
public class OnlDragSpringContextUtils implements ApplicationContextAware {

    /* renamed from: a */
    private static ApplicationContext applicationContext;

    public void setApplicationContext(ApplicationContext applicationContext) throws BeansException {
        OnlDragSpringContextUtils.applicationContext = applicationContext;
    }

    public static ApplicationContext getApplicationContext() {
        return applicationContext;
    }

    public static HttpServletRequest getHttpServletRequest() {
//        return RequestContextHolder.getRequestAttributes().getRequest();
        return ((ServletRequestAttributes) RequestContextHolder.currentRequestAttributes()).getRequest();
    }

    public static String getOrigin() {
        return getHttpServletRequest().getHeader("Origin");
    }

    /**
     * 是否有外部实现
     * @return
     */
    /* renamed from: a */
    public static Boolean hasExternalImplementation() {
        return Boolean.valueOf(Arrays.stream(applicationContext.getBeanNamesForType(IOnlDragExternalService.class)).filter(str -> {
            return !str.equals("defaultOnlDragExternalService");
        }).count() > 0);
    }

    /**
     * 根据名称获取Bean
     * @param str
     * @return
     */
    /* renamed from: a */
    public static Object getBeanByName(String str) {
        return getApplicationContext().getBean(str);
    }

    /* renamed from: a */
    public static <T> T getBeanByClass(Class<T> cls) {
        return (T) getApplicationContext().getBean(cls);
    }

    /* renamed from: a */
    public static <T> T getBeanByNameAndClass(String str, Class<T> cls) {
        return (T) getApplicationContext().getBean(str, cls);
    }
}
