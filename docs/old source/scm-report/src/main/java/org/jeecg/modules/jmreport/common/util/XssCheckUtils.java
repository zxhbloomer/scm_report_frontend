package org.jeecg.modules.jmreport.common.util;

import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.util.QueryUtils;

/* compiled from: XssCheckUtils.java */
/* renamed from: org.jeecg.modules.jmreport.common.util.m */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/m.class */
public class XssCheckUtils {

    /* renamed from: a */
    private static final String[] XSS_KEYWORDS = {QueryUtils.SQL_LESS_THAN, "%3C", QueryUtils.SQL_GREATER_THAN, "%3E", "\\(", "%28", "\\)", "%29", "'", "eval\\((.*)\\)"};

    /* renamed from: b */
    private static Pattern[] XSS_PATTERNS = {Pattern.compile("<script>(.*?)</script>", 2), Pattern.compile("src[\r\n]*=[\r\n]*\\'(.*?)\\'", 42), Pattern.compile("src[\r\n]*=[\r\n]*\\\"(.*?)\\\"", 42), Pattern.compile("</script>", 2), Pattern.compile("<script(.*?)>", 42), Pattern.compile("eval\\((.*?)\\)", 42), Pattern.compile("e\u00adxpression\\((.*?)\\)", 42), Pattern.compile("javascript:", 2), Pattern.compile("vbscript:", 2), Pattern.compile("onload(.*?)=", 42)};

    /* renamed from: a */
    public static boolean containsXss(String str) {
        if (str != null) {
            String replaceAll = str.replaceAll(" ", JmConst.STRING_EMPTY);
            for (Pattern pattern : XSS_PATTERNS) {
                if (matchesPattern(replaceAll, pattern) || containsXssKeywords(replaceAll)) {
                    return true;
                }
            }
            return false;
        }
        return false;
    }

    /* renamed from: a */
    private static boolean matchesPattern(String str, Pattern pattern) {
        return pattern.matcher(str).find();
    }

    /* renamed from: b */
    private static boolean containsXssKeywords(String str) {
        for (String str2 : XSS_KEYWORDS) {
            if (Pattern.compile(str2).matcher(str).find()) {
                return true;
            }
        }
        return false;
    }
}
