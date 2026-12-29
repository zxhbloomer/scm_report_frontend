package org.jeecg.modules.jmreport.desreport.util;

import java.io.UnsupportedEncodingException;
import java.security.KeyFactory;
import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.security.MessageDigest;
import java.security.PrivateKey;
import java.security.PublicKey;
import java.security.SecureRandom;
import java.security.Signature;
import java.security.spec.PKCS8EncodedKeySpec;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;
import javax.crypto.Cipher;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: MachineRsaUtil.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.k */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/k.class */
public class MachineRsaUtil {

    /* renamed from: a */
    private static final String f660a = "YFerfHcGuyXedCm3e8DyBWvoeFCyk1h9Z6wWGOdoZTYQyiFO6H1cYJSHMDE0NBwUpew7GoqwH72m3AqhVm5cbrIbqAlDa2FZh7Qr5t1OlcxbaKMkn+x9Ki4KRzqHVjapXIwaUXQojqZvPN4PoExx3L/26na7cjydBX0iOIAO8mw=";

    /* renamed from: b */
    private static final String f661b = "Kq7UG64QROq+0aypnXvWrmJZ24SM3m3hWAKb9cbewrDmAOtkzKEw2eS9kjn+N+5OGsSxOvnN70yuIBBDBReZxUrSUzw0B2DSAjqLK3V/uTqTU1T1tfWjYeNtPcn1+RjgSmdC9YUv0EK8fZOhNJfWUf6j6N1fVXIjkjD/fm/Ww30=";

    /* renamed from: c */
    private static final String f662c = "KRwcxkNJy6SohZ08dA47oLbMFqh8AhGhNFyyIBcIqjrqGU3ziTfS8m9mRq9jQEOrFVFQlDGAU/XMxK630FhOk6TgbN93fNH/KWQCl/Ci8WXWmfS3yb/RhJMfZ8g2ODi/vRZbbsWv6VgVn+sLewfN2uJGvHPHRqmdJQKg0eZ0/Gg=";

    /* renamed from: d */
    private static final String f663d = "FRX99fEhUaduyArgg7vlJUjzPogerz+FQ8OqSdf5TP3+zQFZIdUPjaK9NmyvGGgTylo4VvM/zjyYZf/635vGcfLs89h49axuyKzlmQ6dIDBXQ03ixlNxVytJEG8jJZzz4OgJzJXyxVpuBHf37uVxNUHyzjfKHHFRzVfGFTw557E=";

    /* renamed from: e */
    private static final String f664e = "i9/uJTvvNt5YYj7UQUc2KIYaYsIRTQFgLxIegadXuPfqzOi3HeQjxpGX7YA89DF+B3+VLLHr5mR6Ao9itRbokr0/AwsP9slQKcrrMUnOIMb62GR6SVVRCayyHHRP/gj9CKqKmal5H2e8LEqLj9BtYCNjW07lLuU/3fb1Cnws6Vc=";

    /* renamed from: f */
    private static final String f665f = "zm8KOEPvKUF2W3pMbGm32L5xBhqkTFDdAzz0TyN/S1fp4a9Qhb9m/IGVn0tOakqqBFz6G6nT4/uNu78PVgfTJTNdAUvvAfNSjRrEm6SHOHiVUUz8MCa8AGZ319rvytJqEaydnGcPuJuJCJOCiRqGlpYCeul8GUjDnHktYi2WcQdzKU2B2lKjKlRHArIB9Z2HZnqqkhuWSTlAIBPCD7xGYcWUBeHeO3ucEJ4/2TruAN06K+Gk5RxGMkZY24SpIop2Y7483IcyNXJziI251VNGLRdVxakKeg54WwR8S8H2kGc=";

    /* renamed from: a */
    public static byte[] m1228a(byte[] bArr, byte[] bArr2) {
        try {
            PrivateKey generatePrivate = KeyFactory.getInstance("RSA").generatePrivate(new PKCS8EncodedKeySpec(bArr));
            Signature signature = Signature.getInstance("SHA1withRSA");
            signature.initSign(generatePrivate);
            signature.update(bArr2);
            return signature.sign();
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: a */
    public static boolean m1229a(byte[] bArr, byte[] bArr2, byte[] bArr3) {
        try {
            KeyFactory keyFactory = KeyFactory.getInstance("RSA");
            Signature signature = Signature.getInstance("SHA1withRSA");
            signature.initVerify(keyFactory.generatePublic(new X509EncodedKeySpec(bArr)));
            signature.update(bArr2);
            return signature.verify(bArr3);
        } catch (Exception e) {
            return false;
        }
    }

    /* renamed from: a */
    public static Object[] m1230a() {
        KeyPair m1232c = m1232c();
        if (m1232c == null) {
            return null;
        }
        Object[] objArr = new Object[2];
        if (m1232c != null) {
            byte[] encoded = m1232c.getPrivate().getEncoded();
            byte[] encoded2 = m1232c.getPublic().getEncoded();
            objArr[0] = encoded;
            objArr[1] = encoded2;
            return objArr;
        }
        return null;
    }

    /* renamed from: b */
    public static String[] m1231b() {
        KeyPair m1232c = m1232c();
        if (m1232c == null) {
            return null;
        }
        String[] strArr = new String[2];
        if (m1232c != null) {
            String encodeToString = Base64.getEncoder().encodeToString(m1232c.getPrivate().getEncoded());
            String encodeToString2 = Base64.getEncoder().encodeToString(m1232c.getPublic().getEncoded());
            strArr[0] = encodeToString;
            strArr[1] = encodeToString2;
            return strArr;
        }
        return null;
    }

    /* renamed from: c */
    public static KeyPair m1232c() {
        long currentTimeMillis = System.currentTimeMillis();
        try {
            KeyPairGenerator keyPairGenerator = KeyPairGenerator.getInstance("RSA");
            SecureRandom secureRandom = SecureRandom.getInstance("SHA1PRNG", "SUN");
            secureRandom.setSeed(currentTimeMillis);
            keyPairGenerator.initialize(1024, secureRandom);
            return keyPairGenerator.generateKeyPair();
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: b */
    public static byte[] m1233b(byte[] bArr, byte[] bArr2) {
        try {
            PublicKey generatePublic = KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(bArr));
            Cipher cipher = Cipher.getInstance("RSA/ECB/PKCS1Padding");
            cipher.init(1, generatePublic);
            return cipher.doFinal(bArr2);
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: c */
    public static byte[] m1234c(byte[] bArr, byte[] bArr2) {
        try {
            PrivateKey generatePrivate = KeyFactory.getInstance("RSA").generatePrivate(new PKCS8EncodedKeySpec(bArr));
            Cipher cipher = Cipher.getInstance("RSA/ECB/PKCS1Padding");
            cipher.init(2, generatePrivate);
            return cipher.doFinal(bArr2);
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: d */
    public static byte[] m1235d(byte[] bArr, byte[] bArr2) {
        try {
            PKCS8EncodedKeySpec pKCS8EncodedKeySpec = new PKCS8EncodedKeySpec(bArr);
            KeyFactory keyFactory = KeyFactory.getInstance("RSA");
            PrivateKey generatePrivate = keyFactory.generatePrivate(pKCS8EncodedKeySpec);
            Cipher cipher = Cipher.getInstance(keyFactory.getAlgorithm());
            cipher.init(1, generatePrivate);
            return cipher.doFinal(bArr2);
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: a */
    public static byte[] m1236a(String str, byte[] bArr) {
        try {
            PKCS8EncodedKeySpec pKCS8EncodedKeySpec = new PKCS8EncodedKeySpec(Base64.getDecoder().decode(str));
            KeyFactory keyFactory = KeyFactory.getInstance("RSA");
            PrivateKey generatePrivate = keyFactory.generatePrivate(pKCS8EncodedKeySpec);
            Cipher cipher = Cipher.getInstance(keyFactory.getAlgorithm());
            cipher.init(1, generatePrivate);
            return cipher.doFinal(bArr);
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: e */
    public static byte[] m1237e(byte[] bArr, byte[] bArr2) {
        try {
            KeyFactory keyFactory = KeyFactory.getInstance("RSA");
            PublicKey generatePublic = keyFactory.generatePublic(new X509EncodedKeySpec(bArr));
            Cipher cipher = Cipher.getInstance(keyFactory.getAlgorithm());
            cipher.init(2, generatePublic);
            return cipher.doFinal(bArr2);
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: b */
    public static byte[] m1238b(String str, byte[] bArr) {
        try {
            byte[] decode = Base64.getDecoder().decode(str);
            KeyFactory keyFactory = KeyFactory.getInstance("RSA");
            PublicKey generatePublic = keyFactory.generatePublic(new X509EncodedKeySpec(decode));
            Cipher cipher = Cipher.getInstance(keyFactory.getAlgorithm());
            cipher.init(2, generatePublic);
            return cipher.doFinal(bArr);
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: a */
    public static byte[] m1239a(String str, String str2) {
        try {
            byte[] decode = Base64.getDecoder().decode(str2);
            byte[] decode2 = Base64.getDecoder().decode(str);
            KeyFactory keyFactory = KeyFactory.getInstance("RSA");
            PublicKey generatePublic = keyFactory.generatePublic(new X509EncodedKeySpec(decode2));
            Cipher cipher = Cipher.getInstance(keyFactory.getAlgorithm());
            cipher.init(2, generatePublic);
            return cipher.doFinal(decode);
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: a */
    public static byte[] m1240a(String str) {
        try {
            return MessageDigest.getInstance("SHA").digest(str.getBytes("UTF-8"));
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: d */
    public static String m1241d() {
        String str = JmConst.STRING_EMPTY;
        try {
            str = new String(m1239a(m1246i(), f660a), "UTF-8");
        } catch (UnsupportedEncodingException e) {
            e.printStackTrace();
        }
        return str.substring(0, str.indexOf(JmConst.COMMA));
    }

    /* renamed from: e */
    public static String m1242e() {
        String str = JmConst.STRING_EMPTY;
        try {
            str = new String(m1239a(m1246i(), f661b), "UTF-8");
        } catch (UnsupportedEncodingException e) {
            e.printStackTrace();
        }
        return str.substring(0, str.indexOf(JmConst.COMMA));
    }

    /* renamed from: f */
    public static String m1243f() {
        String str = JmConst.STRING_EMPTY;
        try {
            str = new String(m1239a(m1246i(), f662c), "UTF-8");
        } catch (UnsupportedEncodingException e) {
            e.printStackTrace();
        }
        return str.substring(0, str.indexOf(JmConst.COMMA));
    }

    /* renamed from: g */
    public static String m1244g() {
        String str = JmConst.STRING_EMPTY;
        try {
            str = new String(m1239a(m1246i(), f663d), "UTF-8");
        } catch (UnsupportedEncodingException e) {
            e.printStackTrace();
        }
        return str.substring(0, str.indexOf(JmConst.COMMA));
    }

    /* renamed from: h */
    public static String m1245h() {
        String str = JmConst.STRING_EMPTY;
        try {
            str = new String(m1239a(m1246i(), f664e), "UTF-8");
        } catch (UnsupportedEncodingException e) {
            e.printStackTrace();
        }
        return str.substring(0, str.indexOf(JmConst.COMMA));
    }

    /* renamed from: i */
    public static String m1246i() {
        try {
            return MachineEncodeUtil.m1226c(f665f, "136");
        } catch (Exception e) {
            return null;
        }
    }
}
