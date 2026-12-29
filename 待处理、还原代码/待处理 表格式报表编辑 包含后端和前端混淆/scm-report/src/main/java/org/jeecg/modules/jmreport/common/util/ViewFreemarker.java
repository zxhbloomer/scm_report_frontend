package org.jeecg.modules.jmreport.common.util;

import freemarker.core.TemplateClassResolver;
import freemarker.template.Configuration;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.jmreport.common.interceptor.pdfhelper.JimuReportPdfHelper;
import org.jeecg.modules.jmreport.plugin.utils.JmCustomLogoUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.InitializingBean;

import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.HashMap;
import java.util.Map;

public class ViewFreemarker implements InitializingBean {
    private static final Logger log = LoggerFactory.getLogger(ViewFreemarker.class);
    static final Logger logger = LoggerFactory.getLogger(ViewFreemarker.class);
    private static Configuration TPL_CONFIG;

    public ViewFreemarker() {
    }

//    private static String parseTemplate(String tplName, String encoding, Map<String, Object> paras) {
//        // TODO:此处不明确
////        return a.s(tplName, paras);
//        return null;
//    }

    private static String parseTemplate(String tplName, String encoding, Map<String, Object> paras) {
        try {
            StringWriter stringWriter = new StringWriter();
            TPL_CONFIG.getTemplate(tplName, encoding).process(paras, stringWriter);
            return stringWriter.toString();
        } catch (Exception e) {
            e.printStackTrace();
            return e.toString();
        }
    }

    public static void view(HttpServletRequest request, HttpServletResponse response, String template, Map<String, Object> paras) throws Exception {
        Object[] var12 = new Object[0];
//        Object customLogo = JmPackLoaderUtils.getInstance().invokeMethod("am1yZXBvcnQuZGVzcmVwb3J0LnRlbXBsYXRlLmNvbXBvbmVudHMucXJjb2RlX3F1aWNr", "cGx1Z2luLnV0aWxzLkptQ3VzdG9tTG9nb1V0aWxz", "getCustomLogo", var12);
//        Object customLogo = JmPackLoaderUtils.getInstance().invokeMethod("jmreport.desreport.template.components.qrcode_quick", "plugin.utils.JmCustomLogoUtils", "getCustomLogo", var12);
        Object customLogo = JmCustomLogoUtils.getCustomLogo();
        if (null != customLogo) {
            paras.put("customLogo", customLogo);
        }

//        String var5 = "jmreport.desreport.template.components.bar_ph_setting";
//        String var6 = "common.interceptor.pdfhelper.JimuReportPdfHelper";
//        boolean interceptActivate = (Boolean)JmPackLoaderUtils.getInstance().invokeMethod(var5, var6, "isInterceptActivate", new Object[0]);
        boolean interceptActivate = JimuReportPdfHelper.isInterceptActivate();
        if (!interceptActivate) {
            Object[] var10 = new Object[]{request, response};
//            boolean doPreCheck = (Boolean)JmPackLoaderUtils.getInstance().invokeMethod(var5, var6, "doPreCheck", var10);
            boolean doPreCheck = JimuReportPdfHelper.doPreCheck(request, response);
            if (!doPreCheck) {
                return;
            }
        }

        if (paras == null) {
            paras = new HashMap(5);
        }

        paras.put("request", request);
        paras.put("response", response);
        String content = parseTemplate(template, "UTF-8", paras);
        outputToPage(request, response, content);
    }

    private static void outputToPage(HttpServletRequest request, HttpServletResponse response, String content) throws Exception {
        response.setContentType("text/html");
        response.setHeader("Cache-Control", "no-store");
        response.setHeader("Content-Type", "text/html;charset=UTF-8");
        response.setCharacterEncoding("UTF-8");
        PrintWriter writer = null;

        try {
            if (!response.isCommitted()) {
                writer = response.getWriter();
                writer.println(content);
                writer.flush();
                writer.close();
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            try {
                if (writer != null) {
                    writer.close();
                }
            } catch (Exception e) {
                log.error(e.getMessage(), e);
            }

        }

    }

    public void afterPropertiesSet() throws Exception {
    }

    static {
        TPL_CONFIG = new Configuration(Configuration.DEFAULT_INCOMPATIBLE_IMPROVEMENTS);
        TPL_CONFIG.setClassForTemplateLoading(ViewFreemarker.class, "/templates");
        TPL_CONFIG.setDefaultEncoding("UTF-8");
        TPL_CONFIG.setNewBuiltinClassResolver(TemplateClassResolver.SAFER_RESOLVER);
    }
}
