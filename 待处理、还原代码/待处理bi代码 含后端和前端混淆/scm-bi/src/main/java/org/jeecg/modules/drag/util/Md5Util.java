package org.jeecg.modules.drag.util;

import java.security.MessageDigest;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;

/* compiled from: Md5Util.java */
/* renamed from: org.jeecg.modules.drag.util.g */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/g.class */
public class Md5Util {

    /* renamed from: a */
    private static final String[] f376a = {"0", "1", OnlDragConstant.NUMBER_2, "3", "4", "5", "6", CommonConstant.f29x, "8", "9", "a", "b", "c", "d", "e", "f"};

    /* renamed from: a */
    public static String m428a(byte[] bArr) {
        StringBuffer stringBuffer = new StringBuffer();
        for (byte b : bArr) {
            stringBuffer.append(m429a(b));
        }
        return stringBuffer.toString();
    }

    /* renamed from: a */
    private static String m429a(byte b) {
        int i = b;
        if (i < 0) {
            i += 256;
        }
        return f376a[i / 16] + f376a[i % 16];
    }

    /* renamed from: a */
    public static String m430a(String str, String str2) {
        String str3 = null;
        try {
            String str4 = new String(str);
            MessageDigest messageDigest = MessageDigest.getInstance("MD5");
            if (str2 == null || OnlDragConstant.f114v.equals(str2)) {
                str3 = m428a(messageDigest.digest(str4.getBytes()));
            } else {
                str3 = m428a(messageDigest.digest(str4.getBytes(str2)));
            }
        } catch (Exception e) {
        }
        return str3;
    }
}
