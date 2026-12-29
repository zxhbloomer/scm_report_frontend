package org.jeecg.modules.jmreport.desreport.util;

import java.math.BigDecimal;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: CnMoneyUtils.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/a.class */
public class CnMoneyUtils {

    /* renamed from: a */
    private static final String CURRENCY_UNITS = "万仟佰拾亿仟佰拾万仟佰拾元角分";

    /* renamed from: b */
    private static final String CHINESE_DIGITS = "零壹贰叁肆伍陆柒捌玖";

    /* renamed from: a */
    public static String convertToChineseCurrency(String str) {
        boolean z = false;
        if (Pattern.compile("^-([0-9]\\d*.*\\d*)$").matcher(str).matches()) {
            str = str.replace("-", JmConst.STRING_EMPTY);
            z = true;
        }
        long longValue = new BigDecimal(str).multiply(new BigDecimal(100)).longValue();
        if (longValue == 0) {
            return "零元整";
        }
        String str2 = longValue + JmConst.STRING_EMPTY;
        int i = 0;
        int length = CURRENCY_UNITS.length() - str2.length();
        StringBuilder sb = new StringBuilder();
        boolean z2 = false;
        while (i < str2.length()) {
            char charAt = str2.charAt(i);
            if (charAt == '0') {
                z2 = true;
                if (CURRENCY_UNITS.charAt(length) == 20159 || CURRENCY_UNITS.charAt(length) == 19975 || CURRENCY_UNITS.charAt(length) == 20803) {
                    sb.append(CURRENCY_UNITS.charAt(length));
                    z2 = false;
                }
            } else {
                if (z2) {
                    sb.append("零");
                    z2 = false;
                }
                sb.append(CHINESE_DIGITS.charAt(charAt - '0')).append(CURRENCY_UNITS.charAt(length));
            }
            i++;
            length++;
        }
        String sb2 = sb.toString();
        if (!sb2.endsWith(JmConst.CHINESE_MINUTE)) {
            sb2 = sb2 + "整";
        }
        String replaceAll = sb2.replaceAll("亿万", "亿");
        if (z) {
            replaceAll = "负" + replaceAll;
        }
        return replaceAll;
    }
}
