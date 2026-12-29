package org.jeecg.modules.jmreport.desreport.express.function.string;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.math.BigDecimal;
import java.util.Map;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/string/IntValFormat.class */
public class IntValFormat extends AbstractFunction {
    public AviatorObject call(Map<String, Object> map, AviatorObject arg1) {
        if (OkConvertUtils.isEmpty(arg1)) {
            return AviatorRuntimeJavaType.valueOf(0);
        }
        Object value = arg1.getValue(map);
        if (OkConvertUtils.isEmpty(value)) {
            return AviatorRuntimeJavaType.valueOf(0);
        }
        return AviatorRuntimeJavaType.valueOf(new BigDecimal(value.toString()));
    }

    public String getName() {
        return "intval";
    }
}
