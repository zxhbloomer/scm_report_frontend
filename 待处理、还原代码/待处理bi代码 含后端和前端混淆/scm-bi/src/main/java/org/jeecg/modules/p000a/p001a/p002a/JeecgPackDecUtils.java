package org.jeecg.modules.p000a.p001a.p002a;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.net.URL;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.nio.file.Paths;
import java.security.Key;
import java.security.KeyFactory;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.spec.PKCS8EncodedKeySpec;
import java.security.spec.X509EncodedKeySpec;
import java.util.Objects;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.crypto.Cipher;
import javax.crypto.spec.SecretKeySpec;
import org.apache.commons.codec.binary.Base64;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.jeecg.modules.drag.p003a.SymbolConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;

/* compiled from: JeecgPackDecUtils.java */
/* renamed from: org.jeecg.modules.a.a.a.c */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/a/a/a/c.class */
public class JeecgPackDecUtils {

    /* renamed from: b */
    private static final Log log = LogFactory.getLog(JeecgPackDecUtils.class);

    /** Base64编码的路径前缀 */
    /* renamed from: a */
    public static String base64EncodedPathPrefix;

    /** RSA块大小 */
    /* renamed from: c */
    private static final int rsaBlockSize = 128;

    static {
        base64EncodedPathPrefix = "L01FVEEtSU5GLy50ZW1wbGF0ZXMv";
        base64EncodedPathPrefix = new String(Base64.decodeBase64(base64EncodedPathPrefix));
    }

    /**
     * 解密字符串
     * @param str
     * @param str2
     * @return
     */
    /* renamed from: a */
    public static String decodeAndInclude(String str, String str2) {
        String str3 = new String(decryptData(hashString(normalizePath(str)), loadResourceData(str2)), StandardCharsets.UTF_8);
        System.out.println("------------------start-------------------");
        System.out.println("文件名："+str);
        System.out.println("文件内容["+(hashString(normalizePath(str)))+"]:"+str3);
        System.out.println("------------------end-------------------");
        if (!str3.isEmpty()) {
            String substring = str.substring(0, str.lastIndexOf("/") + 1);
            Pattern compile = Pattern.compile("<#include\\s+\"(.*)\"\\s*/*>");
            Matcher matcher = compile.matcher(str3);
            while (matcher.find()) {
                String group = matcher.group(1);
                if (null != group && !group.isEmpty()) {
                    if (group.startsWith("./")) {
                        group = substring + group.substring(2);
                    } else if (!group.startsWith("/")) {
                        group = substring + group;
                    }
                    str3 = matcher.replaceFirst(Matcher.quoteReplacement(decodeAndInclude(group, str2)));
                    matcher = compile.matcher(str3);
                }
            }
        }
        return str3;
    }

    /**
     * 规范化路径
     * @param str
     * @return
     */
    /* renamed from: a */
    public static String normalizePath(String str) {
        return Paths.get(str.substring(0, str.lastIndexOf(SymbolConstant.f189a)), new String[0]).normalize().toString().replace(File.separator, SymbolConstant.f189a);
    }

    /**
     * 解密数据
     * @param str
     * @param bArr
     * @return
     */
    /* renamed from: a */
    public static byte[] decryptData(String str, byte[] bArr) {
        byte[] m8b = loadResourceData(str);
        if (null == m8b || m8b.length == 0) {
            return OnlDragConstant.f114v.getBytes();
        }
        try {
            return decryptWithPublicKey(m8b, bArr);
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return OnlDragConstant.f114v.getBytes();
        }
    }

    /**
     * 加载资源数据
     * @param str
     * @return
     */
    /* renamed from: b */
    public static byte[] loadResourceData(String str) {
        InputStream resourceAsStream;
        byte[] bArr = null;
        String path = ((URL) Objects.requireNonNull(JeecgPackDecUtils.class.getResource(base64EncodedPathPrefix + str))).getPath();
        if (path.contains("jar!")) {
            if ((path.trim().startsWith("file:") || path.trim().startsWith("nested:")) && null != (resourceAsStream = JeecgPackDecUtils.class.getResourceAsStream(base64EncodedPathPrefix + str))) {
                try {
                    bArr = JeecgPackIoUtils.readInputStream(resourceAsStream);
                } catch (IOException e) {
                    log.error(e.getMessage(), e);
                }
            }
        } else {
            bArr = JeecgPackIoUtils.readFile(new File(path));
        }
        return bArr;
    }

    /**
     * 使用密钥解密
     * @param bArr
     * @param cArr
     * @return
     */
    /* JADX WARN: Type inference failed for: r0v21, types: [char[], char[][]] */
    /* renamed from: a */
    public static byte[] decryptWithKey(byte[] bArr, char[] cArr) {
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
            // 合并 cArr 和 sb.toString().toCharArray() 为一个一维数组
            char[] combinedArray = new char[cArr.length + sb.length()];
            System.arraycopy(cArr, 0, combinedArray, 0, cArr.length);
            System.arraycopy(sb.toString().toCharArray(), 0, combinedArray, cArr.length, sb.length());
            cArr = concatenateCharArrays(combinedArray); // 调用 m10a 方法
        }
        byte[] bArr2 = null;
        try {
            SecretKeySpec secretKeySpec = new SecretKeySpec(JeecgPackIoUtils.charArrayToByteArray(cArr), "AES");
            Cipher cipher = Cipher.getInstance("AES/ECB/PKCS5Padding");
            cipher.init(2, secretKeySpec);
            bArr2 = cipher.doFinal(bArr);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return bArr2;
    }

    /**
     * 连接字符数组
     * @param cArr
     * @return
     */
    /* renamed from: a */
    public static char[] concatenateCharArrays(char[]... cArr) {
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
     * 使用私钥解密
     * @param bArr
     * @param bArr2
     * @return
     * @throws Exception
     */
    /* renamed from: a */
    public static byte[] decryptWithPrivateKey(byte[] bArr, byte[] bArr2) throws Exception {
        PKCS8EncodedKeySpec pKCS8EncodedKeySpec = new PKCS8EncodedKeySpec(bArr2);
        KeyFactory keyFactory = KeyFactory.getInstance("RSA");
        return performDecryption(bArr, keyFactory, keyFactory.generatePrivate(pKCS8EncodedKeySpec));
    }

    /**
     * 使用公钥解密
     * @param bArr
     * @param bArr2
     * @return
     * @throws Exception
     */
    /* renamed from: b */
    public static byte[] decryptWithPublicKey(byte[] bArr, byte[] bArr2) throws Exception {
        KeyFactory keyFactory = KeyFactory.getInstance("RSA");
        return performDecryption(bArr, keyFactory, keyFactory.generatePublic(new X509EncodedKeySpec(bArr2)));
    }

    /**
     * 执行解密
     * @param bArr
     * @param keyFactory
     * @param key
     * @return
     * @throws Exception
     */
    /* renamed from: a */
    private static byte[] performDecryption(byte[] bArr, KeyFactory keyFactory, Key key) throws Exception {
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
                        if (length - i > rsaBlockSize) {
                            doFinal = cipher.doFinal(bArr, i, rsaBlockSize);
                        } else {
                            doFinal = cipher.doFinal(bArr, i, length - i);
                        }
                        byteArrayOutputStream.write(doFinal);
                        i2++;
                        i = i2 * rsaBlockSize;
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

    /**
     * 哈希字符串
     * @param str
     * @return
     */
    /* renamed from: c */
    public static String hashString(String str) {
        return hashStringWithCharset(str, Charset.defaultCharset());
    }

    /**
     * 使用字符集哈希字符串
     * @param str
     * @param charset
     * @return
     */
    /* renamed from: a */
    private static String hashStringWithCharset(String str, Charset charset) {
        try {
            MessageDigest messageDigest = MessageDigest.getInstance("MD5");
            messageDigest.update(str.getBytes(charset));
            byte[] digest = messageDigest.digest();
            char[] cArr = {'0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'};
            char[] cArr2 = new char[32];
            int i = 0;
            for (int i2 = 0; i2 < 16; i2++) {
                byte b = digest[i2];
                int i3 = i;
                int i4 = i + 1;
                cArr2[i3] = cArr[(b >>> 4) & 15];
                i = i4 + 1;
                cArr2[i4] = cArr[b & 15];
            }
            return new String(cArr2);
        } catch (NoSuchAlgorithmException e) {
            log.error(e.getMessage(), e);
            throw new RuntimeException(e.getMessage());
        }
    }
}
