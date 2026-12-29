package org.jeecg.modules.drag.util.p013b;

import com.alibaba.fastjson2.JSONObject;
import freemarker.core.TemplateClassResolver;
import freemarker.template.Configuration;
import freemarker.template.Template;
import freemarker.template.TemplateException;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStreamWriter;
import java.io.StringReader;
import java.io.StringWriter;
import java.util.Map;
import org.jeecgframework.minidao.util.SimpleFormat;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: FreeMarkerUtils.java */
/* renamed from: org.jeecg.modules.drag.util.b.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/b/a.class */
public class FreeMarkerUtils {

    /* renamed from: a */
    private static final Logger f353a = LoggerFactory.getLogger(FreeMarkerUtils.class);

    /* renamed from: a */
    public Template m307a(String str, String str2) throws IOException {
        Configuration configuration = new Configuration(Configuration.DEFAULT_INCOMPATIBLE_IMPROVEMENTS);
        configuration.setNumberFormat("#.##########");
        configuration.setClassForTemplateLoading(getClass(), str2);
        configuration.setDefaultEncoding("UTF-8");
        configuration.setClassicCompatible(true);
        configuration.setNewBuiltinClassResolver(TemplateClassResolver.SAFER_RESOLVER);
        return configuration.getTemplate(str);
    }

    /* renamed from: a */
    public String m308a(String str, String str2, Map<String, Object> map) throws TemplateException, IOException {
        StringWriter stringWriter = new StringWriter();
        m307a(str2, str).process(map, stringWriter);
        return JSONObject.parseObject(stringWriter.toString()).toString();
    }

    /* renamed from: a */
    public void m309a(String str, String str2, Map<String, Object> map, File file) throws TemplateException, IOException {
        BufferedWriter bufferedWriter = new BufferedWriter(new OutputStreamWriter(new FileOutputStream(file), "UTF-8"));
        m307a(str2, str).process(map, bufferedWriter);
        if (null != bufferedWriter) {
            bufferedWriter.close();
        }
    }

    /* renamed from: a */
    public static String m310a(String str, Map<String, Object> map) {
        if (str == null) {
            return null;
        }
        Configuration configuration = new Configuration(Configuration.DEFAULT_INCOMPATIBLE_IMPROVEMENTS);
        configuration.setClassicCompatible(true);
        map.put("DaoFormat", new SimpleFormat());
        configuration.setNewBuiltinClassResolver(TemplateClassResolver.SAFER_RESOLVER);
        StringWriter stringWriter = new StringWriter();
        try {
            f353a.debug("模板内容:{}", str.toString());
            new Template("template", new StringReader(str), configuration).process(map, stringWriter);
            f353a.debug("模板解析结果:{}", stringWriter.toString());
        } catch (IOException e) {
            e.printStackTrace();
        } catch (TemplateException e2) {
            e2.printStackTrace();
        }
        return stringWriter.toString();
    }
}
