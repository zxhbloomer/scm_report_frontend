package org.jeecg.modules.jmreport.desreport.util;

import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.regex.Pattern;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.multipart.MultipartFile;

/* compiled from: FileTypeFilter.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/c.class */
public class FileTypeFilter {

    /* renamed from: b */
    private static final Logger log = LoggerFactory.getLogger(FileTypeFilter.class);

    /* renamed from: c */
    private static String[] forbiddenFileTypes = {"jsp", "php", "html", "bat", "xml", "sql", "java", "sh", "ini", "cmd"};

    /* renamed from: a */
    static final HashMap<String, String> fileSignatureMap = new HashMap<>();

    static {
        fileSignatureMap.put("3c25402070616765206c", "jsp");
        fileSignatureMap.put("3c3f7068700a0a2f2a2a0a202a205048", "php");
        fileSignatureMap.put("3c21444f435459504520", "html");
        fileSignatureMap.put("406563686f206f66660d", "bat");
        fileSignatureMap.put("3c3f786d6c2076657273", "xml");
        fileSignatureMap.put("494e5345525420494e54", "sql");
        fileSignatureMap.put("7061636b616765207765", "java");
        fileSignatureMap.put("35cf0594c0b1435bb249b4304798ff4c", "sh");
        fileSignatureMap.put("235468697320636f6e66", "ini");
        fileSignatureMap.put("d8478c35e68743cfabce143ca718caca", "cmd");
    }

    /* renamed from: a */
    public static void validateFileType(MultipartFile multipartFile) throws Exception {
        String m1131b = detectFileType(multipartFile);
        for (String str : forbiddenFileTypes) {
            if (str.contains(m1131b)) {
                throw new JimuReportException("上传失败，非法文件类型：" + m1131b);
            }
        }
    }

    /* renamed from: b */
    private static String detectFileType(MultipartFile multipartFile) throws Exception {
        String str = null;
        InputStream inputStream = null;
        try {
            try {
                InputStream inputStream2 = multipartFile.getInputStream();
                byte[] bArr = new byte[10];
                inputStream2.read(bArr, 0, bArr.length);
                String valueOf = String.valueOf(bytesToHexString(bArr));
                for (String str2 : fileSignatureMap.keySet()) {
                    if (str2.toLowerCase().startsWith(valueOf.toLowerCase().substring(0, 5)) || valueOf.toLowerCase().substring(0, 5).startsWith(str2.toLowerCase())) {
                        str = fileSignatureMap.get(str2);
                        break;
                    }
                }
                if (!StringUtils.isBlank(str)) {
                    inputStream2.close();
                    String str3 = str;
                    if (inputStream2 != null) {
                        inputStream2.close();
                    }
                    return str3;
                }
                String originalFilename = multipartFile.getOriginalFilename();
                if (-1 == originalFilename.indexOf(JmConst.DIAN)) {
                    if (inputStream2 != null) {
                        inputStream2.close();
                    }
                    return JmConst.STRING_EMPTY;
                }
                String m1133b = extractFileExtension(originalFilename);
                if (inputStream2 != null) {
                    inputStream2.close();
                }
                return m1133b;
            } catch (Exception e) {
                log.error(e.getMessage(), e);
                if (0 != 0) {
                    inputStream.close();
                }
                return JmConst.STRING_EMPTY;
            }
        } catch (Throwable th) {
            if (0 != 0) {
                inputStream.close();
            }
            throw th;
        }
    }

    /* renamed from: a */
    private static String bytesToHexString(byte[] bArr) {
        StringBuilder sb = new StringBuilder();
        if (bArr == null || bArr.length <= 0) {
            return null;
        }
        for (byte b : bArr) {
            String hexString = Integer.toHexString(b & 255);
            if (hexString.length() < 2) {
                sb.append(0);
            }
            sb.append(hexString);
        }
        return sb.toString();
    }

    /* renamed from: b */
    private static String extractFileExtension(String str) {
        return str.substring(str.lastIndexOf(JmConst.DIAN) + 1, str.length());
    }

    /* renamed from: a */
    public static void validateImageFile(String str) throws IOException {
        extractFileExtension(str);
        if (!Pattern.matches("(?i)^[^?]+\\.(jpg|jpeg|png|gif|bmp|svg|ico)$", str)) {
            throw new JimuReportException("下载失败，非法文件：" + str);
        }
    }
}
