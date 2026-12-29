package org.jeecg.modules.jmreport.desreport.util;

import java.math.BigInteger;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.spec.SecretKeySpec;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;

/* compiled from: MachineEncodeUtil.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.j */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/j.class */
public class MachineEncodeUtil {
    /* renamed from: a */
    public static String m1217a(byte[] bArr, int i) {
        return new BigInteger(1, bArr).toString(i);
    }

    /* renamed from: a */
    public static String m1218a(byte[] bArr) {
        return Base64.getEncoder().encodeToString(bArr);
    }

    /* renamed from: a */
    public static byte[] m1219a(String str) throws Exception {
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        return Base64.getDecoder().decode(str);
    }

    /* renamed from: b */
    public static byte[] m1220b(byte[] bArr) throws Exception {
        MessageDigest messageDigest = MessageDigest.getInstance("MD5");
        messageDigest.update(bArr);
        return messageDigest.digest();
    }

    /* renamed from: b */
    public static byte[] m1221b(String str) throws Exception {
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        return m1220b(str.getBytes());
    }

    /* renamed from: c */
    public static String m1222c(String str) throws Exception {
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        return m1218a(m1221b(str));
    }

    /* renamed from: a */
    public static byte[] m1223a(String str, String str2) throws Exception {
        KeyGenerator keyGenerator = KeyGenerator.getInstance("AES");
        SecureRandom secureRandom = SecureRandom.getInstance("SHA1PRNG");
        secureRandom.setSeed(str2.getBytes());
        keyGenerator.init(128, secureRandom);
        Cipher cipher = Cipher.getInstance("AES");
        cipher.init(1, new SecretKeySpec(keyGenerator.generateKey().getEncoded(), "AES"));
        return cipher.doFinal(str.getBytes("utf-8"));
    }

    /* renamed from: b */
    public static String m1224b(String str, String str2) throws Exception {
        return m1218a(m1223a(str, str2));
    }

    /* renamed from: a */
    public static String m1225a(byte[] bArr, String str) throws Exception {
        KeyGenerator keyGenerator = KeyGenerator.getInstance("AES");
        SecureRandom secureRandom = SecureRandom.getInstance("SHA1PRNG");
        secureRandom.setSeed(str.getBytes());
        keyGenerator.init(128, secureRandom);
        Cipher cipher = Cipher.getInstance("AES");
        cipher.init(2, new SecretKeySpec(keyGenerator.generateKey().getEncoded(), "AES"));
        return new String(cipher.doFinal(bArr));
    }

    /* renamed from: c */
    public static String m1226c(String str, String str2) throws Exception {
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        return m1225a(m1219a(str), str2);
    }

    /* renamed from: d */
    public static String m1227d(String str, String str2) {
        try {
            if (OkConvertUtils.isEmpty(str)) {
                return null;
            }
            return m1225a(m1219a(str), str2);
        } catch (Exception e) {
            return "CC ERROR";
        }
    }
}
