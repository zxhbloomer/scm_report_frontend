package org.jeecg.modules.jmreport.desreport.express.function.base;

import com.googlecode.aviator.runtime.function.AbstractVariadicFunction;
import com.googlecode.aviator.runtime.type.AviatorJavaType;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import com.googlecode.aviator.runtime.type.AviatorType;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.springframework.util.CollectionUtils;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/base/Avg.class */
public class Avg extends AbstractVariadicFunction {
    public String getName() {
        return "average";
    }

    public AviatorObject variadicCall(Map<String, Object> env, AviatorObject... args) {
        int i2;
        int length = args.length;
        int i3 = 0;
        List<String> m591a = ExpressUtil.getIgnoreList(env);
        Integer m592b = ExpressUtil.getDecimalScale(env);
        BigDecimal bigDecimal = new BigDecimal(0);
        for (int i = 0; i < length; i++) {
            if (args[i].getAviatorType().equals(AviatorType.JavaType)) {
                i = (m591a != null && m591a.indexOf(((AviatorJavaType) args[i]).getName().toString()) >= 0) ? i + 1 : 0;
            }
            Object value = args[i].getValue(env);
            if (OkConvertUtils.isEmpty(value)) {
                i3++;
            } else {
                bigDecimal = bigDecimal.add(new BigDecimal(value.toString()));
            }
        }
        Object obj = env.get(JmConst.JM_EXP_ARG_SIZE);
        if (bigDecimal.compareTo(BigDecimal.ZERO) == 0) {
            return AviatorRuntimeJavaType.valueOf(0);
        }
        if (m592b == null) {
            m592b = 9;
        }
        if (OkConvertUtils.isNotEmpty(obj)) {
            i2 = Integer.parseInt(obj.toString());
        } else {
            i2 = length;
        }
        if (!CollectionUtils.isEmpty(m591a)) {
            i2 -= m591a.size();
        }
        return AviatorRuntimeJavaType.valueOf(bigDecimal.divide(new BigDecimal((i2 - 0) - i3), m592b.intValue(), 4).stripTrailingZeros().toPlainString());
    }
}
