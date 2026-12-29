package org.jeecg.modules.jmreport.desreport.express.function.date;

import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Map;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/date/MinuteFormat2.class */
public class MinuteFormat2 extends MinuteFormat {
    @Override // org.jeecg.modules.jmreport.desreport.express.function.date.MinuteFormat
    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        return AviatorRuntimeJavaType.valueOf(formatMinute(env, arg));
    }

    @Override // org.jeecg.modules.jmreport.desreport.express.function.date.MinuteFormat
    public String getName() {
        return "minute2";
    }
}
