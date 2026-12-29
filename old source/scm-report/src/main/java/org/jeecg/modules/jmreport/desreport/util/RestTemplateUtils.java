package org.jeecg.modules.jmreport.desreport.util;

import java.nio.charset.StandardCharsets;
import java.security.KeyManagementException;
import java.security.KeyStore;
import java.security.KeyStoreException;
import java.security.NoSuchAlgorithmException;
import java.security.cert.CertificateException;
import java.security.cert.X509Certificate;
import java.util.Map;
import javax.net.ssl.SSLContext;

import org.apache.hc.client5.http.impl.classic.CloseableHttpClient;
import org.apache.hc.client5.http.impl.classic.HttpClients;
import org.apache.hc.client5.http.impl.io.PoolingHttpClientConnectionManagerBuilder;
import org.apache.hc.client5.http.ssl.SSLConnectionSocketFactory;

import org.apache.http.ssl.SSLContexts;
import org.apache.http.ssl.TrustStrategy;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.http.client.HttpComponentsClientHttpRequestFactory;
import org.springframework.http.converter.FormHttpMessageConverter;
import org.springframework.http.converter.StringHttpMessageConverter;
import org.springframework.web.client.RestTemplate;

/* compiled from: RestTemplateUtils.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.q */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/q.class */
public class RestTemplateUtils {

    /* renamed from: a */
    private static final RestTemplate f714a;

    static {
        Integer connectTimeout = ((JmReportBaseConfig) JimuSpringContextUtils.getBean(JmReportBaseConfig.class)).getConnectTimeout();
        if (OkConvertUtils.isEmpty(connectTimeout)) {
            connectTimeout = 5000;
        }
//        HttpComponentsClientHttpRequestFactory httpComponentsClientHttpRequestFactory = new HttpComponentsClientHttpRequestFactory();
//        httpComponentsClientHttpRequestFactory.setHttpClient(getHttpsClient());
//        httpComponentsClientHttpRequestFactory.setConnectTimeout(connectTimeout.intValue());
//        httpComponentsClientHttpRequestFactory.setReadTimeout(connectTimeout.intValue());
//        f714a = new RestTemplate(httpComponentsClientHttpRequestFactory);
//        f714a.getMessageConverters().add(new FormHttpMessageConverter());
//        f714a.getMessageConverters().set(1, new StringHttpMessageConverter(StandardCharsets.UTF_8));
        HttpComponentsClientHttpRequestFactory httpComponentsClientHttpRequestFactory = new HttpComponentsClientHttpRequestFactory();
        httpComponentsClientHttpRequestFactory.setHttpClient(getHttpsClient());
        httpComponentsClientHttpRequestFactory.setConnectTimeout(connectTimeout.intValue());
        f714a = new RestTemplate(httpComponentsClientHttpRequestFactory);
        f714a.getMessageConverters().add(new FormHttpMessageConverter());
        f714a.getMessageConverters().set(1, new StringHttpMessageConverter(StandardCharsets.UTF_8));
    }

    public static CloseableHttpClient getHttpsClient() {
        SSLContext sSLContext = null;
        try {
            sSLContext = SSLContexts.custom().loadTrustMaterial((KeyStore) null, new TrustStrategy() { // from class: org.jeecg.modules.jmreport.desreport.util.q.1
                public boolean isTrusted(X509Certificate[] x509Certificates, String s) throws CertificateException {
                    return true;
                }
            }).build();
        } catch (KeyManagementException e) {
            e.getStackTrace();
        } catch (KeyStoreException e2) {
            e2.getStackTrace();
        } catch (NoSuchAlgorithmException e3) {
            e3.getStackTrace();
        }
//        return HttpClients.custom().setSSLContext(sSLContext).setSSLHostnameVerifier(new NoopHostnameVerifier()).build();
        return HttpClients.custom().setConnectionManager(PoolingHttpClientConnectionManagerBuilder.create().setSSLSocketFactory(new SSLConnectionSocketFactory(sSLContext)).build()).build();
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1275a(String str, Class<T> cls) {
        return f714a.getForEntity(str, cls, new Object[0]);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1276a(String str, Class<T> cls, Object... objArr) {
        return f714a.getForEntity(str, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1277a(String str, Class<T> cls, Map<String, ?> map) {
        return f714a.getForEntity(str, cls, map);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1278a(String str, Map<String, String> map, Class<T> cls, Object... objArr) {
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setAll(map);
        return m1279a(str, httpHeaders, (Class) cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1279a(String str, HttpHeaders httpHeaders, Class<T> cls, Object... objArr) {
        return m1315a(str, HttpMethod.GET, (HttpEntity<?>) new HttpEntity(httpHeaders), cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1280a(String str, Map<String, String> map, Class<T> cls, Map<String, ?> map2) {
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setAll(map);
        return m1281a(str, httpHeaders, (Class) cls, map2);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1281a(String str, HttpHeaders httpHeaders, Class<T> cls, Map<String, ?> map) {
        return m1316a(str, HttpMethod.GET, (HttpEntity<?>) new HttpEntity(httpHeaders), cls, map);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1282b(String str, Class<T> cls) {
        return f714a.postForEntity(str, HttpEntity.EMPTY, cls, new Object[0]);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1283a(String str, Object obj, Class<T> cls) {
        return f714a.postForEntity(str, obj, cls, new Object[0]);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1284a(String str, Object obj, Class<T> cls, Object... objArr) {
        return f714a.postForEntity(str, obj, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1285a(String str, Object obj, Class<T> cls, Map<String, ?> map) {
        return f714a.postForEntity(str, obj, cls, map);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1286a(String str, Map<String, String> map, Object obj, Class<T> cls, Object... objArr) {
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setAll(map);
        return m1287a(str, httpHeaders, obj, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1287a(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Object... objArr) {
        return m1290a(str, (HttpEntity<?>) new HttpEntity(obj, httpHeaders), (Class) cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1288a(String str, Map<String, String> map, Object obj, Class<T> cls, Map<String, ?> map2) {
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setAll(map);
        return m1289a(str, httpHeaders, obj, cls, map2);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1289a(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Map<String, ?> map) {
        return m1291a(str, (HttpEntity<?>) new HttpEntity(obj, httpHeaders), (Class) cls, map);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1290a(String str, HttpEntity<?> httpEntity, Class<T> cls, Object... objArr) {
        return f714a.exchange(str, HttpMethod.POST, httpEntity, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1291a(String str, HttpEntity<?> httpEntity, Class<T> cls, Map<String, ?> map) {
        return f714a.exchange(str, HttpMethod.POST, httpEntity, cls, map);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1292b(String str, Class<T> cls, Object... objArr) {
        return m1299b(str, (HttpEntity<?>) HttpEntity.EMPTY, (Class) cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1293b(String str, Object obj, Class<T> cls, Object... objArr) {
        return m1299b(str, (HttpEntity<?>) new HttpEntity(obj), (Class) cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1294b(String str, Object obj, Class<T> cls, Map<String, ?> map) {
        return m1300b(str, (HttpEntity<?>) new HttpEntity(obj), (Class) cls, map);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1295b(String str, Map<String, String> map, Object obj, Class<T> cls, Object... objArr) {
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setAll(map);
        return m1296b(str, httpHeaders, obj, cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1296b(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Object... objArr) {
        return m1299b(str, (HttpEntity<?>) new HttpEntity(obj, httpHeaders), (Class) cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1297b(String str, Map<String, String> map, Object obj, Class<T> cls, Map<String, ?> map2) {
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setAll(map);
        return m1298b(str, httpHeaders, obj, cls, map2);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1298b(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Map<String, ?> map) {
        return m1300b(str, (HttpEntity<?>) new HttpEntity(obj, httpHeaders), (Class) cls, map);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1299b(String str, HttpEntity<?> httpEntity, Class<T> cls, Object... objArr) {
        return f714a.exchange(str, HttpMethod.PUT, httpEntity, cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1300b(String str, HttpEntity<?> httpEntity, Class<T> cls, Map<String, ?> map) {
        return f714a.exchange(str, HttpMethod.PUT, httpEntity, cls, map);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m1301c(String str, Class<T> cls, Object... objArr) {
        return m1313c(str, (HttpEntity<?>) HttpEntity.EMPTY, (Class) cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1302b(String str, Class<T> cls, Map<String, ?> map) {
        return m1314c(str, (HttpEntity<?>) HttpEntity.EMPTY, (Class) cls, map);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m1303c(String str, Object obj, Class<T> cls, Object... objArr) {
        return m1313c(str, (HttpEntity<?>) new HttpEntity(obj), (Class) cls, objArr);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m1304c(String str, Object obj, Class<T> cls, Map<String, ?> map) {
        return m1314c(str, (HttpEntity<?>) new HttpEntity(obj), (Class) cls, map);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1305b(String str, Map<String, String> map, Class<T> cls, Object... objArr) {
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setAll(map);
        return m1306b(str, httpHeaders, (Class) cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1306b(String str, HttpHeaders httpHeaders, Class<T> cls, Object... objArr) {
        return m1313c(str, (HttpEntity<?>) new HttpEntity(httpHeaders), (Class) cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1307b(String str, Map<String, String> map, Class<T> cls, Map<String, ?> map2) {
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setAll(map);
        return m1308b(str, httpHeaders, (Class) cls, map2);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m1308b(String str, HttpHeaders httpHeaders, Class<T> cls, Map<String, ?> map) {
        return m1314c(str, (HttpEntity<?>) new HttpEntity(httpHeaders), (Class) cls, map);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m1309c(String str, Map<String, String> map, Object obj, Class<T> cls, Object... objArr) {
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setAll(map);
        return m1310c(str, httpHeaders, obj, cls, objArr);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m1310c(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Object... objArr) {
        return m1313c(str, (HttpEntity<?>) new HttpEntity(obj, httpHeaders), (Class) cls, objArr);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m1311c(String str, Map<String, String> map, Object obj, Class<T> cls, Map<String, ?> map2) {
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setAll(map);
        return m1312c(str, httpHeaders, obj, cls, map2);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m1312c(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Map<String, ?> map) {
        return m1314c(str, (HttpEntity<?>) new HttpEntity(obj, httpHeaders), (Class) cls, map);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m1313c(String str, HttpEntity<?> httpEntity, Class<T> cls, Object... objArr) {
        return f714a.exchange(str, HttpMethod.DELETE, httpEntity, cls, objArr);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m1314c(String str, HttpEntity<?> httpEntity, Class<T> cls, Map<String, ?> map) {
        return f714a.exchange(str, HttpMethod.DELETE, httpEntity, cls, map);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1315a(String str, HttpMethod httpMethod, HttpEntity<?> httpEntity, Class<T> cls, Object... objArr) {
        return f714a.exchange(str, httpMethod, httpEntity, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m1316a(String str, HttpMethod httpMethod, HttpEntity<?> httpEntity, Class<T> cls, Map<String, ?> map) {
        return f714a.exchange(str, httpMethod, httpEntity, cls, map);
    }

    public static RestTemplate getRestTemplate() {
        return f714a;
    }
}
