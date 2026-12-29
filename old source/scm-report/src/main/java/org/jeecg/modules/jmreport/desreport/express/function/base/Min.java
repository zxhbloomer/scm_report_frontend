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

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/base/Min.class */
public class Min extends AbstractVariadicFunction {
    public String getName() {
        return "min";
    }

    public AviatorObject variadicCall(Map<String, Object> env, AviatorObject... args) {

        BigDecimal bigDecimal = null;
        List<String> m591a = ExpressUtil.getIgnoreList(env);
        for (int i = 0; i < args.length; i++) {
            if (args[i].getAviatorType().equals(AviatorType.JavaType)) {
                i = (m591a != null && m591a.indexOf(((AviatorJavaType) args[i]).getName().toString()) >= 0) ? i + 1 : 0;
            }
            Object value = args[i].getValue(env);
            if (!OkConvertUtils.isEmpty(value)) {
                BigDecimal bigDecimal2 = new BigDecimal(value.toString());
                if (bigDecimal == null) {
                    bigDecimal = bigDecimal2;
                } else if (bigDecimal.compareTo(bigDecimal2) > 0) {
                    bigDecimal = bigDecimal2;
                }
            }
        }
        if (bigDecimal == null) {
            return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
        }
        return AviatorRuntimeJavaType.valueOf(bigDecimal.toPlainString());
    }
}
