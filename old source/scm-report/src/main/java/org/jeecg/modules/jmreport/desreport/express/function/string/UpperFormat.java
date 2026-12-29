package org.jeecg.modules.jmreport.desreport.express.function.string;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.function.FunctionUtils;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/string/UpperFormat.class */
public class UpperFormat extends AbstractFunction {
    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        Object value = arg.getValue(env);
        if (ExpressUtil.isValidNumber(String.valueOf(value))) {
            return AviatorRuntimeJavaType.valueOf(value);
        }
        String stringValue = FunctionUtils.getStringValue(arg, env);
        if (OkConvertUtils.isNotEmpty(stringValue)) {
            return AviatorRuntimeJavaType.valueOf(stringValue.toUpperCase());
        }
        return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
    }

    public AviatorObject call(Map<String, Object> env) {
        return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
    }

    public String getName() {
        return "upper";
    }
}
