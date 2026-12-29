package org.jeecg.modules.jmreport.desreport.util;

import java.io.BufferedInputStream;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.SocketException;
import java.net.UnknownHostException;
import java.security.MessageDigest;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Enumeration;
import java.util.Locale;
import java.util.PropertyResourceBundle;
import java.util.ResourceBundle;
import java.util.Scanner;

import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.DateUtils;

/* compiled from: MachineSn.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.l */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/l.class */
public class MachineSn {

    /* renamed from: a */
    private static String f666a;

    /* renamed from: b */
    private static String f667b;

    /* renamed from: d */
    private static String m1247d() {
        String str = "ERROR";
        ResourceBundle resourceBundle = null;
        try {
            try {
                BufferedInputStream bufferedInputStream = new BufferedInputStream(new FileInputStream(System.getProperty("user.dir") + File.separator + "config" + File.separator + MachineRsaUtil.m1242e()));
                resourceBundle = new PropertyResourceBundle(bufferedInputStream);
                bufferedInputStream.close();
            } catch (IOException e) {
            }
            if (resourceBundle == null) {
                resourceBundle = ResourceBundle.getBundle(MachineRsaUtil.m1241d());
            }
            str = new String(MachineRsaUtil.m1239a(MachineRsaUtil.m1246i(), resourceBundle.getString(MachineRsaUtil.m1244g())), "UTF-8");
            if (!str.split(JmConst.JSON_CELL_TXT_SORT_SUFFIX)[1].equals(m1250b())) {
                System.out.println(MachineRsaUtil.m1245h() + m1250b());
                System.err.println(MachineEncodeUtil.m1227d("9RUvZRL/eoRJhWiHinvL3IFhdT4m8hwt7o9OXN5JPAPcpelJxtgYL0/JESq9cif96ihcHzCZ5d7V6meXp1InTNjyffi6mPzwXLlrdruW38M=", "jm072"));
                System.exit(0);
            }
        } catch (Exception e2) {
            System.out.println(MachineRsaUtil.m1245h() + m1250b());
            System.err.println(MachineEncodeUtil.m1227d("RXPUfpgyxAmQAY+315PkFvzSFm7dkFSwselDafKC8PVxQOWwkRbJSXVlhZ3NyxTGfJJO9ES9iOmfXtI+mgMNTg==", "jm0156"));
            System.exit(0);
        }
        return str;
    }

    /* renamed from: a */
    public static String m1248a() {
        if (JmConst.STRING_EMPTY.equals(f667b) || f667b == null) {
            f666a = m1249a(m1256h() + m1251e() + m1253f());
            String[] split = m1247d().split(JmConst.JSON_CELL_TXT_SORT_SUFFIX);
            if (!split[1].equals(f666a.toUpperCase())) {
                System.out.println(MachineRsaUtil.m1245h() + f666a.toUpperCase());
                System.err.println(MachineEncodeUtil.m1227d("9RUvZRL/eoRJhWiHinvL3IFhdT4m8hwt7o9OXN5JPAPcpelJxtgYL0/JESq9cif96ihcHzCZ5d7V6meXp1InTNjyffi6mPzwXLlrdruW38M=", "jm072"));
                System.exit(0);
            }
            f667b = m1249a(f666a.toUpperCase() + m1254g() + split[0] + "_ " + split[1] + "_ " + split[2] + "20210922");
        }
        return f667b.toUpperCase();
    }

    /* renamed from: a */
    private static String m1249a(String str) {
        MessageDigest messageDigest = null;
        try {
            messageDigest = MessageDigest.getInstance("MD5");
            messageDigest.reset();
            messageDigest.update(str.getBytes("UTF-8"));
        } catch (Exception e) {
        }
        byte[] digest = messageDigest.digest();
        StringBuffer stringBuffer = new StringBuffer();
        for (int i = 0; i < digest.length; i++) {
            if (Integer.toHexString(255 & digest[i]).length() == 1) {
                stringBuffer.append("0").append(Integer.toHexString(255 & digest[i]));
            } else {
                stringBuffer.append(Integer.toHexString(255 & digest[i]));
            }
        }
        return stringBuffer.toString();
    }

    /* renamed from: b */
    public static String m1250b() {
        if (null == f666a || JmConst.STRING_EMPTY.equals(f666a)) {
            f666a = m1249a(m1256h() + m1251e() + m1253f());
        }
        return f666a.toUpperCase();
    }

    /* renamed from: e */
    private static String m1251e() {
        String str = "CPUID000";
        try {
            Process exec = Runtime.getRuntime().exec(new String[]{"wmic", "cpu", "get", "ProcessorId"});
            exec.getOutputStream().close();
            Scanner scanner = new Scanner(exec.getInputStream());
            scanner.next();
            str = scanner.next();
        } catch (Exception e) {
        }
        return str;
    }

    /* renamed from: b */
    private static String m1252b(String str) {
        String str2 = JmConst.STRING_EMPTY;
        try {
            File createTempFile = File.createTempFile("damn", ".vbs");
            createTempFile.deleteOnExit();
            FileWriter fileWriter = new FileWriter(createTempFile);
            fileWriter.write("Set objFSO = CreateObject(\"Scripting.FileSystemObject\")\nSet colDrives = objFSO.Drives\nSet objDrive = colDrives.item(\"" + str + "\")\nWscript.Echo objDrive.SerialNumber");
            fileWriter.close();
            BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(Runtime.getRuntime().exec("cscript //NoLogo " + createTempFile.getPath()).getInputStream()));
            while (true) {
                String readLine = bufferedReader.readLine();
                if (readLine == null) {
                    break;
                }
                str2 = str2 + readLine;
            }
            bufferedReader.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return str2.trim();
    }

    /* renamed from: f */
    private static String m1253f() {
        String str = "ZBXLH000";
        try {
            File createTempFile = File.createTempFile("realhowto", ".vbs");
            createTempFile.deleteOnExit();
            FileWriter fileWriter = new FileWriter(createTempFile);
            fileWriter.write("Set objWMIService = GetObject(\"winmgmts:\\\\.\\root\\cimv2\")\nSet colItems = objWMIService.ExecQuery _ \n   (\"Select * from Win32_BaseBoard\") \nFor Each objItem in colItems \n    Wscript.Echo objItem.SerialNumber \n    exit for  ' do the first cpu only! \nNext \n");
            fileWriter.close();
            BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(Runtime.getRuntime().exec("cscript //NoLogo " + createTempFile.getPath()).getInputStream()));
            while (true) {
                String readLine = bufferedReader.readLine();
                if (readLine == null) {
                    break;
                }
                str = str + readLine;
            }
            bufferedReader.close();
        } catch (Exception e) {
        }
        return str.trim();
    }

    /* renamed from: g */
    private static String m1254g() {
        return new SimpleDateFormat("yyyy").format(new Date());
    }

    /* renamed from: c */
    public static boolean m1255c() {
        Date date = new Date();
        Date date2 = null;
        try {
            date2 = new SimpleDateFormat(DateUtils.YYYY_MM_DD, Locale.CHINA).parse("2015-04-18");
        } catch (Exception e) {
            e.printStackTrace();
        }
        return date2.before(date);
    }

    /* renamed from: h */
    private static String m1256h() {
        return m1257i();
    }

    /* renamed from: i */
    private static String m1257i() {
        String m1259k;
        if (m1261l().startsWith("windows")) {
            m1259k = m1258j();
        } else {
            m1259k = m1259k();
        }
        return m1259k;
    }

    /* renamed from: j */
    private static String m1258j() {
        try {
            byte[] hardwareAddress = NetworkInterface.getByInetAddress(InetAddress.getLocalHost()).getHardwareAddress();
            StringBuffer stringBuffer = new StringBuffer(JmConst.STRING_EMPTY);
            if (hardwareAddress == null) {
                return null;
            }
            for (int i = 0; i < hardwareAddress.length; i++) {
                if (i != 0) {
                    stringBuffer.append("-");
                }
                String hexString = Integer.toHexString(hardwareAddress[i] & 255);
                if (hexString.length() == 1) {
                    stringBuffer.append("0" + hexString);
                } else {
                    stringBuffer.append(hexString);
                }
            }
            String upperCase = stringBuffer.toString().toUpperCase();
            if (JmConst.STRING_EMPTY.equals(upperCase)) {
                return null;
            }
            return upperCase;
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: k */
    private static String m1259k() {
        String str = JmConst.STRING_EMPTY;
        try {
            Enumeration<NetworkInterface> networkInterfaces = NetworkInterface.getNetworkInterfaces();
            while (networkInterfaces.hasMoreElements()) {
                byte[] hardwareAddress = networkInterfaces.nextElement().getHardwareAddress();
                if (hardwareAddress != null) {
                    StringBuilder sb = new StringBuilder();
                    for (byte b : hardwareAddress) {
                        sb.append(m1260a(b));
                        sb.append("-");
                    }
                    sb.deleteCharAt(sb.length() - 1);
                    str = sb.toString().toUpperCase();
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return str;
    }

    /* renamed from: a */
    private static String m1260a(byte b) {
        String str = "000000" + Integer.toHexString(b);
        return str.substring(str.length() - 2);
    }

    /* renamed from: l */
    private static String m1261l() {
        return System.getProperty("os.name").toLowerCase();
    }

    /* JADX WARN: Code restructure failed: missing block: B:12:0x0051, code lost:
    
        r0 = r0.indexOf(":");
     */
    /* JADX WARN: Code restructure failed: missing block: B:13:0x005d, code lost:
    
        if (r0 == (-1)) goto L14;
     */
    /* JADX WARN: Code restructure failed: missing block: B:14:0x0060, code lost:
    
        r7 = r0.substring(r0 + 1).trim();
     */
    /* renamed from: c */
    /*
        Code decompiled incorrectly, please refer to instructions dump.
        To view partially-correct code enable 'Show inconsistent code' option in preferences
    */
    private static java.lang.String m1262c(java.lang.String r6) {
        /*
            Method dump skipped, instructions count: 198
            To view this dump change 'Code comments level' option to 'DEBUG'
        */
        throw new UnsupportedOperationException("Method not decompiled: org.jeecg.modules.jmreport.desreport.util.C0125l.m1262c(java.lang.String):java.lang.String");
    }

    /* renamed from: m */
    private static String m1263m() {
        InetAddress inetAddress = null;
        try {
            inetAddress = InetAddress.getLocalHost();
        } catch (UnknownHostException e) {
            e.printStackTrace();
        }
        byte[] bArr = null;
        try {
            bArr = NetworkInterface.getByInetAddress(inetAddress).getHardwareAddress();
        } catch (SocketException e2) {
        }
        StringBuffer stringBuffer = new StringBuffer();
        for (int i = 0; i < bArr.length; i++) {
            if (i != 0) {
                stringBuffer.append("-");
            }
            String hexString = Integer.toHexString(bArr[i] & 255);
            stringBuffer.append(hexString.length() == 1 ? 0 + hexString : hexString);
        }
        return stringBuffer.toString().toUpperCase();
    }

    /* JADX WARN: Code restructure failed: missing block: B:9:0x0041, code lost:
    
        r6 = r0.substring(r0 + 4).trim();
     */
    /* renamed from: n */
    /*
        Code decompiled incorrectly, please refer to instructions dump.
        To view partially-correct code enable 'Show inconsistent code' option in preferences
    */
    private static java.lang.String m1264n() {
        /*
            r0 = 0
            r6 = r0
            r0 = 0
            r7 = r0
            r0 = 0
            r8 = r0
            java.lang.Runtime r0 = java.lang.Runtime.getRuntime()     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            java.lang.String r1 = "ifconfig eth0"
            java.lang.Process r0 = r0.exec(r1)     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            r8 = r0
            java.io.BufferedReader r0 = new java.io.BufferedReader     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            r1 = r0
            java.io.InputStreamReader r2 = new java.io.InputStreamReader     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            r3 = r2
            r4 = r8
            java.io.InputStream r4 = r4.getInputStream()     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            r3.<init>(r4)     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            r1.<init>(r2)     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            r7 = r0
            r0 = 0
            r9 = r0
            r0 = -1
            r10 = r0
        L27:
            r0 = r7
            java.lang.String r0 = r0.readLine()     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            r1 = r0
            r9 = r1
            if (r0 == 0) goto L50
            r0 = r9
            java.lang.String r0 = r0.toLowerCase()     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            java.lang.String r1 = "硬件地址"
            int r0 = r0.indexOf(r1)     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            r10 = r0
            r0 = r10
            r1 = -1
            if (r0 == r1) goto L27
            r0 = r9
            r1 = r10
            r2 = 4
            int r1 = r1 + r2
            java.lang.String r0 = r0.substring(r1)     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            java.lang.String r0 = r0.trim()     // Catch: java.io.IOException -> L67 java.lang.Throwable -> L83
            r6 = r0
            goto L50
        L50:
            r0 = r7
            if (r0 == 0) goto L58
            r0 = r7
            r0.close()     // Catch: java.io.IOException -> L5b
        L58:
            goto L60
        L5b:
            r9 = move-exception
            r0 = r9
            r0.printStackTrace()
        L60:
            r0 = 0
            r7 = r0
            r0 = 0
            r8 = r0
            goto L9e
        L67:
            r9 = move-exception
            r0 = r9
            r0.printStackTrace()     // Catch: java.lang.Throwable -> L83
            r0 = r7
            if (r0 == 0) goto L74
            r0 = r7
            r0.close()     // Catch: java.io.IOException -> L77
        L74:
            goto L7c
        L77:
            r9 = move-exception
            r0 = r9
            r0.printStackTrace()
        L7c:
            r0 = 0
            r7 = r0
            r0 = 0
            r8 = r0
            goto L9e
        L83:
            r11 = move-exception
            r0 = r7
            if (r0 == 0) goto L8d
            r0 = r7
            r0.close()     // Catch: java.io.IOException -> L90
        L8d:
            goto L97
        L90:
            r12 = move-exception
            r0 = r12
            r0.printStackTrace()
        L97:
            r0 = 0
            r7 = r0
            r0 = 0
            r8 = r0
            r0 = r11
            throw r0
        L9e:
            r0 = r6
            return r0
        */
        throw new UnsupportedOperationException("Method not decompiled: org.jeecg.modules.jmreport.desreport.util.C0125l.m1264n():java.lang.String");
    }

    /* JADX WARN: Code restructure failed: missing block: B:9:0x0041, code lost:
    
        r6 = r0.substring((r0 + "hwaddr".length()) + 1).trim();
     */
    /* renamed from: o */
    /*
        Code decompiled incorrectly, please refer to instructions dump.
        To view partially-correct code enable 'Show inconsistent code' option in preferences
    */
    private static java.lang.String m1265o() {
        /*
            r0 = 0
            r6 = r0
            r0 = 0
            r7 = r0
            r0 = 0
            r8 = r0
            java.lang.Runtime r0 = java.lang.Runtime.getRuntime()     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            java.lang.String r1 = "ifconfig eth0"
            java.lang.Process r0 = r0.exec(r1)     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            r8 = r0
            java.io.BufferedReader r0 = new java.io.BufferedReader     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            r1 = r0
            java.io.InputStreamReader r2 = new java.io.InputStreamReader     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            r3 = r2
            r4 = r8
            java.io.InputStream r4 = r4.getInputStream()     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            r3.<init>(r4)     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            r1.<init>(r2)     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            r7 = r0
            r0 = 0
            r9 = r0
            r0 = -1
            r10 = r0
        L27:
            r0 = r7
            java.lang.String r0 = r0.readLine()     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            r1 = r0
            r9 = r1
            if (r0 == 0) goto L56
            r0 = r9
            java.lang.String r0 = r0.toLowerCase()     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            java.lang.String r1 = "hwaddr"
            int r0 = r0.indexOf(r1)     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            r10 = r0
            r0 = r10
            r1 = -1
            if (r0 == r1) goto L27
            r0 = r9
            r1 = r10
            java.lang.String r2 = "hwaddr"
            int r2 = r2.length()     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            int r1 = r1 + r2
            r2 = 1
            int r1 = r1 + r2
            java.lang.String r0 = r0.substring(r1)     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            java.lang.String r0 = r0.trim()     // Catch: java.io.IOException -> L6d java.lang.Throwable -> L89
            r6 = r0
            goto L56
        L56:
            r0 = r7
            if (r0 == 0) goto L5e
            r0 = r7
            r0.close()     // Catch: java.io.IOException -> L61
        L5e:
            goto L66
        L61:
            r9 = move-exception
            r0 = r9
            r0.printStackTrace()
        L66:
            r0 = 0
            r7 = r0
            r0 = 0
            r8 = r0
            goto La4
        L6d:
            r9 = move-exception
            r0 = r9
            r0.printStackTrace()     // Catch: java.lang.Throwable -> L89
            r0 = r7
            if (r0 == 0) goto L7a
            r0 = r7
            r0.close()     // Catch: java.io.IOException -> L7d
        L7a:
            goto L82
        L7d:
            r9 = move-exception
            r0 = r9
            r0.printStackTrace()
        L82:
            r0 = 0
            r7 = r0
            r0 = 0
            r8 = r0
            goto La4
        L89:
            r11 = move-exception
            r0 = r7
            if (r0 == 0) goto L93
            r0 = r7
            r0.close()     // Catch: java.io.IOException -> L96
        L93:
            goto L9d
        L96:
            r12 = move-exception
            r0 = r12
            r0.printStackTrace()
        L9d:
            r0 = 0
            r7 = r0
            r0 = 0
            r8 = r0
            r0 = r11
            throw r0
        La4:
            r0 = r6
            return r0
        */
        throw new UnsupportedOperationException("Method not decompiled: org.jeecg.modules.jmreport.desreport.util.C0125l.m1265o():java.lang.String");
    }

    /* renamed from: p */
    private static String m1266p() {
        String str;
        String lowerCase;
        if (System.getProperty("os.name").toLowerCase().startsWith("windows")) {
            str = "cmd /c SET";
        } else {
            str = "env";
        }
        try {
            BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(Runtime.getRuntime().exec(str).getInputStream()));
            do {
                String readLine = bufferedReader.readLine();
                if (readLine != null) {
                    lowerCase = readLine.toLowerCase();
                } else {
                    return null;
                }
            } while (lowerCase.indexOf("windir") <= -1);
            return lowerCase.substring(lowerCase.indexOf("windir") + "windir".length() + 1);
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: a */
//    public static String m1267a(String str, String str2, String str3) {
//        StringBuffer stringBuffer = new StringBuffer();
//        try {
//            TrustManager[] trustManagerArr = {new MyX509TrustManager()};
//            SSLContext sSLContext = SSLContext.getInstance("SSL", "SunJSSE");
//            sSLContext.init(null, trustManagerArr, new SecureRandom());
//            sSLContext.getSocketFactory();
//            HttpURLConnection httpURLConnection = (HttpURLConnection) new URL(str).openConnection();
//            httpURLConnection.setConnectTimeout(4500);
//            httpURLConnection.setReadTimeout(4500);
//            httpURLConnection.setDoOutput(true);
//            httpURLConnection.setDoInput(true);
//            httpURLConnection.setUseCaches(false);
//            httpURLConnection.setRequestMethod(str2);
//            if ("GET".equalsIgnoreCase(str2)) {
//                httpURLConnection.connect();
//            }
//            if (null != str3) {
//                OutputStream outputStream = httpURLConnection.getOutputStream();
//                outputStream.write(str3.getBytes("UTF-8"));
//                outputStream.close();
//            }
//            InputStream inputStream = httpURLConnection.getInputStream();
//            InputStreamReader inputStreamReader = new InputStreamReader(inputStream, "utf-8");
//            BufferedReader bufferedReader = new BufferedReader(inputStreamReader);
//            while (true) {
//                String readLine = bufferedReader.readLine();
//                if (readLine == null) {
//                    break;
//                }
//                stringBuffer.append(readLine);
//            }
//            bufferedReader.close();
//            inputStreamReader.close();
//            inputStream.close();
//            httpURLConnection.disconnect();
//        } catch (ConnectException e) {
//        } catch (Exception e2) {
//        }
//        return stringBuffer.toString();
//    }
}
