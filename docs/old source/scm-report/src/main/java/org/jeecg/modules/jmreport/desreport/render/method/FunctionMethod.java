package org.jeecg.modules.jmreport.desreport.render.method;

import freemarker.template.TemplateMethodModelEx;
import java.util.List;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/method/FunctionMethod.class */
public class FunctionMethod implements TemplateMethodModelEx {
    public Object exec(List arguments) {
        return "我是自定义函数";
    }
}
