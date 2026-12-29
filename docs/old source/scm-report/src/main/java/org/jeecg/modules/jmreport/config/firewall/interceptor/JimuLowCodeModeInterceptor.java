package org.jeecg.modules.jmreport.config.firewall.interceptor;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONObject;
import java.io.IOException;
import java.util.SortedMap;
import java.util.TreeMap;
import jakarta.annotation.Resource;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.common.util.wrapper.BodyReaderHttpServletRequestWrapper;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.config.firewall.interceptor.enums.JimuLowCodeUrlsEnum;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.servlet.HandlerInterceptor;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/config/firewall/interceptor/JimuLowCodeModeInterceptor.class */
public class JimuLowCodeModeInterceptor implements HandlerInterceptor {
    private static final Logger log = LoggerFactory.getLogger(JimuLowCodeModeInterceptor.class);
    public static final String LOW_CODE_MODE_DEV = "dev";
    public static final String LOW_CODE_MODE_PROD = "prod";
    public static final String LOW_CODE_MODE_PRODSF = "prodsf";

    @Resource
    private JmReportBaseConfig jmReportBaseConfig;

    @Resource
    private JmReportTokenClient jmReportTokenClient;

    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        if (this.jmReportBaseConfig == null) {
            this.jmReportBaseConfig = (JmReportBaseConfig) JimuSpringContextUtils.getBean(JmReportBaseConfig.class);
        }
        if (this.jmReportTokenClient == null) {
            this.jmReportTokenClient = (JmReportTokenClient) JimuSpringContextUtils.getBean(JmReportTokenClient.class);
        }
        if (this.jmReportBaseConfig.getFirewall() != null && LOW_CODE_MODE_PROD.equals(this.jmReportBaseConfig.getFirewall().getLowCodeMode())) {
            if (JimuLowCodeUrlsEnum.JIMU_QURESTSQL.getUrl().equals(request.getRequestURI().substring(request.getContextPath().length())) && getQueryParams(new BodyReaderHttpServletRequestWrapper(request)).containsKey(JmConst.JM_VIEW_FIRST_LOAD)) {
                return true;
            }
            String username = this.jmReportTokenClient.getUsername();
            boolean m251a = CommonUtils.hasCommonElements(this.jmReportTokenClient.getRoles(request), JmConst.allowDevRoles);
            if ("admin".equals(username) || m251a) {
                return true;
            }
            returnErrorMessage(response, "发布模式");
            return false;
        }
        if (this.jmReportBaseConfig.getFirewall() != null && LOW_CODE_MODE_PRODSF.equals(this.jmReportBaseConfig.getFirewall().getLowCodeMode())) {
            if (JimuLowCodeUrlsEnum.JIMU_QURESTSQL.getUrl().equals(request.getRequestURI().substring(request.getContextPath().length())) && getQueryParams(new BodyReaderHttpServletRequestWrapper(request)).containsKey(JmConst.JM_VIEW_FIRST_LOAD)) {
                return true;
            }
            returnErrorMessage(response, "发布安全模式");
            return false;
        }
        return true;
    }

    private void returnErrorMessage(HttpServletResponse response, String content) {
        response.setCharacterEncoding("UTF-8");
        response.setContentType("application/json; charset=utf-8");
        try {
            response.getWriter().print(JSON.toJSON(Result.error("当前积木平台模式为，" + content + "不允许使用在线配置！！")));
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    private SortedMap<String, String> getQueryParams(BodyReaderHttpServletRequestWrapper request) {
        TreeMap treeMap = new TreeMap();
        if (RequestMethod.POST.name().equals(request.getMethod())) {
            String body = request.getBody();
            if (OkConvertUtils.isNotEmpty(body)) {
                JSONObject parseObject = JSON.parseObject(body);
                for (String str : parseObject.keySet()) {
                    treeMap.put(str, parseObject.getString(str));
                }
            }
        }
        return treeMap;
    }
}
