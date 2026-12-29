package org.jeecg.modules.jmreport.desreport.express.function.judge;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.function.FunctionUtils;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Map;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/judge/IsDateFormat.class */
public class IsDateFormat extends AbstractFunction {
    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        String stringValue = FunctionUtils.getStringValue(arg, env);
        if (OkConvertUtils.isEmpty(stringValue)) {
            return AviatorRuntimeJavaType.valueOf(false);
        }
        String trim = stringValue.trim();
        int length = stringValue.length();
        boolean m1177a = JmReportUtil.isValidDate(trim.length(), trim, DateUtils.YYYY_MM_DD_HH_MM_SS);
        boolean m1177a2 = JmReportUtil.isValidDate(length, stringValue, DateUtils.YYYY_MM_DD);
        if (m1177a || m1177a2) {
            return AviatorRuntimeJavaType.valueOf(true);
        }
        return AviatorRuntimeJavaType.valueOf(false);
    }

    public AviatorObject call(Map<String, Object> env) {
        return AviatorRuntimeJavaType.valueOf(false);
    }

    public String getName() {
        return "isdate";
    }
}
