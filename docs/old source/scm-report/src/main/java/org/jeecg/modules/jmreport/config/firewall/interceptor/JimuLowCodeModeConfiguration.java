package org.jeecg.modules.jmreport.config.firewall.interceptor;

import org.jeecg.modules.jmreport.config.firewall.interceptor.enums.JimuLowCodeUrlsEnum;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration("jimuLowCodeModeConfiguration")
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/config/firewall/interceptor/JimuLowCodeModeConfiguration.class */
public class JimuLowCodeModeConfiguration implements WebMvcConfigurer {
    public JimuLowCodeModeInterceptor lowCodeModeInterceptor() {
        return new JimuLowCodeModeInterceptor();
    }

    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(lowCodeModeInterceptor()).addPathPatterns(JimuLowCodeUrlsEnum.getLowCodeInterceptUrls());
    }
}
