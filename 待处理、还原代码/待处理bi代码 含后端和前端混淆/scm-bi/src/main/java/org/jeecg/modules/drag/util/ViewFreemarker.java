package org.jeecg.modules.drag.util;

import freemarker.core.TemplateClassResolver;
import freemarker.template.Configuration;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.HashMap;
import java.util.Map;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.drag.p004b.JeecgPackLoaderUtils;
import org.jeecg.modules.p000a.p001a.p002a.FreeMarkerUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.InitializingBean;

/* compiled from: ViewFreemarker.java */
/* renamed from: org.jeecg.modules.drag.util.n */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/n.class */
public class ViewFreemarker implements InitializingBean {

    /* renamed from: b */
    private static final Logger log = LoggerFactory.getLogger(ViewFreemarker.class);

    /* renamed from: a */
    static final Logger logger = LoggerFactory.getLogger(ViewFreemarker.class);

    /* renamed from: c */
    private static Configuration freeMarkerConfig = new Configuration(Configuration.DEFAULT_INCOMPATIBLE_IMPROVEMENTS);

    /**
     * 处理模板并返回结果字符串
     * @param tplName
     * @param encoding
     * @param paras
     * @return
     */
    /* renamed from: a */
    private static String parseTemplate(String tplName, String encoding, Map<String, Object> paras) {
//        return FreeMarkerUtils.m3a(JeecgPackLoaderUtils.decryptString(tplName), paras);
        try {
            StringWriter stringWriter = new StringWriter();
            freeMarkerConfig.getTemplate(tplName, encoding).process(paras, stringWriter);
            return stringWriter.toString();
        } catch (Exception e) {
            e.printStackTrace();
            return e.toString();
        }
    }

    static {
        freeMarkerConfig.setClassForTemplateLoading(ViewFreemarker.class, "/");
        freeMarkerConfig.setDefaultEncoding("UTF-8");
        freeMarkerConfig.setNewBuiltinClassResolver(TemplateClassResolver.SAFER_RESOLVER);
    }

    /**
     * 处理请求并返回结果
     * @param httpServletRequest
     * @param httpServletResponse
     * @param str
     * @param map
     * @throws Exception
     */
    /* renamed from: a */
    public static void handleRequest(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, String str, Map<String, Object> map) throws Exception {
        if (logger.isDebugEnabled()) {
            logger.debug("Freemarker loading：" + str);
        }
        if (map == null) {
            map = new HashMap(5);
        }
        map.put("request", httpServletRequest);
        map.put("response", httpServletResponse);
        renderResponse(httpServletRequest, httpServletResponse, parseTemplate(str, "UTF-8", map));
    }

    /**
     * 渲染响应
     * @param httpServletRequest
     * @param httpServletResponse
     * @param str
     * @throws Exception
     */
    /* renamed from: a */
    private static void renderResponse(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, String str) throws Exception {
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

    public void afterPropertiesSet() throws Exception {
    }
}
