package org.jeecg.modules.jmreport.desreport.express.function.date;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.function.FunctionUtils;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/date/HourFormat.class */
public class HourFormat extends AbstractFunction {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(HourFormat.class);

    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        return AviatorRuntimeJavaType.valueOf(Integer.valueOf(Integer.parseInt(m641a(env, arg))));
    }

    /* renamed from: a */
    protected static String m641a(Map<String, Object> map, AviatorObject aviatorObject) {
        Date parse;
        String stringValue = FunctionUtils.getStringValue(aviatorObject, map);
        if (OkConvertUtils.isEmpty(stringValue)) {
            return stringValue;
        }
        SimpleDateFormat datetimeFormat = ExpressUtil.getDatetimeFormat();
        SimpleDateFormat simpleDateFormat = new SimpleDateFormat(DateUtils.HH_MM_SS);
        SimpleDateFormat simpleDateFormat2 = new SimpleDateFormat("HH");
        String str = stringValue;
        try {
            if (stringValue.length() > 8) {
                parse = datetimeFormat.parse(stringValue);
            } else {
                parse = simpleDateFormat.parse(stringValue);
            }
            str = simpleDateFormat2.format(parse);
        } catch (ParseException e) {
            log.error(e.getMessage(), e);
        }
        return str;
    }

    public AviatorObject call(Map<String, Object> env) {
        return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
    }

    public String getName() {
        return "hour";
    }
}
