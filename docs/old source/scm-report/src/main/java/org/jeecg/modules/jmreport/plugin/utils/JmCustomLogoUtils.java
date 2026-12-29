package org.jeecg.modules.jmreport.plugin.utils;

import com.alibaba.fastjson2.JSONObject;
import com.google.common.cache.Cache;
import com.google.common.cache.CacheBuilder;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.commons.codec.binary.Base64;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import javax.crypto.Cipher;
import java.io.*;
import java.lang.reflect.Array;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.security.*;
import java.security.cert.CertificateException;
import java.security.spec.X509EncodedKeySpec;
import java.util.Arrays;
import java.util.Collection;
import java.util.Map;
import java.util.concurrent.TimeUnit;

public final class JmCustomLogoUtils {
    private static final Logger log = LoggerFactory.getLogger(JmCustomLogoUtils.class);
    private static final Cache<String, Boolean> INSTALL_CACHE;
    private static LicenseContent licenseContent;
    private static final int MAX_DECRYPT_BLOCK = 128;
    private static final String fileName;
    private static final String MCP = "eyJBIjoiLS4tLS4tLiIsIkIiOiItLi0tLi0tIiwiQyI6Ii4tIiwiRCI6Ii0uLi4iLCJFIjoiLS4tLiIsIkYiOiItLi4iLCJHIjoiLiIsIkgiOiIuLi0uIiwiSSI6Ii0tLiIsIkoiOiIuLi4uIiwiSyI6Ii4uIiwiTCI6Ii4tLS0iLCJNIjoiLS4tIiwiTiI6Ii4tLi4iLCJPIjoiLS0iLCJQIjoiLS4iLCJRIjoiLS0tIiwiUiI6Ii4tLS4iLCJTIjoiLS0uLSIsIlQiOiIuLS4iLCJVIjoiLi4uIiwiViI6Ii0iLCJXIjoiLi4tIiwiWCI6Ii4uLi0iLCJZIjoiLi0tIiwiWiI6Ii0uLi0iLCIoIjoiLS4uLi0iLCIpIjoiLi0uLS4tIiwiLSI6Ii4uLS0uLiIsIi4iOiItLi4tLiIsIi8iOiItLS0tLSIsIjAiOiItLS0uLiIsIjEiOiItLi0tIiwiMiI6Ii0tLi4iLCIzIjoiLi0tLS0iLCI0IjoiLi4tLS0iLCI1IjoiLi4uLS0iLCI2IjoiLi4uLi0iLCI3IjoiLi4uLi4iLCI4IjoiLS4uLi4iLCI5IjoiLS0uLi4iLCJ8IjoiIyIsIj8iOiItLS0tLiJ9";
    private static final Map<String, String> MORSE_CODE_PLUS;

    public JmCustomLogoUtils() {
    }

    public static String getCustomLogo() {
        JSONObject customLogo = new JSONObject();

        try {
            HttpServletRequest request = null;

            try {
                request = ((ServletRequestAttributes)RequestContextHolder.getRequestAttributes()).getRequest();
            } catch (Exception var8) {
                return customLogo.toJSONString();
            }

            customLogo.put("enable", false);
            Map<String, Object> bizData = getBizData();
            if (null == bizData) {
                return customLogo.toJSONString();
            }

            String domainUrl = (String)bizData.get("domainUrl");
            if (isNullWithTrim(domainUrl)) {
                return customLogo.toJSONString();
            }

            if (domainUrl.startsWith("http")) {
                domainUrl = domainUrl.replaceAll("^[a-zA-Z]+://", "");
            }

            String scheme = getScheme(request);
            domainUrl = scheme + "://" + domainUrl;
            String requestDomain = getDomain(request);
            if (!domainUrl.equalsIgnoreCase(requestDomain)) {
                System.out.println("-------------[Replace LOGO] The domain not match----------------");
                return customLogo.toJSONString();
            }

            customLogo.put("domainUrl", domainUrl);
            customLogo.put("enable", true);
            Object tempCustomLogo = bizData.get("customLogo");
            if (isNotNullWithTrim(tempCustomLogo)) {
                customLogo.put("logo", "data:image/png;base64," + tempCustomLogo.toString());
            }

            Object customTitle = bizData.get("customTitle");
            if (isNotNullWithTrim(customTitle)) {
                customLogo.put("title", customTitle.toString());
            }
        } catch (Exception e) {
            System.out.printf("-------------[Replace LOGO] get custom logo error: %s----------------" + "\n", e.getMessage());
        }

        return customLogo.toJSONString();
    }

    private static String getDomain(HttpServletRequest request) {
        StringBuffer url = request.getRequestURL();
        String basePath = request.getHeader("X_GATEWAY_BASE_PATH");
        if (isNotNull(basePath)) {
            return basePath;
        } else {
            String domain = url.delete(url.length() - request.getRequestURI().length(), url.length()).toString();
            String scheme = getScheme(request);
            if (scheme != null && !request.getScheme().equals(scheme)) {
                domain = domain.replace(request.getScheme(), scheme);
            }

            String port = ":-1";
            if (domain.endsWith(port)) {
                domain = domain.substring(0, domain.length() - 3);
            }

            return domain;
        }
    }

    private static String getScheme(HttpServletRequest request) {
        String scheme = request.getHeader("X-Forwarded-Scheme");
        return scheme != null && !request.getScheme().equals(scheme) ? scheme : request.getScheme();
    }

    public static Map<String, Object> getBizData() {
        if (!isInstalled()) {
            install();
            INSTALL_CACHE.put("installed", true);
        }

        return verify() && isNotNullWithTrim(getLicenseContent()) ? getLicenseContent().getBizData() : null;
    }

    private static boolean isInstalled() {
        Boolean cachedInstalled = (Boolean)INSTALL_CACHE.getIfPresent("installed");
        return cachedInstalled != null ? cachedInstalled : false;
    }

    public static LicenseContent getLicenseContent() {
        return licenseContent;
    }

    public static void install() {
        LicFileInfo licFileInfo = loadLicContent();
        if (null != licFileInfo) {
            String signature = licFileInfo.getSignature();
            String[] splitSign = signature.split("\\.");
            if (splitSign.length != 2) {
                System.out.println("-------------[Replace LOGO] The Signature format error----------------");
            } else {
                signature = splitSign[0];
                String publicKey4Decrypt = splitSign[1];
                String data = md5ForLic(licFileInfo.getLic() + publicKey4Decrypt);
                byte[] publicKey4Sign = getPublicKey(licFileInfo);
                if (null != publicKey4Sign && verifySign(data, publicKey4Sign, signature)) {
                    try {
                        byte[] bytes = decByPublicKey(Base64.decodeBase64(licFileInfo.getLic()), Base64.decodeBase64(publicKey4Decrypt));
                        String licContent = new String(bytes, StandardCharsets.UTF_8);
                        JSONObject licJson = JSONObject.parseObject(licContent);
                        LicenseContent tempLicContent = new LicenseContent();
                        tempLicContent.setBizData((Map)licJson.getObject("bizData", Map.class));
                        tempLicContent.setExpiryTime(licJson.getLongValue("expiryTime"));
                        tempLicContent.setIssuedTime(licJson.getLongValue("issuedTime"));
                        licenseContent = tempLicContent;
                        System.out.println("-------------[Custom LOGO] install success----------------");
                    } catch (Exception var10) {
                        System.out.println("-------------[Replace LOGO] Certificate installation failed----------------");
                    }

                } else {
                    System.out.println("-------------[Replace LOGO] Signature verification failure----------------");
                }
            }
        }
    }

    private static byte[] getPublicKey(LicFileInfo licFileInfo) {
        try {
            KeyStore keyStore = KeyStore.getInstance("JKS");

            Object e;
            try (InputStream resourceAsStream = JmCustomLogoUtils.class.getResourceAsStream(licFileInfo.getPublicFileName())) {
                if (null != resourceAsStream) {
                    try {
                        keyStore.load(resourceAsStream, licFileInfo.getStorePass().toCharArray());
                        PublicKey publicKey = keyStore.getCertificate(licFileInfo.getPublicAlias()).getPublicKey();
                        byte[] var23 = publicKey.getEncoded();
                        return var23;
                    } catch (IOException var18) {
                        if (null == var18.getMessage() || !var18.getMessage().contains("tampered") && !var18.getMessage().contains("incorrect")) {
                            throw var18;
                        }

                        System.out.println("-------------[Replace LOGO] Keystore tampered or password incorrect----------------");
                        Object var5 = null;
                        return (byte[])var5;
                    }
                }

                System.out.println("-------------[Replace LOGO] Public cert file not found----------------");
                e = null;
            }

            return (byte[])e;
        } catch (CertificateException | IOException | NoSuchAlgorithmException | KeyStoreException var21) {
            return null;
        }
    }

    private static boolean verify() {
        return null != licenseContent && System.currentTimeMillis() < licenseContent.getExpiryTime();
    }

    public static String md5ForLic(String msg) {
        MessageDigest localMessageDigest = null;

        try {
            localMessageDigest = MessageDigest.getInstance("MD5");
            localMessageDigest.update(msg.getBytes(Charset.defaultCharset()));
            byte[] message = localMessageDigest.digest();
            char[] str = new char[]{'0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'};
            char[] chars = new char[32];
            int i = 0;

            for(int j = 0; j < 16; ++j) {
                int k = message[j];
                chars[i++] = str[k >>> 4 & 15];
                chars[i++] = str[k & 15];
            }

            return new String(chars);
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException(e.getMessage());
        }
    }

    public static boolean verifySign(String content, byte[] publicKeyBytes, String sign) {
        try {
            X509EncodedKeySpec publicKeySpec = new X509EncodedKeySpec(publicKeyBytes);
            KeyFactory keyFactory = KeyFactory.getInstance("DSA");
            Signature signature = Signature.getInstance("SHA1withDSA");
            PublicKey publicKey = keyFactory.generatePublic(publicKeySpec);
            signature.initVerify(publicKey);
            signature.update(content.getBytes());
            return signature.verify(java.util.Base64.getDecoder().decode(sign));
        } catch (Exception var7) {
            return false;
        }
    }

    public static byte[] decByPublicKey(byte[] data, byte[] key) throws Exception {
        KeyFactory keyFactory = KeyFactory.getInstance("RSA");
        X509EncodedKeySpec x509KeySpec = new X509EncodedKeySpec(key);
        PublicKey pubKey = keyFactory.generatePublic(x509KeySpec);
        return decryptByRsa(data, keyFactory, pubKey);
    }

    private static byte[] decryptByRsa(byte[] data, KeyFactory keyFactory, Key key) throws Exception {
        Cipher cipher = Cipher.getInstance(keyFactory.getAlgorithm());
        cipher.init(2, key);
        int inputLength = data.length;

        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            int offset = 0;

            for(int i = 0; inputLength - offset > 0; offset = i * 128) {
                byte[] cache;
                if (inputLength - offset > 128) {
                    cache = cipher.doFinal(data, offset, 128);
                } else {
                    cache = cipher.doFinal(data, offset, inputLength - offset);
                }

                out.write(cache);
                ++i;
            }

            byte[] var10 = out.toByteArray();
            return var10;
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    public static LicFileInfo loadLicContent() {
        String possibleConfigLicPath = System.getProperty("user.dir") + File.separator + "config" + File.separator;
        String licInfoContent = readFile(possibleConfigLicPath + File.separator + fileName);
        if (isNullWithTrim(licInfoContent)) {
            possibleConfigLicPath = System.getProperty("user.dir") + File.separator;
            licInfoContent = readFile(possibleConfigLicPath + File.separator + fileName);
            if (isNullWithTrim(licInfoContent)) {
                return null;
            }
        }

        String infoStr = decryption(licInfoContent);
        if (isNotNullWithTrim(infoStr)) {
            JSONObject infoJson = JSONObject.parseObject(infoStr);
            LicFileInfo licFileInfo = new LicFileInfo();
            licFileInfo.setLic(infoJson.getString("lic"));
            licFileInfo.setSignature(infoJson.getString("signature"));
            licFileInfo.setPublicFileName("/" + infoJson.getString("publicFileName"));
            licFileInfo.setPublicAlias(infoJson.getString("publicAlias"));
            licFileInfo.setStorePass(infoJson.getString("storePass"));
            return licFileInfo;
        } else {
            return null;
        }
    }

    private static String readFile(String filePath) {
        if (isNullWithTrim(filePath)) {
            return null;
        } else {
            StringBuilder licInfoContent = new StringBuilder();

            String line;
            try (BufferedReader in = new BufferedReader(new FileReader(filePath))) {
                do {
                    line = in.readLine();
                    licInfoContent.append(line);
                } while(line != null);
            } catch (IOException var15) {
                licInfoContent = new StringBuilder();
            }

            return licInfoContent.toString();
        }
    }

    private static String decryption(String msg) {
        String end = StringUtils.replace(msg, "A", "#");
        end = StringUtils.replace(end, "B", " ");
        end = StringUtils.replace(end, "1", "-");
        end = StringUtils.replace(end, "0", ".");
        StringBuilder sb = new StringBuilder();
        String[] everChar = end.split(" ");

        for(String c : everChar) {
            for(Map.Entry<String, String> entry : MORSE_CODE_PLUS.entrySet()) {
                String value = (String)entry.getValue();
                if (null != c && c.equals(value)) {
                    sb.append((String)entry.getKey());
                }
            }
        }

        end = sb.toString();
        end = StringUtils.replace(end, "|", "\\u");
        end = unicode2Str(end);
        return end;
    }

    private static String unicode2Str(String unicode) {
        StringBuilder sb = new StringBuilder();
        String[] hex = unicode.split("\\\\u");

        for(int i = 1; i < hex.length; ++i) {
            int index = Integer.parseInt(hex[i], 16);
            sb.append((char)index);
        }

        return sb.toString();
    }

    public static boolean isNotNull(Object... objs) {
        if (null == objs) {
            return false;
        } else {
            for(Object obj : objs) {
                if (!validatorObjectNotEmpty(obj, false)) {
                    return false;
                }
            }

            return true;
        }
    }

    public static boolean isNotNullWithTrim(Object... objs) {
        return !isNullWithTrim(objs);
    }

    public static boolean isNull(Object... objs) {
        if (null == objs) {
            return true;
        } else {
            for(Object obj : objs) {
                if (validatorObjectNotEmpty(obj, false)) {
                    return false;
                }
            }

            return true;
        }
    }

    public static boolean isNullWithTrim(Object... objs) {
        if (null == objs) {
            return true;
        } else {
            for(Object obj : objs) {
                if (validatorObjectNotEmpty(obj, true)) {
                    return false;
                }
            }

            return true;
        }
    }

    private static boolean validatorObjectNotEmpty(Object obj, boolean withTrim) {
        if (null == obj) {
            return false;
        } else {
            if (obj instanceof String) {
                if (withTrim) {
                    obj = StringUtils.trim((String)obj);
                }

                if ("undefined".equals(obj) || ((String)obj).isEmpty()) {
                    return false;
                }
            }

            if (obj instanceof Collection && ((Collection)obj).isEmpty()) {
                return false;
            } else if (obj instanceof Map && ((Map)obj).isEmpty()) {
                return false;
            } else if (obj instanceof Arrays) {
                return 0 != Array.getLength(obj);
            } else {
                return true;
            }
        }
    }

    static {
        INSTALL_CACHE = CacheBuilder.newBuilder().expireAfterWrite(7L, TimeUnit.DAYS).build();
//        fileName = new String(Base64.decodeBase64("amltdXJlcG9ydGxvZ28uY2Vy"), StandardCharsets.UTF_8);
//        MORSE_CODE_PLUS = (Map)JSONObject.parseObject(new String(Base64.decodeBase64("eyJBIjoiLS4tLS4tLiIsIkIiOiItLi0tLi0tIiwiQyI6Ii4tIiwiRCI6Ii0uLi4iLCJFIjoiLS4tLiIsIkYiOiItLi4iLCJHIjoiLiIsIkgiOiIuLi0uIiwiSSI6Ii0tLiIsIkoiOiIuLi4uIiwiSyI6Ii4uIiwiTCI6Ii4tLS0iLCJNIjoiLS4tIiwiTiI6Ii4tLi4iLCJPIjoiLS0iLCJQIjoiLS4iLCJRIjoiLS0tIiwiUiI6Ii4tLS4iLCJTIjoiLS0uLSIsIlQiOiIuLS4iLCJVIjoiLi4uIiwiViI6Ii0iLCJXIjoiLi4tIiwiWCI6Ii4uLi0iLCJZIjoiLi0tIiwiWiI6Ii0uLi0iLCIoIjoiLS4uLi0iLCIpIjoiLi0uLS4tIiwiLSI6Ii4uLS0uLiIsIi4iOiItLi4tLiIsIi8iOiItLS0tLSIsIjAiOiItLS0uLiIsIjEiOiItLi0tIiwiMiI6Ii0tLi4iLCIzIjoiLi0tLS0iLCI0IjoiLi4tLS0iLCI1IjoiLi4uLS0iLCI2IjoiLi4uLi0iLCI3IjoiLi4uLi4iLCI4IjoiLS4uLi4iLCI5IjoiLS0uLi4iLCJ8IjoiIyIsIj8iOiItLS0tLiJ9".getBytes())), Map.class);
        fileName = "jimureportlogo.cer";
//        MORSE_CODE_PLUS = (Map)JSONObject.parseObject(new String(Base64.decodeBase64("eyJBIjoiLS4tLS4tLiIsIkIiOiItLi0tLi0tIiwiQyI6Ii4tIiwiRCI6Ii0uLi4iLCJFIjoiLS4tLiIsIkYiOiItLi4iLCJHIjoiLiIsIkgiOiIuLi0uIiwiSSI6Ii0tLiIsIkoiOiIuLi4uIiwiSyI6Ii4uIiwiTCI6Ii4tLS0iLCJNIjoiLS4tIiwiTiI6Ii4tLi4iLCJPIjoiLS0iLCJQIjoiLS4iLCJRIjoiLS0tIiwiUiI6Ii4tLS4iLCJTIjoiLS0uLSIsIlQiOiIuLS4iLCJVIjoiLi4uIiwiViI6Ii0iLCJXIjoiLi4tIiwiWCI6Ii4uLi0iLCJZIjoiLi0tIiwiWiI6Ii0uLi0iLCIoIjoiLS4uLi0iLCIpIjoiLi0uLS4tIiwiLSI6Ii4uLS0uLiIsIi4iOiItLi4tLiIsIi8iOiItLS0tLSIsIjAiOiItLS0uLiIsIjEiOiItLi0tIiwiMiI6Ii0tLi4iLCIzIjoiLi0tLS0iLCI0IjoiLi4tLS0iLCI1IjoiLi4uLS0iLCI2IjoiLi4uLi0iLCI3IjoiLi4uLi4iLCI4IjoiLS4uLi4iLCI5IjoiLS0uLi4iLCJ8IjoiIyIsIj8iOiItLS0tLiJ9".getBytes())), Map.class);
        MORSE_CODE_PLUS = (Map)JSONObject.parseObject(
                "{\"A\":\"-.--.-.\",\"B\":\"-.--.--\",\"C\":\".-\",\"D\":\"-...\",\"E\":\"-.-.\",\"F\":\"-..\",\"G\":\".\",\"H\":\"..-.\",\"I\":\"--.\",\"J\":\"....\",\"K\":\"..\",\"L\":\".---\",\"M\":\"-.-\",\"N\":\".-..\",\"O\":\"--\",\"P\":\"-.\",\"Q\":\"---\",\"R\":\".--.\",\"S\":\"--.-\",\"T\":\".-.\",\"U\":\"...\",\"V\":\"-\",\"W\":\"..-\",\"X\":\"...-\",\"Y\":\".--\",\"Z\":\"-..-\",\"(\":\"-...-\",\")\":\".-.-.-\",\"-\":\"..--..\",\".\":\"-..-.\",\"/\":\"-----\",\"0\":\"---..\",\"1\":\"-.--\",\"2\":\"--..\",\"3\":\".----\",\"4\":\"..---\",\"5\":\"...--\",\"6\":\"....-\",\"7\":\".....\",\"8\":\"-....\",\"9\":\"--...\",\"|\":\"#\",\"?\":\"----.\"}"
                , Map.class);
    }
}
