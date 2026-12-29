package org.jeecg.modules.jmreport.desreport.express.function.math;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.math.BigDecimal;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/math/AbsFormat.class */
public class AbsFormat extends AbstractFunction {
    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        String argString = ExpressUtil.getArgString(arg, env);
        if (ExpressUtil.isValidNumber(argString)) {
            return AviatorRuntimeJavaType.valueOf(new BigDecimal(argString).abs().toPlainString());
        }
        return AviatorRuntimeJavaType.valueOf("NAN");
    }

    public AviatorObject call(Map<String, Object> env) {
        return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
    }

    public String getName() {
        return "abs";
    }
}
