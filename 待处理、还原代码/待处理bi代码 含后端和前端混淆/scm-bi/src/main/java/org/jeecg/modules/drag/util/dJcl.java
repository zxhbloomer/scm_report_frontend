package org.jeecg.modules.drag.util;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.DESKeySpec;
import javax.crypto.spec.IvParameterSpec;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class dJcl {
    private static final Logger f = LoggerFactory.getLogger(dJcl.class);
    public static final String a = "DES/CBC/PKCS5Padding";
    public static String b = "c306e6eb-fdba-11e7-9bb0-00163e0004bf";
    public static String c = "jZ0F9RTa5Y4NDZ95C4n38SuddBgtSw05";
    public static String d;
    public static String e = "1559383106";

    public dJcl() {
    }

    public static String a(String var0, String var1) {
        try {
            String var2 = a(var0, var1.getBytes());
            return var2;
        } catch (Exception var3) {
            var3.printStackTrace();
            return "";
        }
    }

    public static String a(String var0, String var1, String var2) throws Exception {
        return a(var0, var1.getBytes(), var2);
    }

    public static String a(String var0, byte[] var1) throws Exception {
        try {
            DESKeySpec var2 = new DESKeySpec(var0.getBytes());
            SecretKeyFactory var3 = SecretKeyFactory.getInstance("DES");
            SecretKey var4 = var3.generateSecret(var2);
            Cipher var5 = Cipher.getInstance("DES/CBC/PKCS5Padding");
            IvParameterSpec var6 = new IvParameterSpec(d.getBytes());
            var5.init(1, var4, var6);
            byte[] var8 = var5.doFinal(var1);
            return Base64.getEncoder().encodeToString(var8);
        } catch (Exception var9) {
            throw new Exception(var9);
        }
    }

    public static String a(String var0, byte[] var1, String var2) throws Exception {
        try {
            DESKeySpec var3 = new DESKeySpec(var0.getBytes());
            SecretKeyFactory var4 = SecretKeyFactory.getInstance("DES");
            SecretKey var5 = var4.generateSecret(var3);
            Cipher var6 = Cipher.getInstance("DES/CBC/PKCS5Padding");
            IvParameterSpec var7 = new IvParameterSpec(var2.getBytes());
            var6.init(1, var5, var7);
            byte[] var9 = var6.doFinal(var1);
            return Base64.getEncoder().encodeToString(var9);
        } catch (Exception var10) {
            throw new Exception(var10);
        }
    }

    public static byte[] b(String var0, byte[] var1) {
        byte[] var2 = null;

        try {
            DESKeySpec var3 = new DESKeySpec(var0.getBytes());
            SecretKeyFactory var4 = SecretKeyFactory.getInstance("DES");
            SecretKey var5 = var4.generateSecret(var3);
            Cipher var6 = Cipher.getInstance("DES/CBC/PKCS5Padding");
            IvParameterSpec var7 = new IvParameterSpec(d.getBytes());
            var6.init(2, var5, var7);
            var2 = var6.doFinal(var1);
        } catch (Exception var9) {
            f.error("--DesUtils.decode异常--", var9.getMessage());
        }

        return var2;
    }

    public static String b(String var0, String var1) {
        String var3 = null;

        try {
            byte[] var2 = b(var0, Base64.getDecoder().decode(var1));
            if (OkConvertUtils.isEmptyObject(var2)) {
                return "";
            }

            var3 = new String(var2);
            if ("".equals(var3)) {
                throw new Exception();
            }
        } catch (Exception var5) {
        }

        return var3;
    }

    public static String a(String var0) {
        StringBuffer var2 = new StringBuffer(a(var0, 1));
        String var3 = var2.toString().substring(0, 8);
        String var1 = var3.toUpperCase() + b;
        StringBuffer var4 = new StringBuffer(a(var1, 1));
        String var5 = var4.toString();
        var1 = var5.substring(12, 20).toLowerCase();
        return var1;
    }

    public static String b(String var0) {
        StringBuffer var2 = new StringBuffer(a(var0, 1));
        String var3 = var2.substring(12, 20);
        String var1 = var3.toLowerCase() + c;
        StringBuffer var4 = new StringBuffer(a(var1, 1));
        var1 = var4.substring(24, 32).toUpperCase();
        return var1;
    }

    public static String a(String var0, int var1) {
        try {
            MessageDigest var2 = MessageDigest.getInstance("md5");
            byte[] var3 = var2.digest(var0.getBytes());
            StringBuffer var4 = new StringBuffer();
            byte[] var5 = var3;
            int var6 = var3.length;

            for(int var7 = 0; var7 < var6; ++var7) {
                byte var8 = var5[var7];
                int var9 = var8 & 255;
                String var10 = Integer.toHexString(var9);
                if (var10.length() == 1) {
                    var4.append("0");
                }

                var4.append(var10);
            }

            return var4.toString();
        } catch (NoSuchAlgorithmException var11) {
            var11.printStackTrace();
            return "";
        }
    }

    public static String c(String var0) {
        d = b(e);
        String var1 = a(e);
        return a(var1, var0);
    }

    public static String d(String var0) {
        d = b(e);
        String var1 = a(e);
        return b(var1, var0);
    }

    public static String c(String var0, String var1) {
        d = b(var1);
        String var2 = a(var1);
        return b(var2, var0);
    }
}
