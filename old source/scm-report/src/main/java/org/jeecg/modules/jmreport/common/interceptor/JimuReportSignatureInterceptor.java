package org.jeecg.modules.jmreport.common.interceptor;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONObject;
import java.io.IOException;
import java.io.PrintWriter;
import java.io.UnsupportedEncodingException;
import java.net.URLDecoder;
import java.util.SortedMap;
import java.util.TreeMap;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.common.util.wrapper.BodyReaderHttpServletRequestWrapper;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.env.Environment;
import org.springframework.util.DigestUtils;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.servlet.HandlerInterceptor;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/interceptor/JimuReportSignatureInterceptor.class */
public class JimuReportSignatureInterceptor implements HandlerInterceptor {
    private static final Logger log = LoggerFactory.getLogger(JimuReportSignatureInterceptor.class);
    public static final String X_SIGN = "X-Sign";
    public static final String X_TIMESTAMP = "X-TIMESTAMP";
    public static final String DEFAULT_SECRET = "aa05f1c54d63749eda95f9fa6d49v442a";
    private static final long MAX_EXPIRE = 300;

    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        if (isSafeMode((JmReportBaseConfig) JimuSpringContextUtils.getBean(JmReportBaseConfig.class)).booleanValue()) {
            String header = request.getHeader(X_TIMESTAMP);
            String header2 = request.getHeader(X_SIGN);
            if (System.currentTimeMillis() - Long.valueOf(Long.parseLong(header)).longValue() > 300000) {
                log.error("签名验证失败:X-TIMESTAMP已过期，注意系统时间和服务器时间是否有误差！");
                error(response, "签名验证失败:X-TIMESTAMP已过期");
                return false;
            }
            BodyReaderHttpServletRequestWrapper bodyReaderHttpServletRequestWrapper = new BodyReaderHttpServletRequestWrapper(request);
            if (!DigestUtils.md5DigestAsHex((JSONObject.toJSONString(getQueryParams(bodyReaderHttpServletRequestWrapper)) + DEFAULT_SECRET).getBytes()).toUpperCase().equals(header2)) {
                log.error("签名校验失败！Header Sign : {},请求地址：{}", header2, bodyReaderHttpServletRequestWrapper.getRequestURL().toString());
                error(response, "签名校验失败，参数有误！");
                return false;
            }
            return true;
        }
        return true;
    }

    private void error(HttpServletResponse response, String msg) throws IOException {
        response.setCharacterEncoding("UTF-8");
        response.setContentType("application/json; charset=utf-8");
        PrintWriter writer = response.getWriter();
        Result<Object> error = Result.error(msg);
        error.setCode(1001);
        writer.print(JSON.toJSON(error));
    }

    private SortedMap<String, String> getQueryParams(BodyReaderHttpServletRequestWrapper request) {
        TreeMap treeMap = new TreeMap();
        String queryString = request.getQueryString();
        if (OkConvertUtils.isNotEmpty(queryString)) {
            String str = JmConst.STRING_EMPTY;
            try {
                str = URLDecoder.decode(queryString, "utf-8");
            } catch (UnsupportedEncodingException e) {
                e.printStackTrace();
            }
            for (String str2 : str.split(JmConst.ALSO)) {
                int indexOf = str2.indexOf("=");
                treeMap.put(str2.substring(0, indexOf), str2.substring(indexOf + 1));
            }
        }
        if (RequestMethod.POST.name().equals(request.getMethod())) {
            String body = request.getBody();
            if (OkConvertUtils.isNotEmpty(body)) {
                JSONObject parseObject = JSON.parseObject(body);
                for (String str3 : parseObject.keySet()) {
                    treeMap.put(str3, parseObject.getString(str3));
                }
            }
        }
        return treeMap;
    }

    private Boolean isSafeMode(JmReportBaseConfig jmConfig) {
        Boolean valueOf = Boolean.valueOf(jmConfig.getFirewall() != null ? jmConfig.getFirewall().getDataSourceSafe().booleanValue() : false);
        if (valueOf == null) {
            Environment environment = (Environment) JimuSpringContextUtils.getBean(Environment.class);
            valueOf = (Boolean) environment.getProperty("jeecg.safeMode", Boolean.class, false);
            if (valueOf == null) {
                valueOf = (Boolean) environment.getProperty("jeecg.firewall.dataSourceSafe", Boolean.class, false);
            }
        }
        return valueOf;
    }

    private String getSignatureSecret(JmReportBaseConfig jmConfig) {
        String signatureSecret = jmConfig.getSignatureSecret();
        if (signatureSecret == null) {
            signatureSecret = (String) ((Environment) JimuSpringContextUtils.getBean(Environment.class)).getProperty("jeecg.signatureSecret", String.class, DEFAULT_SECRET);
        }
        return signatureSecret;
    }
}
