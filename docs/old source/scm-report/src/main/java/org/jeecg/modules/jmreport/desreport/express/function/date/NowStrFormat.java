package org.jeecg.modules.jmreport.desreport.express.function.date;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.util.Date;
import java.util.Map;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/date/NowStrFormat.class */
public class NowStrFormat extends AbstractFunction {
    public String getName() {
        return "nowstr";
    }

    public AviatorObject call(Map<String, Object> env) {
        return AviatorRuntimeJavaType.valueOf(ExpressUtil.getDatetimeFormat().format(new Date()));
    }
}
