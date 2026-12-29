package org.jeecg.modules.jmreport.common.interceptor.pdfhelper;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONObject;
import java.io.IOException;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import java.sql.SQLException;
import java.text.MessageFormat;
import java.util.Arrays;
import java.util.Base64;
import java.util.Collection;
import java.util.Collections;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.common.util.wrapper.BodyReaderHttpServletRequestWrapper;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class JimuReportPdfHelper {
    private static final Logger log = LoggerFactory.getLogger(JimuReportPdfHelper.class);
    private static IJimuReportService jmReportService;
    private static IJmReportDbService reportDbService;
    private static IJmReportDbSourceService jmReportDbSourceService;
    private static final int DATASOURCE_LIMIT_NUM = 200;
    private static final int DATASET_LIMIT_NUM = 50000;
    private static final int JM_REPORT_LIMIT_NUM = 10000;
    private static final int JM_FORM_REPORT_LIMIT_NUM = 100;
    private static final int TABLE_LIMIT_NUM = 1000;
    private static final int REQUEST_LIMIT_NUM = 1000;
    private static Boolean IS_USED_BY_JEECG = false;
    private static final ConcurrentHashMap<String, Long> requestCountMap;
    private static boolean interceptActivate;
    private static final Map<String, List<String>> interceptPaths;

    public JimuReportPdfHelper() {
    }

    /**
     * 返回 interceptActivate 的值，判断拦截功能是否被激活。
     * @return
     */
    public static boolean isInterceptActivate() {
        return interceptActivate;
    }

    /**
     * 激活拦截功能并返回需要拦截的 URL 列表
     * @return
     */
    public static List<String> jimuReportInterceptUrls() {
        interceptActivate = true;
        return (List)interceptPaths.values().stream().flatMap(Collection::stream).collect(Collectors.toList());
    }

    /**
     * 对特定请求进行预处理检查，检查是否超过请求频率限制、报告限制、数据源限制等，返回布尔值决定是否允许请求通过。
     * @param request
     * @param response
     * @return
     * @throws SQLException
     */
    public static Boolean doPreCheck(HttpServletRequest request, HttpServletResponse response) throws SQLException {
//        if (IS_USED_BY_JEECG) {
//            return true;
//        } else {
//            String requestURI = request.getRequestURI();
//            if (requestURI.contains("?")) {
//                requestURI = requestURI.substring(0, requestURI.indexOf("?"));
//            }
//
//            if (matchPaths(requestURI, "LIMIT_REQUEST")) {
//                if (!limitRequestFrequency(request)) {
////                    String encodedString = "6K+35rGC6L+H5LqO6aKR57mB77yM6K+35Y2H57qn5ZWG5Lia54mIISA8YSBocmVmPSJodHRwOi8vd3d3LmppbXVyZXBvcnQuY29tL3ZpcCI+56uL5Yi75Y2H57qnPC9hPg==";
//                    String encodedString = "请求过于频繁，请升级商业版! <a href=\"http://www.jimureport.com/vip\">立刻升级</a>";
//                    return errorTip(response, 429, encodedString, 1, false);
//                }
//            } else {
//                String encodedString;
//                if (matchPaths(requestURI, "LIMIT_REPORT")) {
//                    if (jmReportService == null) {
//                        jmReportService = (IJimuReportService)JimuSpringContextUtils.getBean(IJimuReportService.class);
//                    }
//
//                    Boolean isSubmitForm = null;
//                    if (request.getRequestURI().equals("/jmreport/save") && request instanceof BodyReaderHttpServletRequestWrapper) {
//                        BodyReaderHttpServletRequestWrapper wrapper = new BodyReaderHttpServletRequestWrapper(request);
//                        encodedString = wrapper.getBody();
//                        if (OkConvertUtils.isNotEmpty(encodedString)) {
//                            JSONObject bodyJson = JSONObject.parseObject(encodedString);
//                            if (bodyJson != null && bodyJson.containsKey("designerObj")) {
//                                JSONObject designObj = bodyJson.getJSONObject("designerObj");
//                                if (designObj != null && designObj.containsKey("submitForm")) {
//                                    isSubmitForm = designObj.getBoolean("submitForm");
//                                }
//                            }
//                        }
//                    }
//
//                    Integer count = jmReportService.getCount();
//                    if (count >= 10000 && (isSubmitForm == null || !isSubmitForm)) {
////                        encodedString = "5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5Yib5bu6ezB95Liq5oql6KGoIQ==";
//                        encodedString = "保存失败，免费版最多创建{0}个报表!";
//                        return errorTip(response, 500, encodedString, 10000, true);
//                    }
//
//                    count = jmReportService.getSubmitFormCount();
//                    if (count >= 100 && isSubmitForm != null && isSubmitForm) {
////                        encodedString = "5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5Yib5bu6ezB95Liq5Zyo57q/5aGr5oqlIQ==";
//                        encodedString = "保存失败，免费版最多创建{0}个在线填报!";
//                        return errorTip(response, 500, encodedString, 100, true);
//                    }
//                } else {
//                    Integer datasetCount;
//                    String encodedString2;
//                    if (matchPaths(requestURI, "LIMIT_DATASOURCE")) {
//                        if (jmReportDbSourceService == null) {
//                            jmReportDbSourceService = (IJmReportDbSourceService)JimuSpringContextUtils.getBean(IJmReportDbSourceService.class);
//                        }
//
//                        datasetCount = jmReportDbSourceService.getCount();
//                        if (datasetCount >= 200) {
////                            encodedString2 = "5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5Yib5bu6ezB95p2h5pWw5o2u5rqQ6L+e5o6l77yB";
//                            encodedString2 = "保存失败，免费版最多创建{0}条数据源连接！";
//                            return errorTip(response, 500, encodedString2, 200, true);
//                        }
//
//                        int tableNum = jmReportDbSourceService.getTableNum();
//                        if (tableNum >= 1000) {
////                            encodedString = "5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5pSv5oyBezB95Liq5pWw5o2u5bqT6KGoIQ==";
//                            encodedString = "保存失败，免费版最多支持{0}个数据库表!";
//                            return errorTip(response, 500, encodedString, 1000, true);
//                        }
//                    } else if (matchPaths(requestURI, "LIMIT_DB")) {
//                        if (reportDbService == null) {
//                            reportDbService = (IJmReportDbService)JimuSpringContextUtils.getBean(IJmReportDbService.class);
//                        }
//
//                        datasetCount = reportDbService.getDbCount();
//                        if (datasetCount >= 50000) {
////                            encodedString = "5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5Yib5bu6ezB95p2h5pWw5o2u6ZuGIQ==";
//                            encodedString = "保存失败，免费版最多创建{0}条数据集!";
//                            return errorTip(response, 500, encodedString, 50000, true);
//                        }
//                    }
//                }
//            }
//
//            return true;
//        }
        return true;
    }

    /**
     * 判断给定的请求 URI 是否匹配拦截路径中的某一个。
     * @param uri
     * @param key
     * @return
     */
    private static boolean matchPaths(String uri, String key) {
        if (!interceptPaths.containsKey(key)) {
            return false;
        } else {
            List<String> urls = (List)interceptPaths.get(key);
            Iterator var3 = urls.iterator();

            boolean matches;
            do {
                if (!var3.hasNext()) {
                    return false;
                }

                String url = (String)var3.next();
                matches = uri.matches(url.contains("**") ? url.replaceAll("\\*\\*", "\\\\w+") : url);
            } while(!matches);

            return true;
        }
    }

    /**
     * 发送错误提示信息给客户端，可以是 JSON 格式或 HTML 格式，主要用于请求频率或数量超限的提示。
     * @param response
     * @param errCode
     * @param msg
     * @param num
     * @param isJson
     * @return
     */
    private static boolean errorTip(HttpServletResponse response, int errCode, String msg, int num, boolean isJson) {
        String decodedString = new String(Base64.getDecoder().decode(msg), StandardCharsets.UTF_8);
        String tipMsg = MessageFormat.format(decodedString, num);
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = null;

        try {
            out = response.getWriter();
            if (isJson) {
                response.setContentType("application/json; charset=utf-8");
                out.print(JSON.toJSON(Result.error(errCode, tipMsg)));
            } else {
                response.setContentType("text/html");
                response.setHeader("Cache-Control", "no-store");
                response.setHeader("Content-Type", "text/html;charset=UTF-8");
                out.print(tipMsg);
            }
        } catch (IOException var9) {
            IOException e = var9;
            log.error(e.getMessage(), e);
        }

        return false;
    }

    /**
     * 限制请求频率，判断客户端是否频繁请求相同资源，如果请求频率超过限制则返回 false。
     * @param request
     * @return
     */
    private static boolean limitRequestFrequency(HttpServletRequest request) {
        String ip = request.getRemoteAddr();
        String uri = request.getRequestURI();
        if (uri.contains("?")) {
            uri = uri.substring(0, uri.indexOf("?"));
        }

        String key = ip + "|" + uri;
        Long lastRequestTime = (Long)requestCountMap.get(key);
        long now = System.currentTimeMillis();
        if (lastRequestTime != null && now - lastRequestTime < 1000L) {
            return false;
        } else {
            requestCountMap.put(key, now);
            return true;
        }
    }

    static {
        try {
            Class.forName("org.jeecg.config.JeecgBaseConfig");
            Class.forName("org.jeecg.modules.system.controller.LoginController");
            Class.forName("org.jeecg.common.modules.redis.listener.JeecgRedisListener");
            IS_USED_BY_JEECG = true;
        } catch (Exception var1) {
        }

        requestCountMap = new ConcurrentHashMap();
        interceptActivate = false;
        interceptPaths = new HashMap();
        interceptPaths.put("LIMIT_REQUEST", Collections.singletonList("/jmreport/view/**"));
        interceptPaths.put("LIMIT_DB", Collections.singletonList("/jmreport/saveDb"));
        interceptPaths.put("LIMIT_DATASOURCE", Collections.singletonList("/jmreport/addDataSource"));
        interceptPaths.put("LIMIT_REPORT", Arrays.asList("/jmreport/save", "/jmreport/reportCopy", "/jmreport/importReportConfig"));
    }
}
