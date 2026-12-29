package org.jeecg.modules.p000a.p001a.p002a;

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
import java.nio.file.FileSystems;
import java.nio.file.Files;
import java.nio.file.OpenOption;
import java.nio.file.PathMatcher;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.zip.CRC32;
import org.apache.commons.io.FilenameUtils;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.jeecg.modules.drag.p003a.OnlDragConstant;

/* compiled from: JeecgPackIoUtils.java */
/* renamed from: org.jeecg.modules.a.a.a.d */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/a/a/a/d.class */
public class JeecgPackIoUtils {

    /* renamed from: a */
    private static final Log log = LogFactory.getLog(JeecgPackIoUtils.class);

    /**
     * 写入文件
     * @param file
     * @param bArr
     */
    /* renamed from: a */
    public static void writeFile(File file, byte[] bArr) {
        OutputStream outputStream = null;
        try {
            try {
                outputStream = Files.newOutputStream(file.toPath(), new OpenOption[0]);
                outputStream.write(bArr, 0, bArr.length);
                outputStream.flush();
                closeResources(outputStream);
            } catch (Exception e) {
                log.error(e.getMessage(), e);
                closeResources(outputStream);
            }
        } catch (Throwable th) {
            closeResources(outputStream);
            throw th;
        }
    }

    /**
     * 读取文件
     * @param file
     * @return
     */
    /* renamed from: a */
    public static byte[] readFile(File file) {
        try {
            FileInputStream fileInputStream = new FileInputStream(file);
            Throwable th = null;
            try {
                byte[] m18a = readInputStream(fileInputStream);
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
                return m18a;
            } finally {
            }
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return null;
        }
    }

    /**
     * 读取输入流
     * @param inputStream
     * @return
     * @throws IOException
     */
    /* renamed from: a */
    public static byte[] readInputStream(InputStream inputStream) throws IOException {
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        try {
            byte[] bArr = new byte[4096];
            while (true) {
                int read = inputStream.read(bArr);
                if (-1 != read) {
                    byteArrayOutputStream.write(bArr, 0, read);
                } else {
                    byte[] byteArray = byteArrayOutputStream.toByteArray();
                    closeResources(byteArrayOutputStream, inputStream);
                    return byteArray;
                }
            }
        } catch (Throwable th) {
            closeResources(byteArrayOutputStream, inputStream);
            throw th;
        }
    }

    /**
     * 字符数组转字节数组
     * @param cArr
     * @return
     */
    /* renamed from: a */
    public static byte[] charArrayToByteArray(char[] cArr) {
        char[] cArr2 = new char[cArr.length];
        System.arraycopy(cArr, 0, cArr2, 0, cArr.length);
        CharBuffer wrap = CharBuffer.wrap(cArr2);
        ByteBuffer encode = StandardCharsets.UTF_8.encode(wrap);
        byte[] copyOfRange = Arrays.copyOfRange(encode.array(), encode.position(), encode.limit());
        Arrays.fill(wrap.array(), (char) 0);
        Arrays.fill(encode.array(), (byte) 0);
        return copyOfRange;
    }

    /**
     * 关闭资源
     * @param closeableArr
     */
    /* renamed from: a */
    public static void closeResources(Closeable... closeableArr) {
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

    /**
     * 按扩展名列出文件
     * @param file
     * @param list
     * @param strArr
     * @return
     */
    /* renamed from: a */
    public static Map<String, List<File>> listFilesByExtension(File file, List<String> list, String... strArr) {
        int i = 0;
        HashMap hashMap = new HashMap();
        boolean z = false;
        if (null != list && !list.isEmpty()) {
            z = true;
            list.forEach(str -> {
            });
        } else {
            hashMap.put(OnlDragConstant.f179aI, new ArrayList());
        }
        if (null == file) {
            return hashMap;
        }
        File[] listFiles = file.listFiles();
        if (listFiles == null) {
            return hashMap;
        }
        ArrayList arrayList = null;
        if (strArr != null && strArr.length > 0) {
            arrayList = new ArrayList();
            for (String str2 : strArr) {
                arrayList.add(FileSystems.getDefault().getPathMatcher("glob:" + str2));
            }
        }
        for (File file2 : listFiles) {
            if (null != arrayList) {
                boolean z2 = false;
                Iterator it = arrayList.iterator();
                while (true) {
                    if (!it.hasNext()) {
                        break;
                    }
                    if (((PathMatcher) it.next()).matches(file2.toPath())) {
                        z2 = true;
                        break;
                    }
                }
                i = z2 ? i + 1 : 0;
            }
            if (file2.isDirectory()) {
                Map<String, List<File>> m21a = listFilesByExtension(file2, list, strArr);
                if (!m21a.isEmpty()) {
                    if (!z) {
                        ((List) hashMap.get(OnlDragConstant.f179aI)).addAll(m21a.get(OnlDragConstant.f179aI));
                    } else {
                        list.forEach(str3 -> {
                            ((List) hashMap.get(str3)).addAll((Collection) m21a.get(str3));
                        });
                    }
                }
            } else {
                String extension = FilenameUtils.getExtension(file2.getName());
                if (z) {
                    String lowerCase = extension.trim().toLowerCase();
                    if (list.contains(lowerCase)) {
                        ((List) hashMap.get(lowerCase)).add(file2);
                    }
                } else {
                    ((List) hashMap.get(OnlDragConstant.f179aI)).add(file2);
                }
            }
        }
        return hashMap;
    }

    /**
     * 列出所有文件
     * @param list
     * @param file
     */
    /* renamed from: a */
    public static void listAllFiles(List<File> list, File file) {
        if (!file.exists()) {
            throw new IllegalArgumentException("目录[" + file.getAbsolutePath() + "]不存在");
        }
        for (File file2 : file.listFiles()) {
            list.add(file2);
            if (file2.isDirectory()) {
                listAllFiles(list, file2);
            }
        }
    }

    /**
     * CRC32
     * @param bArr
     * @return
     */
    /* renamed from: a */
    public static long calculateCRC32(byte[] bArr) {
        CRC32 crc32 = new CRC32();
        crc32.update(bArr);
        return crc32.getValue();
    }
}
