package org.jeecg.authz.annotation;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Target({ElementType.TYPE, ElementType.METHOD})
@Retention(RetentionPolicy.RUNTIME)
@Documented
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/authz/annotation/RequiresPermissions.class */
public @interface RequiresPermissions {
    String[] value();

    Logical logical() default Logical.AND;
}
