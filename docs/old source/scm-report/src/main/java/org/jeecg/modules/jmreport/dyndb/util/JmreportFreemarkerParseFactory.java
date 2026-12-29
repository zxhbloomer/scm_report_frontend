package org.jeecg.modules.jmreport.dyndb.util;

import freemarker.cache.StringTemplateLoader;
import freemarker.core.ParseException;
import freemarker.core.TemplateClassResolver;
import freemarker.template.Configuration;
import java.io.StringWriter;
import java.util.Map;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: JmreportFreemarkerParseFactory.java */
/* renamed from: org.jeecg.modules.jmreport.dyndb.util.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/util/a.class */
public class JmreportFreemarkerParseFactory {

    /* renamed from: b */
    private static final String f803b = "utf-8";

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JmreportFreemarkerParseFactory.class);

    /* renamed from: c */
    private static final Configuration f804c = new Configuration(Configuration.DEFAULT_INCOMPATIBLE_IMPROVEMENTS);

    /* renamed from: d */
    private static final Configuration f805d = new Configuration(Configuration.DEFAULT_INCOMPATIBLE_IMPROVEMENTS);

    /* renamed from: e */
    private static StringTemplateLoader f806e = new StringTemplateLoader();

    /* renamed from: f */
    private static final Pattern f807f = Pattern.compile("(?ms)/\\*.*?\\*/|^\\s*//.*?$");

    static {
        f804c.setClassForTemplateLoading(new JmreportFreemarkerParseFactory().getClass(), "/");
        f804c.setNumberFormat("0.#####################");
        f805d.setTemplateLoader(f806e);
        f805d.setNumberFormat("0.#####################");
        f805d.setClassicCompatible(true);
        f805d.setNewBuiltinClassResolver(TemplateClassResolver.SAFER_RESOLVER);
        f804c.setNewBuiltinClassResolver(TemplateClassResolver.SAFER_RESOLVER);
    }

    /* renamed from: a */
    public static boolean m1400a(String str) throws Exception {
        try {
            if (f804c.getTemplate(str, "UTF-8") == null) {
                return false;
            }
            return true;
        } catch (Exception e) {
            if (e instanceof ParseException) {
                log.error(e.getMessage(), e.fillInStackTrace());
                throw new Exception(e);
            }
            return false;
        }
    }

    /* renamed from: a */
    public static String m1401a(String str, Map<String, Object> map) {
        try {
            StringWriter stringWriter = new StringWriter();
            if (f806e.findTemplateSource(JmConst.SQL_ + str.hashCode()) == null) {
                f806e.putTemplate(JmConst.SQL_ + str.hashCode(), str);
            }
            f805d.getTemplate(JmConst.SQL_ + str.hashCode(), f803b).process(map, stringWriter);
            return m1402b(stringWriter.toString());
        } catch (Exception e) {
            log.error(e.getMessage(), e.fillInStackTrace());
            log.error("发送一次的模板key:{ " + str + " }");
            throw new RuntimeException("解析SQL模板异常");
        }
    }

    /* renamed from: b */
    private static String m1402b(String str) {
        String trim = f807f.matcher(str).replaceAll(JmConst.STRING_EMPTY).replaceAll("\\n", " ").replaceAll("\\t", " ").replaceAll("\\s{1,}", " ").trim();
        if (trim.endsWith(JmConst.SQL_WHERE) || trim.endsWith(JmConst.WHERE_SPACE)) {
            trim = trim.substring(0, trim.lastIndexOf(JmConst.SQL_WHERE));
        }
        int i = 0;
        while (true) {
            int indexOfIgnoreCase = OkConvertUtils.indexOfIgnoreCase(trim, JmConst.SQL_WHERE_AND, i);
            i = indexOfIgnoreCase;
            if (indexOfIgnoreCase == -1) {
                break;
            }
            trim = trim.substring(0, i + 5) + trim.substring(i + 9, trim.length());
        }
        int i2 = 0;
        while (true) {
            int indexOfIgnoreCase2 = OkConvertUtils.indexOfIgnoreCase(trim, JmConst.COMMA_WHERE, i2);
            i2 = indexOfIgnoreCase2;
            if (indexOfIgnoreCase2 == -1) {
                break;
            }
            trim = trim.substring(0, i2) + trim.substring(i2 + 1, trim.length());
        }
        if (trim.endsWith(JmConst.COMMA) || trim.endsWith(JmConst.COMMA_SPACE)) {
            trim = trim.substring(0, trim.lastIndexOf(JmConst.COMMA));
        }
        return trim;
    }
}
