package org.jeecg.modules.jmreport.desreport.express.function.style;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.function.FunctionUtils;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.HashMap;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/style/ColorRow.class */
public class ColorRow extends AbstractFunction {
    public AviatorObject call(Map<String, Object> env, AviatorObject arg1, AviatorObject arg2, AviatorObject arg3) {
        String stringValue = FunctionUtils.getStringValue(arg1, env);
        String trim = FunctionUtils.getStringValue(arg2, env).trim();
        String trim2 = FunctionUtils.getStringValue(arg3, env).trim();
        HashMap hashMap = new HashMap(5);
        hashMap.put("text", stringValue);
        hashMap.put(ExpressUtil.FONT_COLOR, trim);
        hashMap.put(ExpressUtil.BACKGROUND_COLOR, trim2);
        hashMap.put(ExpressUtil.COLOR_LEVEL, JmConst.JSON_ROW);
        return AviatorRuntimeJavaType.valueOf(hashMap);
    }

    public String getName() {
        return "rowcolor";
    }
}
