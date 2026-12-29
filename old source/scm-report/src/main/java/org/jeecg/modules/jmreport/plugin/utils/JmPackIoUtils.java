package org.jeecg.modules.jmreport.plugin.utils;

import java.io.ByteArrayOutputStream;
import java.io.Closeable;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.ByteBuffer;
import java.nio.CharBuffer;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.OpenOption;
import java.util.Arrays;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;

/* compiled from: JmPackIoUtils.java */
/* renamed from: org.jeecg.modules.jmreport.plugin.utils.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/plugin/utils/b.class */
public class JmPackIoUtils {

    /* renamed from: a */
    private static final Log log = LogFactory.getLog(JmPackIoUtils.class);

    /* renamed from: a */
    public static void writeToFile(File file, byte[] bArr) {
        OutputStream outputStream = null;
        try {
            try {
                outputStream = Files.newOutputStream(file.toPath(), new OpenOption[0]);
                outputStream.write(bArr, 0, bArr.length);
                outputStream.flush();
                closeQuietly(outputStream);
            } catch (Exception e) {
                log.error(e.getMessage(), e);
                closeQuietly(outputStream);
            }
        } catch (Throwable th) {
            closeQuietly(outputStream);
            throw th;
        }
    }

    /* renamed from: a */
    public static byte[] readFileToBytes(File file) {
        try {
            FileInputStream fileInputStream = new FileInputStream(file);
            Throwable th = null;
            try {
                byte[] m1506a = readInputStreamToBytes(fileInputStream);
                if (fileInputStream != null) {
                    if (0 != 0) {
                        try {
                            fileInputStream.close();
                        } catch (Throwable th2) {
                            th.addSuppressed(th2);
                        }
                    } else {
                        fileInputStream.close();
                    }
                }
                return m1506a;
            } finally {
            }
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return null;
        }
    }

    /* renamed from: a */
    public static byte[] readInputStreamToBytes(InputStream inputStream) throws IOException {
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        try {
            byte[] bArr = new byte[4096];
            while (true) {
                int read = inputStream.read(bArr);
                if (-1 != read) {
                    byteArrayOutputStream.write(bArr, 0, read);
                } else {
                    byte[] byteArray = byteArrayOutputStream.toByteArray();
                    closeQuietly(byteArrayOutputStream, inputStream);
                    return byteArray;
                }
            }
        } catch (Throwable th) {
            closeQuietly(byteArrayOutputStream, inputStream);
            throw th;
        }
    }

    /* renamed from: a */
    public static byte[] charArrayToBytes(char[] cArr) {
        char[] cArr2 = new char[cArr.length];
        System.arraycopy(cArr, 0, cArr2, 0, cArr.length);
        CharBuffer wrap = CharBuffer.wrap(cArr2);
        ByteBuffer encode = StandardCharsets.UTF_8.encode(wrap);
        byte[] copyOfRange = Arrays.copyOfRange(encode.array(), encode.position(), encode.limit());
        Arrays.fill(wrap.array(), (char) 0);
        Arrays.fill(encode.array(), (byte) 0);
        return copyOfRange;
    }

    /* renamed from: a */
    public static void closeQuietly(Closeable... closeableArr) {
        if (closeableArr != null) {
            for (Closeable closeable : closeableArr) {
                if (closeable != null) {
                    try {
                        closeable.close();
                    } catch (Exception e) {
                        log.error(e.getMessage(), e);
                    }
                }
            }
        }
    }
}
