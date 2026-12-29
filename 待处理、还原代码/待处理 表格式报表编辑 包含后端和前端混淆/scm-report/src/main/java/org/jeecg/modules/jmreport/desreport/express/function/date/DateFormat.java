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
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/date/DateFormat.class */
public class DateFormat extends AbstractFunction {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(DateFormat.class);

    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        Date parse;
        String stringValue = FunctionUtils.getStringValue(arg, env);
        if (OkConvertUtils.isEmpty(stringValue)) {
            return AviatorRuntimeJavaType.valueOf(stringValue);
        }
        SimpleDateFormat datetimeFormat = ExpressUtil.getDatetimeFormat();
        SimpleDateFormat dateFormat = ExpressUtil.getDateFormat();
        String str = stringValue;
        try {
            if (stringValue.length() > 10) {
                parse = datetimeFormat.parse(stringValue);
            } else {
                parse = dateFormat.parse(stringValue);
            }
            str = dateFormat.format(parse);
        } catch (ParseException e) {
            log.warn("DateFormat时间转化失败" + e.getMessage());
        }
        return AviatorRuntimeJavaType.valueOf(str);
    }

    public AviatorObject call(Map<String, Object> env) {
        return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
    }

    public String getName() {
        return "date";
    }
}
