package org.jeecg.modules.jmreport.desreport.express.function.base;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.function.FunctionUtils;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/base/RowNum.class */
public class RowNum extends AbstractFunction {
    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        int intValue = FunctionUtils.getNumberValue(arg, env).intValue();
        if (intValue == 0) {
            return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
        }
        return AviatorRuntimeJavaType.valueOf(Integer.valueOf(intValue));
    }

    public String getName() {
        return JmConst.JSON_ROW;
    }
}
