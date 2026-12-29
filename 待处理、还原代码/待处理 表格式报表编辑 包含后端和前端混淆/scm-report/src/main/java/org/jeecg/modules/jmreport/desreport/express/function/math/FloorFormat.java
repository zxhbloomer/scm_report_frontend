package org.jeecg.modules.jmreport.desreport.express.function.math;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.math.BigDecimal;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/math/FloorFormat.class */
public class FloorFormat extends AbstractFunction {
    public AviatorObject call(Map<String, Object> env, AviatorObject arg1, AviatorObject arg2) {
        String argString = ExpressUtil.getArgString(arg1, env);
        if (OkConvertUtils.isEmpty(argString)) {
            return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
        }
        BigDecimal bigDecimal = new BigDecimal(argString);
        if (bigDecimal.compareTo(new BigDecimal(0)) == 0) {
            return AviatorRuntimeJavaType.valueOf(0);
        }
        String argString2 = ExpressUtil.getArgString(arg2, env);
        int i = 0;
        if (OkConvertUtils.isNotEmpty(argString2)) {
            i = Integer.parseInt(argString2);
        }
        return AviatorRuntimeJavaType.valueOf(bigDecimal.setScale(i, 1).toPlainString());
    }

    public String getName() {
        return "floor";
    }
}
