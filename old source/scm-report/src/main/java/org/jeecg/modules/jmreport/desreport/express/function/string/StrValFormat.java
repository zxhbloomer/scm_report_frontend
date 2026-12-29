package org.jeecg.modules.jmreport.desreport.express.function.string;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Map;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/string/StrValFormat.class */
public class StrValFormat extends AbstractFunction {
    public AviatorObject call(Map<String, Object> map, AviatorObject arg) {
        if (OkConvertUtils.isEmpty(arg)) {
            return AviatorRuntimeJavaType.valueOf("nil");
        }
        Object value = arg.getValue(map);
        if (OkConvertUtils.isEmpty(value)) {
            return AviatorRuntimeJavaType.valueOf("nil");
        }
        return AviatorRuntimeJavaType.valueOf(value);
    }

    public String getName() {
        return "strval";
    }
}
