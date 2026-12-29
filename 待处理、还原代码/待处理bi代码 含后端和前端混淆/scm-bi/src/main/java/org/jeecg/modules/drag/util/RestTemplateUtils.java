package org.jeecg.modules.drag.util;

import java.nio.charset.StandardCharsets;
import java.util.Map;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.p004b.JeecgPackLoaderUtils;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.http.converter.FormHttpMessageConverter;
import org.springframework.http.converter.StringHttpMessageConverter;
import org.springframework.web.client.RestTemplate;

/* compiled from: RestTemplateUtils.java */
/* renamed from: org.jeecg.modules.drag.util.j */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/j.class */
public class RestTemplateUtils {

    /* renamed from: a */
    private static final RestTemplate f379a;

    /* renamed from: a */
    public static <T> ResponseEntity<T> m469a(String str, Class<T> cls) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, cls);
        return jJcl.a(str, cls);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m470a(String str, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, cls, objArr);
        return jJcl.a(str, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m471a(String str, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, cls, map);
        return jJcl.a(str, cls, map);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m472a(String str, Map<String, String> map, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, map, cls, objArr);
        return jJcl.a(str, map, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m473a(String str, HttpHeaders httpHeaders, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, httpHeaders, cls, objArr);
        return jJcl.a(str, httpHeaders, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m474a(String str, Map<String, String> map, Class<T> cls, Map<String, ?> map2) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, map, cls, map2);
        return jJcl.a(str, map, cls, map2);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m475a(String str, HttpHeaders httpHeaders, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, httpHeaders, cls, map);
        return jJcl.a(str, httpHeaders, cls, map);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m476b(String str, Class<T> cls) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, cls);
        return jJcl.b(str, cls);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m477a(String str, Object obj, Class<T> cls) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, obj, cls);
        return jJcl.a(str, obj, cls);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m478a(String str, Object obj, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, obj, cls, objArr);
        return jJcl.a(str, obj, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m479a(String str, Object obj, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, obj, cls, map);
        return jJcl.a(str, obj, cls, map);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m480a(String str, Map<String, String> map, Object obj, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, map, obj, cls, objArr);
        return jJcl.a(str, map, obj, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m481a(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, httpHeaders, obj, cls, objArr);
        return jJcl.a(str, httpHeaders, obj, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m482a(String str, Map<String, String> map, Object obj, Class<T> cls, Map<String, ?> map2) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, map, obj, cls, map2);
        return jJcl.a(str, map, obj, cls, map2);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m483a(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, httpHeaders, obj, cls, map);
        return jJcl.a(str, httpHeaders, obj, cls, map);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m484a(String str, HttpEntity<?> httpEntity, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, httpEntity, cls, objArr);
        return jJcl.a(str, httpEntity, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m485a(String str, HttpEntity<?> httpEntity, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, httpEntity, cls, map);
        return jJcl.a(str, httpEntity, cls, map);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m486b(String str, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, cls, objArr);
        return jJcl.b(str, cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m487b(String str, Object obj, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, obj, cls, objArr);
        return jJcl.b(str, obj, cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m488b(String str, Object obj, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, obj, cls, map);
        return jJcl.b(str, obj, cls, map);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m489b(String str, Map<String, String> map, Object obj, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, map, obj, cls, objArr);
        return jJcl.b(str, map, obj, cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m490b(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, httpHeaders, obj, cls, objArr);
        return jJcl.b(str, httpHeaders, obj, cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m491b(String str, Map<String, String> map, Object obj, Class<T> cls, Map<String, ?> map2) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, map, obj, cls, map2);
        return jJcl.b(str, map, obj, cls, map2);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m492b(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, httpHeaders, obj, cls, map);
        return jJcl.b(str, httpHeaders, obj, cls, map);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m493b(String str, HttpEntity<?> httpEntity, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, httpEntity, cls, objArr);
        return jJcl.b(str, httpEntity, cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m494b(String str, HttpEntity<?> httpEntity, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, httpEntity, cls, map);
        return jJcl.b(str, httpEntity, cls, map);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m495c(String str, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "c", ResponseEntity.class, null, str, cls, objArr);
        return jJcl.c(str, cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m496b(String str, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, cls, map);
        return jJcl.b(str, cls, map);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m497c(String str, Object obj, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "c", ResponseEntity.class, null, str, obj, cls, objArr);
        return jJcl.c(str, obj, cls, objArr);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m498c(String str, Object obj, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "c", ResponseEntity.class, null, str, obj, cls, map);
        return jJcl.c(str, obj, cls, map);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m499b(String str, Map<String, String> map, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, map, cls, objArr);
        return jJcl.b(str, map, cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m500b(String str, HttpHeaders httpHeaders, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, httpHeaders, cls, objArr);
        return jJcl.b(str, httpHeaders, cls, objArr);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m501b(String str, Map<String, String> map, Class<T> cls, Map<String, ?> map2) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, map, cls, map2);
        return jJcl.b(str, map, cls, map2);
    }

    /* renamed from: b */
    public static <T> ResponseEntity<T> m502b(String str, HttpHeaders httpHeaders, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "b", ResponseEntity.class, null, str, httpHeaders, cls, map);
        return jJcl.b(str, httpHeaders, cls, map);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m503c(String str, Map<String, String> map, Object obj, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "c", ResponseEntity.class, null, str, map, obj, cls, objArr);
        return jJcl.c(str, map, obj, cls, objArr);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m504c(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "c", ResponseEntity.class, null, str, httpHeaders, obj, cls, objArr);
        return jJcl.c(str, httpHeaders, obj, cls, objArr);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m505c(String str, Map<String, String> map, Object obj, Class<T> cls, Map<String, ?> map2) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "c", ResponseEntity.class, null, str, map, obj, cls, map2);
        return jJcl.c(str, map, obj, cls, map2);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m506c(String str, HttpHeaders httpHeaders, Object obj, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "c", ResponseEntity.class, null, str, httpHeaders, obj, cls, map);
        return jJcl.c(str, httpHeaders, obj, cls, map);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m507c(String str, HttpEntity<?> httpEntity, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "c", ResponseEntity.class, null, str, httpEntity, cls, objArr);
        return jJcl.c(str, httpEntity, cls, objArr);
    }

    /* renamed from: c */
    public static <T> ResponseEntity<T> m508c(String str, HttpEntity<?> httpEntity, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "c", ResponseEntity.class, null, str, httpEntity, cls, map);
        return jJcl.c(str, httpEntity, cls, map);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m509a(String str, HttpMethod httpMethod, HttpEntity<?> httpEntity, Class<T> cls, Object... objArr) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, httpMethod, httpEntity, cls, objArr);
        return jJcl.a(str, httpMethod, httpEntity, cls, objArr);
    }

    /* renamed from: a */
    public static <T> ResponseEntity<T> m510a(String str, HttpMethod httpMethod, HttpEntity<?> httpEntity, Class<T> cls, Map<String, ?> map) {
//        return (ResponseEntity) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null, str, httpMethod, httpEntity, cls, map);
        return jJcl.a(str, httpMethod, httpEntity, cls, map);
    }

    public static RestTemplate getRestTemplate() {
//        return (RestTemplate) JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "getRestTemplate", RestTemplate.class, null, null);
        return jJcl.getRestTemplate();
    }

    static {
        SimpleClientHttpRequestFactory simpleClientHttpRequestFactory = new SimpleClientHttpRequestFactory();
        simpleClientHttpRequestFactory.setConnectTimeout(OnlDragConstant.f108p);
        simpleClientHttpRequestFactory.setReadTimeout(OnlDragConstant.f108p);
        f379a = new RestTemplate(simpleClientHttpRequestFactory);
        f379a.getMessageConverters().add(new FormHttpMessageConverter());
        f379a.getMessageConverters().set(1, new StringHttpMessageConverter(StandardCharsets.UTF_8));
    }
}
