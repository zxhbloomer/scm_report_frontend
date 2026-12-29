package org.jeecg.modules.jmreport.desreport.express.function.math;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.math.BigDecimal;
import java.math.MathContext;
import java.math.RoundingMode;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/math/VaildFormat.class */
public class VaildFormat extends AbstractFunction {
    public AviatorObject call(Map<String, Object> env, AviatorObject arg1, AviatorObject arg2) {
        String argString = ExpressUtil.getArgString(arg1, env);
        if (OkConvertUtils.isEmpty(argString)) {
            return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
        }
        BigDecimal bigDecimal = new BigDecimal(argString);
        String argString2 = ExpressUtil.getArgString(arg2, env);
        if (OkConvertUtils.isEmpty(argString2)) {
            argString2 = "2";
        }
        return AviatorRuntimeJavaType.valueOf(bigDecimal.round(new MathContext(Integer.parseInt(argString2), RoundingMode.HALF_UP)).toPlainString());
    }

    public String getName() {
        return "vaild";
    }
}
