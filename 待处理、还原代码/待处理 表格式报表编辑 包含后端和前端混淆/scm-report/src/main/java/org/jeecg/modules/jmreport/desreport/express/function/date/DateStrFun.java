package org.jeecg.modules.jmreport.desreport.express.function.date;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.function.FunctionUtils;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Map;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/date/DateStrFun.class */
public class DateStrFun extends AbstractFunction {

    /* renamed from: b */
    private static final Logger log = LoggerFactory.getLogger(DateStrFun.class);

    /* renamed from: c */
    private static final long f510c = 4309096026956582921L;

    /* renamed from: a */
    protected boolean f511a = true;

    public AviatorObject call(Map<String, Object> env) {
        return AviatorRuntimeJavaType.valueOf(ExpressUtil.getDatetimeFormat().format(new Date()));
    }

    public AviatorObject call(Map<String, Object> env, AviatorObject arg1) {
        String stringValue = FunctionUtils.getStringValue(arg1, env);
        String format = new SimpleDateFormat(stringValue).format(new Date());
        if (m638a(stringValue) && this.f511a) {
            format = String.valueOf(Long.parseLong(format));
        }
        return AviatorRuntimeJavaType.valueOf(format);
    }

    public AviatorObject call(Map<String, Object> env, AviatorObject arg1, AviatorObject arg2) {
        return AviatorRuntimeJavaType.valueOf(m639a(new Date(), FunctionUtils.getStringValue(arg1, env), FunctionUtils.getNumberValue(arg2, env).intValue()));
    }

    public AviatorObject call(Map<String, Object> env, AviatorObject arg1, AviatorObject arg2, AviatorObject arg3) {
        Date date;
        String stringValue = FunctionUtils.getStringValue(arg1, env);
        if (stringValue == null || JmConst.STRING_EMPTY.equals(stringValue)) {
            date = new Date();
        } else {
            try {
                date = new SimpleDateFormat(DateUtils.YYYY_MM_DD_HH_MM_SS).parse(stringValue);
            } catch (ParseException e) {
                log.error(e.getMessage(), e);
                return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
            }
        }
        return AviatorRuntimeJavaType.valueOf(m639a(date, FunctionUtils.getStringValue(arg2, env), FunctionUtils.getNumberValue(arg3, env).intValue()));
    }

    public String getName() {
        return "dateStr";
    }

    /* renamed from: a */
    private boolean m638a(String str) {
        if (Pattern.compile("^[yMdHms]+$").matcher(str).find()) {
            return true;
        }
        return false;
    }

    /* renamed from: a */
    private String m639a(Date date, String str, int i) {
        SimpleDateFormat datetimeFormat;
        if (str == null || JmConst.STRING_EMPTY.equals(str)) {
            datetimeFormat = ExpressUtil.getDatetimeFormat();
        } else {
            datetimeFormat = new SimpleDateFormat(str);
        }
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        if (m638a(str)) {
            if ("yyyy".equalsIgnoreCase(str)) {
                calendar.add(1, i);
            } else if ("MM".equals(str)) {
                calendar.add(2, i);
            } else if ("dd".equalsIgnoreCase(str)) {
                calendar.add(5, i);
            } else if (JmConst.DATE_FORMAT_HH.equalsIgnoreCase(str)) {
                calendar.add(10, i);
            } else if (JmConst.MM_MINUTE.equals(str)) {
                calendar.add(12, i);
            } else if (JmConst.DATE_FORMAT_SS.equalsIgnoreCase(str)) {
                calendar.add(13, i);
            }
            String format = datetimeFormat.format(calendar.getTime());
            if (this.f511a) {
                format = String.valueOf(Integer.parseInt(format));
            }
            return format;
        }
        if ("yyyy-MM".equalsIgnoreCase(str)) {
            calendar.add(2, i);
            return datetimeFormat.format(calendar.getTime());
        }
        calendar.add(6, i);
        return datetimeFormat.format(calendar.getTime());
    }
}
