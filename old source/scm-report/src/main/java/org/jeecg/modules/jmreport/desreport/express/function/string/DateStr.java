package org.jeecg.modules.jmreport.desreport.express.function.string;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.ExcelUtil;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/string/DateStr.class */
public class DateStr extends AbstractFunction {

    /* renamed from: a */
    private static final Logger f517a = LoggerFactory.getLogger(DateStr.class);

    public AviatorObject call(Map<String, Object> env, AviatorObject arg1, AviatorObject arg2) {
        Object value = arg1.getValue(env);
        Object value2 = arg2.getValue(env);
        if (OkConvertUtils.isNotEmpty(value) && OkConvertUtils.isNotEmpty(value2)) {
            String obj = value.toString();
            StringBuilder sb = new StringBuilder();
            sb.append(obj);
            if (ExpressUtil.isValidNumber(obj)) {
                int length = obj.length();
                if (length < 13) {
                    int i = 13 - length;
                    for (int i2 = 0; i2 < i; i2++) {
                        sb.append("0");
                    }
                }
                return AviatorRuntimeJavaType.valueOf(ExcelUtil.formatDate(new Date(Long.parseLong(sb.toString())), value2.toString()));
            }
            SimpleDateFormat simpleDateFormat = new SimpleDateFormat(value2.toString());
            SimpleDateFormat datetimeFormat = ExpressUtil.getDatetimeFormat();
            SimpleDateFormat dateFormat = ExpressUtil.getDateFormat();
            SimpleDateFormat simpleDateFormat2 = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss");
            if (obj.contains(JmConst.STRING_SPOT_0)) {
                obj = obj.replace(JmConst.STRING_SPOT_0, JmConst.STRING_EMPTY);
            }
            try {
                if (obj.length() > 10) {
                    return AviatorRuntimeJavaType.valueOf(simpleDateFormat.format(datetimeFormat.parse(obj)));
                }
                return AviatorRuntimeJavaType.valueOf(simpleDateFormat.format(dateFormat.parse(obj)));
            } catch (ParseException e) {
                f517a.warn("日期格式化错误");
                try {
                    return AviatorRuntimeJavaType.valueOf(simpleDateFormat.format(simpleDateFormat2.parse(obj)));
                } catch (ParseException e2) {
                    f517a.warn("日期格式化错误,原日期文本：" + obj);
                    f517a.error(e2.getMessage(), e2);
                    return AviatorRuntimeJavaType.valueOf(value);
                }
            }
        }
        return AviatorRuntimeJavaType.valueOf(value);
    }

    public String getName() {
        return "date_str";
    }
}
