package org.jeecg.modules.jmreport.desreport.express.function.judge;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Map;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/judge/IsNumberFormat.class */
public class IsNumberFormat extends AbstractFunction {
    public AviatorObject call(Map<String, Object> env, AviatorObject arg1) {
        if (ExpressUtil.isValidNumber(ExpressUtil.getArgString(arg1, env))) {
            return AviatorRuntimeJavaType.valueOf(true);
        }
        return AviatorRuntimeJavaType.valueOf(false);
    }

    public AviatorObject call(Map<String, Object> env) {
        return AviatorRuntimeJavaType.valueOf(false);
    }

    public String getName() {
        return "isnumber";
    }
}
