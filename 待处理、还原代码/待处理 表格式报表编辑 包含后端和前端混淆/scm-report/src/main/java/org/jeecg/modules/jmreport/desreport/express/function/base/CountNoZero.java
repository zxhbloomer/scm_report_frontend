package org.jeecg.modules.jmreport.desreport.express.function.base;

import com.googlecode.aviator.runtime.function.AbstractVariadicFunction;
import com.googlecode.aviator.runtime.type.AviatorJavaType;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import com.googlecode.aviator.runtime.type.AviatorType;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.jeecg.modules.jmreport.desreport.util.PatternConst;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/base/CountNoZero.class */
public class CountNoZero extends AbstractVariadicFunction {
    public AviatorObject variadicCall(Map<String, Object> env, AviatorObject... args) {
        int i2 = 0;
        List<String> m591a = ExpressUtil.getIgnoreList(env);
        for (int i = 0; i < args.length; i ++) {
            if (args[i].getAviatorType().equals(AviatorType.JavaType)) {
                i = (m591a != null && m591a.contains(((AviatorJavaType) args[i]).getName().toString())) ? i + 1 : 0;
            }
            Object value = args[i].getValue(env);
            if (!OkConvertUtils.isNotEmpty(value) || "nil".equals(value) || !PatternConst.f678k.matcher(value.toString()).matches()) {
                i2++;
            }
        }
        return AviatorRuntimeJavaType.valueOf(Integer.valueOf(i2));
    }

    public String getName() {
        return "countnz";
    }
}
