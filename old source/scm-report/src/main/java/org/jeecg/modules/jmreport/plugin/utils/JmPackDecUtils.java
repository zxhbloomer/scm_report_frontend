package org.jeecg.modules.jmreport.plugin.utils;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.security.KeyFactory;
import java.security.spec.PKCS8EncodedKeySpec;
import java.security.spec.X509EncodedKeySpec;
import java.util.Objects;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.crypto.Cipher;
import javax.crypto.spec.SecretKeySpec;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: JmPackDecUtils.java */
/* renamed from: org.jeecg.modules.jmreport.plugin.utils.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/plugin/utils/a.class */
public class JmPackDecUtils {

    /* renamed from: c */
    private static final Log LOG = LogFactory.getLog(JmPackDecUtils.class);

    /* renamed from: a */
    public static String BASE64_PATH_PREFIX;

    /* renamed from: b */
    public static String TEMPLATE_PATH_BASE64;

    /* renamed from: d */
    private static final int RSA_BLOCK_SIZE = 128;

    static {
//        BASE64_PATH_PREFIX = "L01FVEEtSU5GLy50ZW1wbGF0ZXMv";
//        TEMPLATE_PATH_BASE64 = "am1yZXBvcnQuZGVzcmVwb3J0LnBhc3NfcGVt";
//        BASE64_PATH_PREFIX = new String(Base64.decodeBase64(BASE64_PATH_PREFIX));
//        TEMPLATE_PATH_BASE64 = new String(Base64.decodeBase64(TEMPLATE_PATH_BASE64));
        BASE64_PATH_PREFIX = "/ftl/";
        TEMPLATE_PATH_BASE64 = "jmreport.desreport.pass_pem";
    }

    /* renamed from: a */
    public static String parseTemplateContent(String str) {
        String str2 = new String(decryptTemplate(str.substring(0, str.lastIndexOf(JmConst.DIAN)).replace("/", JmConst.DIAN), loadResourceAsBytes(TEMPLATE_PATH_BASE64)), StandardCharsets.UTF_8);
        if (!str2.isEmpty()) {
            String substring = str.substring(0, str.lastIndexOf("/") + 1);
            Pattern compile = Pattern.compile("<#include\\s+\"(.*)\"\\s*/*>");
            Matcher matcher = compile.matcher(str2);
            while (matcher.find()) {
                String group = matcher.group(1);
                if (null != group && !group.isEmpty()) {
                    if (group.startsWith("./")) {
                        group = substring + group.substring(2);
                    } else if (!group.startsWith("/")) {
                        group = substring + group;
                    }
                    str2 = matcher.replaceFirst(Matcher.quoteReplacement(parseTemplateContent(group)));
                    matcher = compile.matcher(str2);
                }
            }
        }
        return str2;
    }

    /**
     * 对模板进行解密操作
     * @param str
     * @param bArr
     * @return
     */
    /* renamed from: a */
    public static byte[] decryptTemplate(String str, byte[] bArr) {
        byte[] resourceAsBytes = loadResourceAsBytes(str);
        if (null == resourceAsBytes || resourceAsBytes.length == 0) {
            return JmConst.STRING_EMPTY.getBytes();
        }
        try {
            return decryptWithPublicKey(resourceAsBytes, bArr);
        } catch (Exception e) {
            LOG.error(e.getMessage(), e);
            return JmConst.STRING_EMPTY.getBytes();
        }
    }

    /**
     * 从路径加载资源文件并转换为字节数组
     * @param str
     * @return
     */
    /* renamed from: b */
    public static byte[] loadResourceAsBytes(String str) {
        InputStream resourceAsStream;
        byte[] bArr = null;
        String path = ((URL) Objects.requireNonNull(JmPackDecUtils.class.getResource(BASE64_PATH_PREFIX + str))).getPath();
        if (path.contains("jar!")) {
            if ((path.trim().startsWith("file:") || path.trim().startsWith("nested:")) && null != (resourceAsStream = JmPackDecUtils.class.getResourceAsStream(BASE64_PATH_PREFIX + str))) {
                try {
                    bArr = JmPackIoUtils.readInputStreamToBytes(resourceAsStream);
                } catch (IOException e) {
                    LOG.error(e.getMessage(), e);
                }
            }
        } else {
            bArr = JmPackIoUtils.readFileToBytes(new File(path));
        }
        return bArr;
    }

    /**
     * 使用 AES 算法进行解密
     * @param bArr
     * @param cArr
     * @return
     */
    /* JADX WARN: Type inference failed for: r0v21, types: [char[], char[][]] */
    /* renamed from: a */
    public static byte[] decryptAES(byte[] bArr, char[] cArr) {
        if (cArr == null) {
            throw new IllegalArgumentException("key is null");
        }
        int length = cArr.length % 16;
        if (length > 0) {
            int i = 16 - length;
            StringBuilder sb = new StringBuilder();
            for (int i2 = 0; i2 < i; i2++) {
                sb.append("0");
            }
//            cArr = m1500a((char[][]) new char[]{cArr, sb.toString().toCharArray()});
            char[][] combinedArray = new char[][]{cArr, sb.toString().toCharArray()};
            cArr = combineCharArrays(combinedArray);
        }
        byte[] bArr2 = null;
        try {
            SecretKeySpec secretKeySpec = new SecretKeySpec(JmPackIoUtils.charArrayToBytes(cArr), "AES");
            Cipher cipher = Cipher.getInstance("AES/ECB/PKCS5Padding");
            cipher.init(2, secretKeySpec);
            bArr2 = cipher.doFinal(bArr);
        } catch (Exception e) {
        }
        return bArr2;
    }

    /* renamed from: a */

    /**
     * 将多个字符数组进行组合
     * @param cArr
     * @return
     */
    public static char[] combineCharArrays(char[]... cArr) {
        int i = 0;
        for (char[] cArr2 : cArr) {
            i += cArr2.length;
        }
        char[] cArr3 = new char[i];
        int i2 = 0;
        for (char[] cArr4 : cArr) {
            System.arraycopy(cArr4, 0, cArr3, i2, cArr4.length);
            i2 += cArr4.length;
        }
        return cArr3;
    }


    /**
     * 使用私钥通过 RSA 算法解密
     * @param bArr
     * @param bArr2
     * @return
     * @throws Exception
     */
    /* renamed from: a */
    public static byte[] decryptRSAWithPrivateKey(byte[] bArr, byte[] bArr2) throws Exception {
        PKCS8EncodedKeySpec pKCS8EncodedKeySpec = new PKCS8EncodedKeySpec(bArr2);
        KeyFactory keyFactory = KeyFactory.getInstance("RSA");
        return decryptWithKey(bArr, keyFactory, keyFactory.generatePrivate(pKCS8EncodedKeySpec));
    }

    /**
     * 使用公钥通过 RSA 算法解密
     * @param bArr
     * @param bArr2
     * @return
     * @throws Exception
     */
    /* renamed from: b */
    public static byte[] decryptWithPublicKey(byte[] bArr, byte[] bArr2) throws Exception {
        KeyFactory keyFactory = KeyFactory.getInstance("RSA");
        return decryptWithKey(bArr, keyFactory, keyFactory.generatePublic(new X509EncodedKeySpec(bArr2)));
    }

    /* renamed from: a */
    public static byte[] decryptWithKey(byte[] bArr, KeyFactory keyFactory, Key key) throws Exception {
        byte[] doFinal;
        Cipher cipher = Cipher.getInstance(keyFactory.getAlgorithm());
        cipher.init(2, key);
        int length = bArr.length;
        try {
            ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
            Throwable th = null;
            int i = 0;
            int i2 = 0;
            while (length - i > 0) {
                try {
                    try {
                        if (length - i > RSA_BLOCK_SIZE) {
                            doFinal = cipher.doFinal(bArr, i, RSA_BLOCK_SIZE);
                        } else {
                            doFinal = cipher.doFinal(bArr, i, length - i);
                        }
                        byteArrayOutputStream.write(doFinal);
                        i2++;
                        i = i2 * RSA_BLOCK_SIZE;
                    } finally {
                    }
                } finally {
                }
            }
            byte[] byteArray = byteArrayOutputStream.toByteArray();
            if (byteArrayOutputStream != null) {
                if (0 != 0) {
                    try {
                        byteArrayOutputStream.close();
                    } catch (Throwable th2) {
                        th.addSuppressed(th2);
                    }
                } else {
                    byteArrayOutputStream.close();
                }
            }
            return byteArray;
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }
}
