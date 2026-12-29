package org.jeecg.modules.jmreport.desreport.express.function.base;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.function.FunctionUtils;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Map;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/base/Case.class */
public class Case extends AbstractFunction {
    public AviatorObject call(Map<String, Object> env, AviatorObject arg1, AviatorObject arg2, AviatorObject arg3) {
        boolean booleanValue = FunctionUtils.getBooleanValue(arg1, env);
        Object value = arg2.getValue(env);
        Object value2 = arg3.getValue(env);
        if (booleanValue) {
            return AviatorRuntimeJavaType.valueOf(value);
        }
        return AviatorRuntimeJavaType.valueOf(value2);
    }

    public String getName() {
        return "case";
    }
}
