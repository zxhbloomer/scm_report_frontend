package org.jeecg.modules.jmreport.desreport.express.function.string;

import com.googlecode.aviator.runtime.function.AbstractVariadicFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/string/ConcatFormat.class */
public class ConcatFormat extends AbstractVariadicFunction {
    public String getName() {
        return "concat";
    }

    public AviatorObject variadicCall(Map<String, Object> env, AviatorObject... args) {
        StringBuilder sb = new StringBuilder();
        for (AviatorObject aviatorObject : args) {
            sb.append(aviatorObject.getValue(env));
        }
        if (sb.length() > 0) {
            return AviatorRuntimeJavaType.valueOf(sb.toString());
        }
        return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
    }
}
