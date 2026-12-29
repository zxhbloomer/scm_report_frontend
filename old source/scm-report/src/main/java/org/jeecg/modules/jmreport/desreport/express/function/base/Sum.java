package org.jeecg.modules.jmreport.desreport.express.function.base;

import com.googlecode.aviator.runtime.function.AbstractVariadicFunction;
import com.googlecode.aviator.runtime.type.AviatorJavaType;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorRuntimeJavaType;
import com.googlecode.aviator.runtime.type.AviatorType;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.ExpressUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/function/base/Sum.class */
public class Sum extends AbstractVariadicFunction {

    /* renamed from: a */
    private static final Logger f506a = LoggerFactory.getLogger(Sum.class);

    public String getName() {
        return "sum";
    }

    public AviatorObject variadicCall(Map<String, Object> env, AviatorObject... args) {

        boolean z;
        BigDecimal bigDecimal = new BigDecimal(0);
        List<String> m591a = ExpressUtil.getIgnoreList(env);
        for (int i = 0; i < args.length; i++) {
            if (args[i].getAviatorType().equals(AviatorType.JavaType)) {
                i = (m591a != null && m591a.indexOf(((AviatorJavaType) args[i]).getName().toString()) >= 0) ? i + 1 : 0;
            }
            Object value = args[i].getValue(env);
            if (!OkConvertUtils.isEmpty(value)) {
                String obj = value.toString();
                if (ExpressUtil.isValidDate(obj)) {
                    obj = obj.replace("%", JmConst.STRING_EMPTY);
                    z = true;
                } else {
                    z = false;
                }
                if (ExpressUtil.isValidNumber(obj)) {
                    BigDecimal bigDecimal2 = new BigDecimal(obj);
                    if (z) {
                        bigDecimal2 = bigDecimal2.divide(new BigDecimal(100));
                    }
                    bigDecimal = bigDecimal.add(bigDecimal2);
                }
            }
        }
        return AviatorRuntimeJavaType.valueOf(bigDecimal.toPlainString());
    }
}
