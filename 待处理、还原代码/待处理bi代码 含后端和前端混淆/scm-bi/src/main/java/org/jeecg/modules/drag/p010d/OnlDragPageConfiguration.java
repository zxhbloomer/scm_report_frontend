package org.jeecg.modules.drag.p010d;

import org.jeecg.modules.drag.p005c.EnumC0025d;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/* compiled from: OnlDragPageConfiguration.java */
@Configuration("onlDragPageConfiguration")
/* renamed from: org.jeecg.modules.drag.d.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/d/a.class */
public class OnlDragPageConfiguration implements WebMvcConfigurer {
    /* renamed from: a */
    public OnlDragPageInterceptor m173a() {
        return new OnlDragPageInterceptor();
    }

    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(m173a()).addPathPatterns(EnumC0025d.m145b());
    }
}
