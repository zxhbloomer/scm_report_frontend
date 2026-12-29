package org.jeecg.modules.p000a.p001a.p002a;

import freemarker.core.TemplateClassResolver;
import freemarker.template.Configuration;
import freemarker.template.Template;
import freemarker.template.TemplateException;
import java.io.IOException;
import java.io.PrintWriter;
import java.io.StringReader;
import java.io.StringWriter;
import java.util.HashMap;
import java.util.Map;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: FreeMarkerUtils.java */
/* renamed from: org.jeecg.modules.a.a.a.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/a/a/a/a.class */
public class FreeMarkerUtils {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(FreeMarkerUtils.class);

    /* renamed from: b */
    private static Configuration f1b = new Configuration(Configuration.DEFAULT_INCOMPATIBLE_IMPROVEMENTS);

    static {
        f1b.setNumberFormat("0.#####################");
        f1b.setClassForTemplateLoading(FreeMarkerUtils.class, "/");
        f1b.setDefaultEncoding("UTF-8");
        f1b.setNewBuiltinClassResolver(TemplateClassResolver.SAFER_RESOLVER);
    }

    /* renamed from: a */
    private static String m0a(String str, String str2, Map<String, Object> map) {
        try {
            StringWriter stringWriter = new StringWriter();
            f1b.getTemplate(str, str2).process(map, stringWriter);
            return stringWriter.toString();
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return e.toString();
        }
    }

    /* renamed from: a */
    public static void m1a(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, String str, Map<String, Object> map) throws Exception {
        if (map == null) {
            map = new HashMap(5);
        }
        map.put("request", httpServletRequest);
        map.put("response", httpServletResponse);
        m2a(httpServletRequest, httpServletResponse, m0a(str, "UTF-8", map));
    }

    /* renamed from: a */
    private static void m2a(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, String str) throws Exception {
        httpServletResponse.setContentType("text/html");
        httpServletResponse.setHeader("Cache-Control", "no-store");
        httpServletResponse.setHeader("Content-Type", "text/html;charset=UTF-8");
        httpServletResponse.setCharacterEncoding("UTF-8");
        PrintWriter printWriter = null;
        try {
            try {
                if (!httpServletResponse.isCommitted()) {
                    printWriter = httpServletResponse.getWriter();
                    printWriter.println(str);
                    printWriter.flush();
                    printWriter.close();
                }
                if (printWriter != null) {
                    try {
                        printWriter.close();
                    } catch (Exception e) {
                        log.error(e.getMessage(), e);
                    }
                }
            } catch (Exception e2) {
                e2.printStackTrace();
                if (printWriter != null) {
                    try {
                        printWriter.close();
                    } catch (Exception e3) {
                        log.error(e3.getMessage(), e3);
                    }
                }
            }
        } catch (Throwable th) {
            if (printWriter != null) {
                try {
                    printWriter.close();
                } catch (Exception e4) {
                    log.error(e4.getMessage(), e4);
                    throw th;
                }
            }
            throw th;
        }
    }

    /* renamed from: a */
    public static String m3a(String str, Map<String, Object> map) {
        if (str == null) {
            return null;
        }
        Configuration configuration = new Configuration(Configuration.DEFAULT_INCOMPATIBLE_IMPROVEMENTS);
        configuration.setNumberFormat("#.#########");
        configuration.setClassicCompatible(true);
        configuration.setNewBuiltinClassResolver(TemplateClassResolver.SAFER_RESOLVER);
        StringWriter stringWriter = new StringWriter();
        try {
            new Template("template", new StringReader(str), configuration).process(map, stringWriter);
        } catch (TemplateException | IOException e) {
            log.error(e.getMessage(), e);
        }
        return stringWriter.toString();
    }
}
