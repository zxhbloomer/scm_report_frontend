package org.jeecg.modules.jmreport.common.annotation;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Inherited;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/* compiled from: JimuLoginRequired.java */
@Target({ElementType.METHOD, ElementType.TYPE})
@Deprecated
@Inherited
@Documented
@Retention(RetentionPolicy.RUNTIME)
/* renamed from: org.jeecg.modules.jmreport.common.annotation.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/annotation/a.class */
public @interface InterfaceC0016a {
    /* renamed from: a */
    boolean m64a() default true;
}
