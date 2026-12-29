package org.jeecg.modules.drag.config.p009b;

import org.jeecg.modules.drag.service.IOnlDragExternalService;
import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/* compiled from: ServiceConfiguration.java */
@Configuration("OnlDragExternalServiceConfiguration")
/* renamed from: org.jeecg.modules.drag.config.b.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/b/a.class */
public class ServiceConfiguration {

    /* compiled from: ServiceConfiguration.java */
    /* renamed from: org.jeecg.modules.drag.config.b.a$1 */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/b/a$1.class */
    class AnonymousClass1 implements IOnlDragExternalService {
        AnonymousClass1() {
        }
    }

    @ConditionalOnMissingBean({IOnlDragExternalService.class})
    @Bean
    /* renamed from: a */
    public IOnlDragExternalService m156a() {
        return new IOnlDragExternalService() { // from class: org.jeecg.modules.drag.config.b.a.1
            void AnonymousClass1() {
            }
        };
    }
}
