package org.jeecg.modules.jmreport.desreport.util;

import java.io.BufferedInputStream;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.nio.charset.StandardCharsets;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.io.ClassPathResource;

/* compiled from: JsonUtil.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.i */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/i.class */
public class JsonUtil {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JsonUtil.class);

    /* renamed from: a */
    public static void m1212a(String str, String str2, String str3) {
        try {
            File file = new File(str2 + File.separator + str3);
            if (!file.getParentFile().exists()) {
                file.getParentFile().mkdirs();
            }
            file.createNewFile();
            OutputStreamWriter outputStreamWriter = new OutputStreamWriter(new FileOutputStream(file), "UTF-8");
            outputStreamWriter.write(str);
            outputStreamWriter.flush();
            outputStreamWriter.close();
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            throw new JimuReportException("json文件生成失败，查看文件路径是否正确");
        }
    }

    /* renamed from: a */
    public String m1213a(String str, String str2) {
        String m1215a = m1215a(JmConst.MAP_STATIC_JSON_PATH + File.separator + str2);
        if (OkConvertUtils.isEmpty(m1215a)) {
            m1215a = m1214b(str, str2);
        }
        return m1215a;
    }

    /* renamed from: b */
    public String m1214b(String str, String str2) {
        try {
            return m1216a(new BufferedInputStream(new FileInputStream(str + File.separator + str2)));
        } catch (IOException e) {
            log.error(e.getMessage(), e);
            return JmConst.STRING_EMPTY;
        }
    }

    /* renamed from: a */
    public String m1215a(String str) {
        try {
            return m1216a(new ClassPathResource(str).getInputStream());
        } catch (IOException e) {
            log.error(e.getMessage(), e);
            return JmConst.STRING_EMPTY;
        }
    }

    /* renamed from: a */
    public static String m1216a(InputStream inputStream) {
        BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(inputStream, StandardCharsets.UTF_8));
        StringBuilder sb = new StringBuilder();
        while (true) {
            try {
                String readLine = bufferedReader.readLine();
                if (readLine != null) {
                    sb.append(readLine);
                } else {
                    inputStream.close();
                    return sb.toString();
                }
            } catch (IOException e) {
                log.error(e.getMessage(), e);
                return JmConst.STRING_EMPTY;
            }
        }
    }
}
