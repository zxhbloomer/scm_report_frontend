package org.jeecg.modules.jmreport.desreport.express.function.math;

import com.googlecode.aviator.lexer.token.OperatorType;
import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/math/DivOperation.class */
public class DivOperation extends AbstractFunction {
    public String getName() {
        return OperatorType.DIV.getToken();
    }

    public AviatorObject call(Map<String, Object> env, AviatorObject arg1, AviatorObject arg2) {
        String argString = ExpressUtil.getArgString(arg1, env);
        String argString2 = ExpressUtil.getArgString(arg2, env);
        Integer m592b = ExpressUtil.getDecimalScale(env);
        if (m592b == null) {
            m592b = 9;
        }
        if (ExpressUtil.isValidNumber(argString) && ExpressUtil.isValidNumber(argString2)) {
            BigDecimal bigDecimal = new BigDecimal(argString);
            BigDecimal bigDecimal2 = new BigDecimal(argString2);
            if (BigDecimal.ZERO.equals(bigDecimal2)) {
                return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
            }
            return AviatorRuntimeJavaType.valueOf(bigDecimal.divide(bigDecimal2, m592b.intValue(), RoundingMode.HALF_UP).stripTrailingZeros().toPlainString());
        }
        return AviatorRuntimeJavaType.valueOf("NAN");
    }
}
