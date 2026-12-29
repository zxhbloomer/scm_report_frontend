//package org.jeecg.modules.jmreport.common.util;
//
//import java.io.BufferedInputStream;
//import java.io.BufferedReader;
//import java.io.ByteArrayOutputStream;
//import java.io.IOException;
//import java.io.InputStream;
//import java.io.InputStreamReader;
//import java.nio.charset.StandardCharsets;
//import java.util.ArrayList;
//import java.util.Arrays;
//import org.apache.commons.lang3.ArrayUtils;
//import org.slf4j.Logger;
//import org.slf4j.LoggerFactory;
//
///* compiled from: CommandExecUtil.java */
///* renamed from: org.jeecg.modules.jmreport.common.util.d */
///* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/d.class */
//public class C0031d {
//
//    /* renamed from: a */
//    private static final Logger f297a = LoggerFactory.getLogger(C0031d.class);
//
//    /* renamed from: a */
//    public static String m206a(String str, String[] strArr) throws IOException {
//        if (null == str || str.isEmpty()) {
//            throw new IllegalArgumentException("命令不能为空");
//        }
//        return m207a(str.split(" "), strArr);
//    }
//
//    /* JADX WARN: Multi-variable type inference failed */
//    /* JADX WARN: Type inference failed for: r0v67, types: [java.io.ByteArrayOutputStream] */
//    /* JADX WARN: Type inference failed for: r0v69, types: [int, java.lang.Throwable] */
//    /* JADX WARN: Type inference failed for: r0v76 */
//    /* renamed from: a */
////    public static String m207a(String[] strArr, String[] strArr2) throws IOException {
////        ?? r0;
////        ?? length;
////        if (null == strArr || strArr.length == 0) {
////            throw new IllegalArgumentException("命令不能为空");
////        }
////        if (null != strArr2 && strArr2.length > 0) {
////            strArr = (String[]) ArrayUtils.addAll(strArr, strArr2);
////        }
////        if (System.getProperty("os.name").toLowerCase().startsWith("windows")) {
////            ArrayList arrayList = new ArrayList(strArr.length + 2);
////            arrayList.addAll(Arrays.asList("cmd.exe", "/c"));
////            r0 = strArr;
////            length = r0.length;
////            for (String str : r0) {
////                if (str.contains(" ")) {
////                    str = "\"" + str.replaceAll("\"", "'") + "\"";
////                }
////                arrayList.add(str);
////            }
////            strArr = (String[]) arrayList.toArray(new String[0]);
////        }
////        Process process = null;
////        try {
////            try {
////                Process exec = Runtime.getRuntime().exec(strArr);
////                try {
////                    try {
////                        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
////                        Throwable th = null;
////                        BufferedInputStream bufferedInputStream = new BufferedInputStream(exec.getInputStream());
////                        Throwable th2 = null;
////                        try {
////                            try {
////                                new Thread(new a(exec.getErrorStream(), "ErrorStream")).start();
////                                byte[] bArr = new byte[1024];
////                                while (true) {
////                                    int read = bufferedInputStream.read(bArr);
////                                    if (read == -1) {
////                                        break;
////                                    }
////                                    byteArrayOutputStream.write(bArr, 0, read);
////                                    if (new String(bArr).contains("input any key to continue...")) {
////                                        exec.destroy();
////                                    }
////                                }
////                                String byteArrayOutputStream2 = byteArrayOutputStream.toString();
////                                if (bufferedInputStream != null) {
////                                    if (0 != 0) {
////                                        try {
////                                            bufferedInputStream.close();
////                                        } catch (Throwable th3) {
////                                            th2.addSuppressed(th3);
////                                        }
////                                    } else {
////                                        bufferedInputStream.close();
////                                    }
////                                }
////                                if (byteArrayOutputStream != null) {
////                                    if (0 != 0) {
////                                        try {
////                                            byteArrayOutputStream.close();
////                                        } catch (Throwable th4) {
////                                            th.addSuppressed(th4);
////                                        }
////                                    } else {
////                                        byteArrayOutputStream.close();
////                                    }
////                                }
////                                if (exec != null) {
////                                    exec.destroy();
////                                }
////                                return byteArrayOutputStream2;
////                            } catch (Throwable th5) {
////                                if (bufferedInputStream != null) {
////                                    if (th2 != null) {
////                                        try {
////                                            bufferedInputStream.close();
////                                        } catch (Throwable th6) {
////                                            th2.addSuppressed(th6);
////                                        }
////                                    } else {
////                                        bufferedInputStream.close();
////                                    }
////                                }
////                                throw th5;
////                            }
////                        } finally {
////                        }
////                    } catch (Throwable th7) {
////                        if (r0 != 0) {
////                            if (length != 0) {
////                                try {
////                                    r0.close();
////                                } catch (Throwable th8) {
////                                    length.addSuppressed(th8);
////                                }
////                            } else {
////                                r0.close();
////                            }
////                        }
////                        throw th7;
////                    }
////                } catch (IOException e) {
////                    throw new RuntimeException(e);
////                }
////            } catch (IOException e2) {
////                f297a.error(e2.getMessage(), e2);
////                throw e2;
////            }
////        } catch (Throwable th9) {
////            if (0 != 0) {
////                process.destroy();
////            }
////            throw th9;
////        }
////    }
//
//    /* compiled from: CommandExecUtil.java */
//    /* renamed from: org.jeecg.modules.jmreport.common.util.d$a */
//    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/d$a.class */
//    static class a implements Runnable {
//
//        /* renamed from: a */
//        BufferedReader f298a;
//
//        /* renamed from: b */
//        String f299b;
//
//        public a(InputStream inputStream, String str) {
//            this.f298a = null;
//            this.f299b = null;
//            try {
//                this.f298a = new BufferedReader(new InputStreamReader(new BufferedInputStream(inputStream), StandardCharsets.UTF_8));
//                this.f299b = str;
//            } catch (Exception e) {
//            }
//        }
//
//        @Override // java.lang.Runnable
//        public void run() {
//            int i = 0;
//            while (this.f298a.readLine() != null) {
//                try {
//                    i++;
//                } catch (Exception e) {
//                    return;
//                }
//            }
//            this.f298a.close();
//        }
//    }
//}
