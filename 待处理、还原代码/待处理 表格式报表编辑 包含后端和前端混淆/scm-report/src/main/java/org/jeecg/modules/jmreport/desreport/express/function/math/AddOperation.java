package org.jeecg.modules.jmreport.desreport.express.function.math;

import com.googlecode.aviator.lexer.token.OperatorType;
import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.math.BigDecimal;
import java.util.Map;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/math/AddOperation.class */
public class AddOperation extends AbstractFunction {
    public String getName() {
        return OperatorType.ADD.getToken();
    }

    public AviatorObject call(Map<String, Object> env, AviatorObject arg1, AviatorObject arg2) {
        String str;
        String argString = ExpressUtil.getArgString(arg1, env);
        String argString2 = ExpressUtil.getArgString(arg2, env);
        if (ExpressUtil.isValidNumber(argString) && ExpressUtil.isValidNumber(argString2)) {
            str = new BigDecimal(argString).add(new BigDecimal(argString2)).toPlainString();
        } else {
            str = argString + argString2;
        }
        return AviatorRuntimeJavaType.valueOf(str);
    }
}
