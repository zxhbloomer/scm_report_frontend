package org.jeecg.modules.jmreport.desreport.express.function.date;

import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/date/HourFormat2.class */
public class HourFormat2 extends HourFormat {

    /* renamed from: a */
    private static final Logger f513a = LoggerFactory.getLogger(HourFormat2.class);

    @Override // org.jeecg.modules.jmreport.desreport.express.function.date.HourFormat
    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        return AviatorRuntimeJavaType.valueOf(m641a(env, arg));
    }

    @Override // org.jeecg.modules.jmreport.desreport.express.function.date.HourFormat
    public String getName() {
        return "hour2";
    }
}
