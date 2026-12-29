package org.jeecg.modules.jmreport.desreport.express.function.date;

import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Map;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/date/MonthFormat2.class */
public class MonthFormat2 extends MonthFormat {
    @Override // org.jeecg.modules.jmreport.desreport.express.function.date.MonthFormat
    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        return AviatorRuntimeJavaType.valueOf(formatMonth(env, arg));
    }

    @Override // org.jeecg.modules.jmreport.desreport.express.function.date.MonthFormat
    public String getName() {
        return "month2";
    }
}
