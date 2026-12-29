package org.jeecg.modules.jmreport.common.util;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.DESKeySpec;
import javax.crypto.spec.IvParameterSpec;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: DesUtils.java */
/* renamed from: org.jeecg.modules.jmreport.common.util.f */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/f.class */
public class DesUtils {

    /* renamed from: a */
    public static final String DES_CIPHER_ALGORITHM = "DES/CBC/PKCS5Padding";

    /* renamed from: d */
    public static String ivParameter;

    /* renamed from: f */
    private static final Logger log = LoggerFactory.getLogger(DesUtils.class);

    /* renamed from: b */
    public static String secretKey = JmConst.SECRET_KEY;

    /* renamed from: c */
    public static String encryptionSalt = "jZ0F9RTa5Y4NDZ95C4n38SuddBgtSw05";

    /* renamed from: e */
    public static String timestampSeed = "1559383106";

    /* renamed from: g */
    private static String cachedBaseUrl = null;

    /**
     * 使用 DES 加密
     * @param str
     * @param str2
     * @return
     */
    /* renamed from: a */
    public static String encryptWithDES(String str, String str2) {
        try {
            return encryptWithDESBytes(str, str2.getBytes());
        } catch (Exception e) {
            e.printStackTrace();
            return JmConst.STRING_EMPTY;
        }
    }

    /* renamed from: a */
    public static String encryptWithDESWithIV(String str, String str2, String str3) throws Exception {
        return encryptWithDESBytesWithIV(str, str2.getBytes(), str3);
    }

    /**
     * 使用 DES 加密字节数组
     * @param str
     * @param bArr
     * @return
     * @throws Exception
     */
    /* renamed from: a */
    public static String encryptWithDESBytes(String str, byte[] bArr) throws Exception {
        try {
            SecretKey generateSecret = SecretKeyFactory.getInstance("DES").generateSecret(new DESKeySpec(str.getBytes()));
            Cipher cipher = Cipher.getInstance(DES_CIPHER_ALGORITHM);
            cipher.init(1, generateSecret, new IvParameterSpec(ivParameter.getBytes()));
            return Base64.getEncoder().encodeToString(cipher.doFinal(bArr));
        } catch (Exception e) {
            throw new Exception(e);
        }
    }

    /**
     * 使用 DES 和 IV 加密字节数组
     * @param str
     * @param bArr
     * @param str2
     * @return
     * @throws Exception
     */
    /* renamed from: a */
    public static String encryptWithDESBytesWithIV(String str, byte[] bArr, String str2) throws Exception {
        try {
            SecretKey generateSecret = SecretKeyFactory.getInstance("DES").generateSecret(new DESKeySpec(str.getBytes()));
            Cipher cipher = Cipher.getInstance(DES_CIPHER_ALGORITHM);
            cipher.init(1, generateSecret, new IvParameterSpec(str2.getBytes()));
            return Base64.getEncoder().encodeToString(cipher.doFinal(bArr));
        } catch (Exception e) {
            throw new Exception(e);
        }
    }

    /* renamed from: b */
    public static byte[] decryptWithDES(String str, byte[] bArr) {
        byte[] bArr2 = null;
        try {
            SecretKey generateSecret = SecretKeyFactory.getInstance("DES").generateSecret(new DESKeySpec(str.getBytes()));
            Cipher cipher = Cipher.getInstance(DES_CIPHER_ALGORITHM);
            cipher.init(2, generateSecret, new IvParameterSpec(ivParameter.getBytes()));
            bArr2 = cipher.doFinal(bArr);
        } catch (Exception e) {
            log.error("--DesUtils.decode异常--", e.getMessage());
        }
        return bArr2;
    }

    /* renamed from: b */
    public static String decodeBase64WithDES(String str, String str2) throws Exception {
        byte[] m266b= null;
        String str3 = null;
        try {
            m266b = decryptWithDES(str, Base64.getDecoder().decode(str2));
        } catch (Exception e) {
            log.error(e.getMessage(), e);
        }
        if (OkConvertUtils.isEmpty(m266b)) {
            return JmConst.STRING_EMPTY;
        }
        str3 = new String(m266b);
        if (JmConst.STRING_EMPTY.equals(str3)) {
            throw new Exception();
        }
        return str3;
    }

    /* renamed from: a */
    public static String generateDESKey(String str) {
        return new StringBuffer(hashWithMD5(new StringBuffer(hashWithMD5(str, 1)).toString().substring(0, 8).toUpperCase() + secretKey, 1)).toString().substring(12, 20).toLowerCase();
    }

    /* renamed from: b */
    public static String generateEncryptionSalt(String str) {
        return new StringBuffer(hashWithMD5(new StringBuffer(hashWithMD5(str, 1)).substring(12, 20).toLowerCase() + encryptionSalt, 1)).substring(24, 32).toUpperCase();
    }

    /* renamed from: a */
    public static String hashWithMD5(String str, int i) {
        try {
            byte[] digest = MessageDigest.getInstance("md5").digest(str.getBytes());
            StringBuffer stringBuffer = new StringBuffer();
            for (byte b : digest) {
                String hexString = Integer.toHexString(b & 255);
                if (hexString.length() == 1) {
                    stringBuffer.append("0");
                }
                stringBuffer.append(hexString);
            }
            return stringBuffer.toString();
        } catch (NoSuchAlgorithmException e) {
            e.printStackTrace();
            return JmConst.STRING_EMPTY;
        }
    }

    /**
     * 使用时间戳加密
     * @param str
     * @return
     */
    /* renamed from: c */
    public static String encryptWithTimestamp(String str) {
        ivParameter = generateEncryptionSalt(timestampSeed);
        return encryptWithDES(generateDESKey(timestampSeed), str);
    }

    /**
     * 使用时间戳解密
     * @param str
     * @return
     * @throws Exception
     */
    /* renamed from: d */
    public static String decryptWithTimestamp(String str) throws Exception {
        ivParameter = generateEncryptionSalt(timestampSeed);
        return decodeBase64WithDES(generateDESKey(timestampSeed), str);
    }

    /**
     * 使用自定义盐值解密
     * @param str
     * @param str2
     * @return
     * @throws Exception
     */
    /* renamed from: c */
    public static String decryptWithCustomSalt(String str, String str2) throws Exception {
        ivParameter = generateEncryptionSalt(str2);
        return decodeBase64WithDES(generateDESKey(str2), str);
    }

    private static String getDomain() {
        HttpServletRequest httpServletRequest = JimuSpringContextUtils.getHttpServletRequest();
        StringBuffer requestURL = httpServletRequest.getRequestURL();
        String header = httpServletRequest.getHeader(CommonConstant.X_GATEWAY_BASE_PATH);
        if (OkConvertUtils.isNotEmpty(header)) {
            return header;
        }
        String stringBuffer = requestURL.delete(requestURL.length() - httpServletRequest.getRequestURI().length(), requestURL.length()).toString();
        String header2 = httpServletRequest.getHeader(CommonConstant.X_FORWARDED_SCHEME);
        if (header2 != null && !httpServletRequest.getScheme().equals(header2)) {
            stringBuffer = stringBuffer.replace(httpServletRequest.getScheme(), header2);
        }
        if (stringBuffer.endsWith(":-1")) {
            stringBuffer = stringBuffer.substring(0, stringBuffer.length() - 3);
        }
        return stringBuffer;
    }

    private static String getPath() {
        String property = JimuSpringContextUtils.getApplicationContext().getEnvironment().getProperty("server.servlet.context-path");
        if (null == property) {
            property = JmConst.STRING_EMPTY;
        }
        return property;
    }

    public static String getBaseUrl() {
        if (cachedBaseUrl == null) {
            cachedBaseUrl = getDomain() + getPath();
        }
        return cachedBaseUrl;
    }
}
