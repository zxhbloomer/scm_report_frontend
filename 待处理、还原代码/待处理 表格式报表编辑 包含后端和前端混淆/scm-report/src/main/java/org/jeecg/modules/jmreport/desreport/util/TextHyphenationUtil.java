package org.jeecg.modules.jmreport.desreport.util;

import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.apache.commons.lang3.ArrayUtils;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: TextHyphenationUtil.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.t */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/t.class */
public class TextHyphenationUtil {

    /* renamed from: b */
    private static final int f715b = 10;

    /* renamed from: c */
    private static final int f716c = 5;

    /* renamed from: d */
    private static final int f717d = 5;

    /* renamed from: e */
    private static final int f718e = 7;

    /* renamed from: f */
    private static final char[] f719f = {65306, 12298, 12299, 65311, 65288, 65289, 65281, 12305, 12304, 12290, 65292, 12289};

    /* renamed from: a */
    public static final Pattern f720a = Pattern.compile("[ _`~!@#$%^&*()+=|{}':;',\\[\\].<>/?~！@#￥%……&*——+|{}’]|\n");

    /* renamed from: a */
    public static int m1321a(char c) {
        boolean contains = ArrayUtils.contains(f719f, c);
        Matcher matcher = f720a.matcher(String.valueOf(c));
        if (contains) {
            return 17;
        }
        if (5 == c || matcher.find()) {
            return 7;
        }
        if (c / 128 == 0) {
            return 5;
        }
        return 10;
    }

    /* renamed from: a */
    public static String m1322a(String str, int i) {
        if (str == null || JmConst.STRING_EMPTY.equals(str) || i < 1) {
            return str;
        }
        int i2 = 0;
        StringBuilder sb = new StringBuilder();
        for (int i3 = 0; i3 < str.length(); i3++) {
            char charAt = str.charAt(i3);
            sb.append(charAt);
            i2 += m1321a(charAt);
            if (i2 == i) {
                return sb.toString();
            }
            if (i2 > i) {
                String sb2 = sb.toString();
                return sb2.substring(0, sb2.length() - 1);
            }
        }
        return str;
    }

    /* renamed from: a */
    public static String m1323a(String str) {
        if (str.contains("-")) {
            str = str.replaceAll("-", CommonConstant.UNDERSCORE);
        }
        if (str.contains("#")) {
            str = str.replaceAll("#", "__");
        }
        return str;
    }
}
