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

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/date/YearFormat.class */
public class YearFormat extends AbstractFunction {
    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        Date parse;
        String stringValue = FunctionUtils.getStringValue(arg, env);
        if (OkConvertUtils.isEmpty(stringValue)) {
            return AviatorRuntimeJavaType.valueOf(stringValue);
        }
        SimpleDateFormat datetimeFormat = ExpressUtil.getDatetimeFormat();
        SimpleDateFormat dateFormat = ExpressUtil.getDateFormat();
        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("yyyy");
        String str = stringValue;
        try {
            if (stringValue.length() > 10) {
                parse = datetimeFormat.parse(stringValue);
            } else {
                parse = dateFormat.parse(stringValue);
            }
            str = simpleDateFormat.format(parse);
        } catch (ParseException e) {
            e.printStackTrace();
        }
        return AviatorRuntimeJavaType.valueOf(Integer.valueOf(Integer.parseInt(str)));
    }

    public AviatorObject call(Map<String, Object> env) {
        return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
    }

    public String getName() {
        return JmConst.CELL_FORMAT_YEAR;
    }
}
