package org.jeecg.modules.jmreport.common.util;

import java.math.BigInteger;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.spec.SecretKeySpec;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: EncryptionUtil.java */
/* renamed from: org.jeecg.modules.jmreport.common.util.g */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/g.class */
public class EncryptionUtil {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(EncryptionUtil.class);

    /* renamed from: b */
    private static final String[] HEX_CHARS = {"0", "1", "2", "3", "4", JmConst.REPORT_DB_FILES, JmConst.REPORT_DB_SLG_FILES, "7", "8", "9", "a", "b", "c", JmConst.DD_DAY, "e", "f"};

    /* renamed from: a */
    public static String convertBytesToBase(byte[] bArr, int i) {
        return new BigInteger(1, bArr).toString(i);
    }

    /* renamed from: a */
    public static String encodeBase64(byte[] bArr) {
        return Base64.getEncoder().encodeToString(bArr);
    }

    /* renamed from: a */
    public static byte[] decodeBase64(String str) throws Exception {
        if (str == null || JmConst.STRING_EMPTY.equals(str)) {
            return null;
        }
        return Base64.getDecoder().decode(str);
    }

    /* renamed from: b */
    public static byte[] md5Hash(byte[] bArr) throws Exception {
        MessageDigest messageDigest = MessageDigest.getInstance("MD5");
        messageDigest.update(bArr);
        return messageDigest.digest();
    }

    /* renamed from: b */
    public static byte[] md5HashString(String str) throws Exception {
        if (str == null || JmConst.STRING_EMPTY.equals(str)) {
            return null;
        }
        return md5Hash(str.getBytes());
    }

    /* renamed from: c */
    public static String md5AndEncodeBase64(String str) throws Exception {
        if (str == null || JmConst.STRING_EMPTY.equals(str)) {
            return null;
        }
        return encodeBase64(md5HashString(str));
    }

    /* renamed from: a */
    public static byte[] encryptAES(String str, String str2) throws Exception {
        KeyGenerator keyGenerator = KeyGenerator.getInstance("AES");
        SecureRandom secureRandom = SecureRandom.getInstance("SHA1PRNG");
        secureRandom.setSeed(str2.getBytes());
        keyGenerator.init(128, secureRandom);
        Cipher cipher = Cipher.getInstance("AES");
        cipher.init(1, new SecretKeySpec(keyGenerator.generateKey().getEncoded(), "AES"));
        return cipher.doFinal(str.getBytes("utf-8"));
    }

    /* renamed from: b */
    public static String encryptAndEncodeBase64(String str, String str2) throws Exception {
        return encodeBase64(encryptAES(str, str2));
    }

    /* renamed from: a */
    public static String decryptAES(byte[] bArr, String str) throws Exception {
        KeyGenerator keyGenerator = KeyGenerator.getInstance("AES");
        SecureRandom secureRandom = SecureRandom.getInstance("SHA1PRNG");
        secureRandom.setSeed(str.getBytes());
        keyGenerator.init(128, secureRandom);
        Cipher cipher = Cipher.getInstance("AES");
        cipher.init(2, new SecretKeySpec(keyGenerator.generateKey().getEncoded(), "AES"));
        return new String(cipher.doFinal(bArr));
    }

    /* renamed from: c */
    public static String decryptBase64EncodedAES(String str, String str2) throws Exception {
        if (str == null || JmConst.STRING_EMPTY.equals(str)) {
            return null;
        }
        return decryptAES(decodeBase64(str), str2);
    }

    /* renamed from: d */
    public static String decryptOrReturnError(String str, String str2) throws Exception {
        String m282a;
        String str3 = "CC ERROR";
        if (str != null) {
            if (!JmConst.STRING_EMPTY.equals(str)) {
                m282a = decryptAES(decodeBase64ToBytes(str), str2);
                str3 = m282a;
                return str3;
            }
        }
        m282a = null;
        str3 = m282a;
        return str3;
    }

    /* renamed from: d */
    public static byte[] decodeBase64ToBytes(String str) throws Exception {
        if (str == null || JmConst.STRING_EMPTY.equals(str)) {
            return null;
        }
        return Base64.getDecoder().decode(str);
    }

    /* renamed from: e */
    public static String encryptPassword(String str) {
        try {
            if (StringUtils.isNotBlank(str)) {
                str = JmConst.PASSWORD_PRE_NEW + encryptAndEncodeBase64(str, JmConst.SECRET_KEY);
            }
        } catch (Exception e) {
            log.error(e.getMessage(), e);
        }
        return str;
    }

    /* renamed from: f */
    public static String decryptPassword(String str) {
        try {
            if (StringUtils.isNotBlank(str) && str.startsWith(JmConst.PASSWORD_PRE_NEW)) {
                str = decryptBase64EncodedAES(str.replace(JmConst.PASSWORD_PRE_NEW, JmConst.STRING_EMPTY), JmConst.SECRET_KEY);
            }
        } catch (Exception e) {
            log.error(e.getMessage(), e);
        }
        return str;
    }

    /* renamed from: g */
    public static String hashMD5ToHex(String str) throws Exception {
        return bytesToHexString(md5HashString(str));
    }

    /* renamed from: c */
    public static String bytesToHexString(byte[] bArr) {
        StringBuffer stringBuffer = new StringBuffer();
        for (byte b : bArr) {
            stringBuffer.append(byteToHex(b));
        }
        return stringBuffer.toString();
    }

    /* renamed from: a */
    private static String byteToHex(byte b) {
        int i = b;
        if (i < 0) {
            i += 256;
        }
        return HEX_CHARS[i / 16] + HEX_CHARS[i % 16];
    }

    /* renamed from: h */
    public static boolean isValidBase64(String str) {
        if (str == null || str.length() % 4 != 0 || !str.matches("^[A-Za-z0-9+/]+={0,2}$")) {
            return false;
        }
        try {
            return new String(Base64.getDecoder().decode(str), StandardCharsets.US_ASCII).chars().allMatch(i -> {
                return i >= 0 && i <= 127;
            });
        } catch (IllegalArgumentException e) {
            return false;
        }
    }
}
