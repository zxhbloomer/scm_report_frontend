package org.jeecg.modules.jmreport.desreport.express.function.string;

import com.googlecode.aviator.runtime.function.AbstractFunction;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.jeecg.modules.jmreport.desreport.util.CnMoneyUtils;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/string/CnMoneyFormat.class */
public class CnMoneyFormat extends AbstractFunction {

    /* renamed from: a */
    public static final Map<String, Long> f516a = new HashMap<String, Long>() { // from class: org.jeecg.modules.jmreport.desreport.express.function.string.CnMoneyFormat.1
        {
            put(JmConst.SS_SECOND, 10L);
            put("b", 100L);
            put("q", 1000L);
            put("w", 10000L);
            put("sw", 100000L);
            put("bw", 1000000L);
            put("qw", 10000000L);
            put(JmConst.YYYY_YEAR, 100000000L);
            put("sy", 1000000000L);
            put("by", 10000000000L);
            put("qy", 100000000000L);
            put("wy", 1000000000000L);
        }
    };

    public AviatorObject call(Map<String, Object> env) {
        return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
    }

    public AviatorObject call(Map<String, Object> env, AviatorObject arg) {
        String argString = ExpressUtil.getArgString(arg, env);
        if (OkConvertUtils.isEmpty(argString)) {
            return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
        }
        if (JmConst.STRING_ZERO_0.equals(argString)) {
            return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
        }
        return AviatorRuntimeJavaType.valueOf(CnMoneyUtils.convertToChineseCurrency(new BigDecimal(argString).toPlainString()));
    }

    public AviatorObject call(Map<String, Object> env, AviatorObject arg1, AviatorObject arg2) {
        Long l;
        String argString = ExpressUtil.getArgString(arg1, env);
        if (OkConvertUtils.isEmpty(argString)) {
            return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
        }
        if (JmConst.STRING_ZERO_0.equals(argString)) {
            return AviatorRuntimeJavaType.valueOf(JmConst.STRING_EMPTY);
        }
        BigDecimal bigDecimal = new BigDecimal(argString);
        String argString2 = ExpressUtil.getArgString(arg2, env);
        if (OkConvertUtils.isNotEmpty(argString2) && null != (l = f516a.get(argString2.trim()))) {
            bigDecimal = bigDecimal.multiply(new BigDecimal(l.longValue()));
        }
        return AviatorRuntimeJavaType.valueOf(CnMoneyUtils.convertToChineseCurrency(bigDecimal.toPlainString()));
    }

    public String getName() {
        return "cnmoney";
    }
}
