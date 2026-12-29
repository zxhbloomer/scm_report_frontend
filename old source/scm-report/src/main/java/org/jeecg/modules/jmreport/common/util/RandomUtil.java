package org.jeecg.modules.jmreport.common.util;

import java.util.UUID;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: RandomUtil.java */
/* renamed from: org.jeecg.modules.jmreport.common.util.k */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/k.class */
public class RandomUtil {

    /* compiled from: RandomUtil.java */
    /* renamed from: org.jeecg.modules.jmreport.common.util.k$a */
    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/k$a.class */
    private static class RandomUtilHolder {

        /* renamed from: a */
        private static RandomUtil instance = new RandomUtil();

        private RandomUtilHolder() {
        }
    }

    private RandomUtil() {
    }

    public static RandomUtil getInstance() {
        return RandomUtilHolder.instance;
    }

    /* renamed from: a */
    public String generateRandomString(int i) {
        return generateRandomStringWithType(Integer.valueOf(i), null);
    }

    /* renamed from: a */
    public String generateRandomStringWithType(Integer num, Integer num2) {
        if (null == num) {
            throw new RuntimeException("length can not be null");
        }
        char[] cArr = new char[num.intValue()];
        int i = 0;
        Integer num3 = num2;
        while (i < num.intValue()) {
            if (null == num2) {
                num3 = Integer.valueOf((int) (Math.random() * 3.0d));
            }
            if (num3.intValue() == 0) {
                cArr[i] = (char) (65.0d + (Math.random() * 26.0d));
            } else if (num3.intValue() == 1) {
                cArr[i] = (char) (97.0d + (Math.random() * 26.0d));
            } else if (num3.intValue() == 2) {
                cArr[i] = (char) (48.0d + (Math.random() * 10.0d));
            } else {
                num2 = null;
            }
            i++;
        }
        return new String(cArr);
    }

    /* renamed from: a */
    public String generateUUIDWithoutHyphens() {
        return UUID.randomUUID().toString().replaceAll("-", JmConst.STRING_EMPTY);
    }

    /* renamed from: b */
    public String generateUUID() {
        return UUID.randomUUID().toString();
    }
}
