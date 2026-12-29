package org.jeecg.modules.jmreport.desreport.util;

import com.alibaba.fastjson2.JSONObject;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URL;
import java.security.KeyManagementException;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.security.cert.CertificateException;
import java.security.cert.X509Certificate;
import javax.net.ssl.HostnameVerifier;
import javax.net.ssl.HttpsURLConnection;
import javax.net.ssl.KeyManager;
import javax.net.ssl.SSLContext;
import javax.net.ssl.SSLSession;
import javax.net.ssl.SSLSocketFactory;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509TrustManager;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.jmreport.common.util.wrapper.BodyReaderHttpServletRequestWrapper;

/* compiled from: HttpsUtils.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.e */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/e.class */
public class HttpsUtils {

    /* compiled from: HttpsUtils.java */
    /* renamed from: org.jeecg.modules.jmreport.desreport.util.e$a */
    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/e$a.class */
    private static final class CustomX509TrustManager implements X509TrustManager {
        private CustomX509TrustManager() {
        }

        @Override // javax.net.ssl.X509TrustManager
        public void checkClientTrusted(X509Certificate[] chain, String authType) throws CertificateException {
        }

        @Override // javax.net.ssl.X509TrustManager
        public void checkServerTrusted(X509Certificate[] chain, String authType) throws CertificateException {
        }

        @Override // javax.net.ssl.X509TrustManager
        public X509Certificate[] getAcceptedIssuers() {
            return null;
        }
    }

    /* renamed from: b */
    private static HttpsURLConnection createHttpsConnection(String str, String str2) throws IOException {
        SSLContext sSLContext = null;
        try {
            sSLContext = SSLContext.getInstance("TLS");
            sSLContext.init(new KeyManager[0], new TrustManager[]{new CustomX509TrustManager()}, new SecureRandom());
        } catch (KeyManagementException e) {
            e.printStackTrace();
        } catch (NoSuchAlgorithmException e2) {
            e2.printStackTrace();
        }
        SSLSocketFactory socketFactory = sSLContext.getSocketFactory();
        HttpsURLConnection httpsURLConnection = (HttpsURLConnection) new URL(str).openConnection();
        httpsURLConnection.setSSLSocketFactory(socketFactory);
        httpsURLConnection.setHostnameVerifier(new HostnameVerifier() { // from class: org.jeecg.modules.jmreport.desreport.util.e.1
            @Override // javax.net.ssl.HostnameVerifier
            public boolean verify(String arg0, SSLSession arg1) {
                return true;
            }
        });
        httpsURLConnection.setRequestMethod(str2);
        httpsURLConnection.setDoInput(true);
        httpsURLConnection.setDoOutput(true);
        return httpsURLConnection;
    }

    /* renamed from: a */
    private static byte[] readInputStreamToByteArray(InputStream inputStream) throws IOException {
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        byte[] bArr = new byte[1024];
        while (true) {
            int read = inputStream.read(bArr);
            if (read != -1) {
                byteArrayOutputStream.write(bArr, 0, read);
            } else {
                byte[] byteArray = byteArrayOutputStream.toByteArray();
                byteArrayOutputStream.close();
                inputStream.close();
                return byteArray;
            }
        }
    }

    /* renamed from: a */
    private static void writeByteArrayToOutputStream(OutputStream outputStream, byte[] bArr) throws IOException {
        ByteArrayInputStream byteArrayInputStream = new ByteArrayInputStream(bArr);
        byte[] bArr2 = new byte[1024];
        while (true) {
            int read = byteArrayInputStream.read(bArr2);
            if (read != -1) {
                outputStream.write(bArr2, 0, read);
            } else {
                outputStream.flush();
                outputStream.close();
                byteArrayInputStream.close();
                return;
            }
        }
    }

    /* renamed from: a */
    public static byte[] getBytesFromUrl(String str) throws IOException {
        return readInputStreamToByteArray(createHttpsConnection(str, "GET").getInputStream());
    }

    /* renamed from: a */
    public static byte[] postBytesToUrl(String str, String str2) throws IOException {
        HttpsURLConnection m1136b = createHttpsConnection(str, "POST");
        writeByteArrayToOutputStream(m1136b.getOutputStream(), str2.getBytes());
        return readInputStreamToByteArray(m1136b.getInputStream());
    }

    /* renamed from: a */
    public static String getJsonFieldFromRequest(HttpServletRequest httpServletRequest, String str) {
        if (httpServletRequest.getContentType() != null && httpServletRequest.getContentType().contains("application/json")) {
            return JSONObject.parseObject(new BodyReaderHttpServletRequestWrapper(httpServletRequest).getBody()).getString(str);
        }
        return null;
    }
}
