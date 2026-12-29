package org.jeecg.modules.jmreport.desreport.express.function.date;

import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Map;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/date/DayFormat2.class */
public class DayFormat2 extends DayFormat {
    @Override // org.jeecg.modules.jmreport.desreport.express.function.date.DayFormat
    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        return AviatorRuntimeJavaType.valueOf(formatDay(env, arg));
    }

    @Override // org.jeecg.modules.jmreport.desreport.express.function.date.DayFormat
    public String getName() {
        return "day2";
    }
}
