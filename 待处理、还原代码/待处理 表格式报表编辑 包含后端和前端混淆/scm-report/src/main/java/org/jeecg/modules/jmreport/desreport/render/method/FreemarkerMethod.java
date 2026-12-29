package org.jeecg.modules.jmreport.desreport.render.method;

import com.googlecode.aviator.AviatorEvaluator;
import freemarker.ext.beans.HashAdapter;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/method/FreemarkerMethod.class */
public class FreemarkerMethod {
    private static final Logger log = LoggerFactory.getLogger(FreemarkerMethod.class);

    public String min(List<HashAdapter> list, Object obj, String field) {
        return Double.valueOf(list.stream().mapToDouble(o -> {
            return Double.parseDouble(o.get(field).toString());
        }).min().getAsDouble()).toString();
    }

    public String max(List<HashAdapter> list, Object obj, String field) {
        return Double.valueOf(list.stream().mapToDouble(o -> {
            return Double.parseDouble(o.get(field).toString());
        }).max().getAsDouble()).toString();
    }

    public String sum(List<HashAdapter> list, Object obj, String field) {
        List<String> m813g = RegexMatches.m813g(field);
        BigDecimal bigDecimal = new BigDecimal("0");
        if (OkConvertUtils.isNotEmpty(m813g)) {
            for (String str : m813g) {
                bigDecimal = bigDecimal.add(new BigDecimal(Double.valueOf(list.stream().mapToDouble(o -> {
                    if (OkConvertUtils.isNotEmpty(o.get(str))) {
                        return Double.parseDouble(o.get(str).toString());
                    }
                    return 0.0d;
                }).sum()).doubleValue()));
            }
        }
        return bigDecimal.toString();
    }

    public String compute(List<HashAdapter> list, Object obj, String field) {
        List<String> m813g = RegexMatches.m813g(field);
        BigDecimal bigDecimal = new BigDecimal("0");
        HashAdapter hashAdapter = (HashAdapter) obj;
        if (OkConvertUtils.isNotEmpty(m813g)) {
            List<String> m813g2 = RegexMatches.m813g(field);
            HashMap hashMap = new HashMap(5);
            if (OkConvertUtils.isNotEmpty(m813g2)) {
                Iterator<String> it = m813g2.iterator();
                while (it.hasNext()) {
                    String replace = it.next().replace("(", JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                    Object obj2 = hashAdapter.get(replace);
                    if (OkConvertUtils.isNotEmpty(obj2)) {
                        hashMap.put(replace, new BigDecimal(obj2.toString()));
                    } else {
                        hashMap.put(replace, 0);
                    }
                }
            }
            try {
                Object execute = AviatorEvaluator.execute(field, hashMap);
                if (OkConvertUtils.isNotEmpty(execute)) {
                    bigDecimal = new BigDecimal(execute.toString());
                } else {
                    return JmConst.STRING_EMPTY;
                }
            } catch (Exception e) {
                log.error(e.getMessage(), e);
                String message = e.getMessage();
                if (StringUtils.isNotBlank(message)) {
                    if (message.contains("Division undefined") || message.contains("Division by zero")) {
                        return "0";
                    }
                    return JmConst.STRING_EMPTY;
                }
                return JmConst.STRING_EMPTY;
            }
        }
        return bigDecimal.toPlainString();
    }

    public String average(List<HashAdapter> list, Object obj, String field) {
        return Double.valueOf(list.stream().mapToDouble(o -> {
            return Double.parseDouble(o.get(field).toString());
        }).average().getAsDouble()).toString();
    }
}
