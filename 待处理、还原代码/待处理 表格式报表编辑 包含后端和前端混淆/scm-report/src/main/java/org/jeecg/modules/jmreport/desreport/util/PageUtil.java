package org.jeecg.modules.jmreport.desreport.util;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: PageUtil.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.m */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/m.class */
public class PageUtil {
    /* renamed from: a */
    public static Map<String, Object> m1268a(List list, Integer num, Integer num2) {
        Integer valueOf;
        int intValue;
        int intValue2;
        if (list == null || list.size() == 0) {
            return null;
        }
        Integer valueOf2 = Integer.valueOf(list.size());
        if (valueOf2.intValue() % num2.intValue() == 0) {
            valueOf = Integer.valueOf(valueOf2.intValue() / num2.intValue());
        } else {
            valueOf = Integer.valueOf((valueOf2.intValue() / num2.intValue()) + 1);
        }
        if (!num.equals(valueOf)) {
            intValue = (num.intValue() - 1) * num2.intValue();
            intValue2 = intValue + num2.intValue();
        } else {
            intValue = (num.intValue() - 1) * num2.intValue();
            intValue2 = valueOf2.intValue();
        }
        List subList = list.subList(intValue, intValue2);
        HashMap hashMap = new HashMap(5);
        hashMap.put(JmConst.JSON_TOTAL, valueOf2);
        hashMap.put("pageList", subList);
        return hashMap;
    }
}
