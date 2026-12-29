package org.jeecg.modules.jmreport.config.client;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.jmreport.api.JmReportTokenServiceI;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;

@Component("jmReportTokenClient")
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/config/client/JmReportTokenClient.class */
public class JmReportTokenClient {
    private static final Logger log = LoggerFactory.getLogger(JmReportTokenClient.class);

    @Autowired(required = false)
    private JmReportTokenServiceI jimuTokenService;

    @Autowired(required = false)
    private JmReportBaseConfig jmBaseConfig;

    public boolean isTokenServiceImplemented() {
        return null != this.jimuTokenService;
    }

    public String[] getRoles(HttpServletRequest request) {
        if (OkConvertUtils.isNotEmpty(this.jimuTokenService)) {
            return this.jimuTokenService.getRoles(getToken(request));
        }
        return null;
    }

    public String getToken(HttpServletRequest request) {
        String str = JmConst.STRING_EMPTY;
        if (OkConvertUtils.isNotEmpty(this.jimuTokenService)) {
            str = this.jimuTokenService.getToken(request);
        }
        return str;
    }

    public String getToken() {
        String str = JmConst.STRING_EMPTY;
        if (OkConvertUtils.isNotEmpty(this.jimuTokenService)) {
            str = this.jimuTokenService.getToken();
        }
        return str;
    }

    public String getUsername(String token) {
        String str = JmConst.STRING_EMPTY;
        if (OkConvertUtils.isNotEmpty(this.jimuTokenService) && OkConvertUtils.isNotEmpty(token)) {
            try {
                str = this.jimuTokenService.getUsername(token);
            } catch (Exception e) {
                log.error(e.getMessage(), e);
            }
        }
        return str;
    }

    public String getUsername(HttpServletRequest request) {
        String str = JmConst.STRING_EMPTY;
        String token = getToken(request);
        if (OkConvertUtils.isNotEmpty(this.jimuTokenService) && OkConvertUtils.isNotEmpty(token)) {
            try {
                str = this.jimuTokenService.getUsername(token);
            } catch (Exception e) {
                log.error(e.getMessage(), e);
            }
        }
        String header = request.getHeader(JmConst.JMREPORT_SHARE_TOKEN);
        if (OkConvertUtils.isEmpty(header)) {
            header = request.getParameter(JmConst.SHARE_TOKEN);
        }
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode()) && OkConvertUtils.isEmpty(header)) {
            if (OkConvertUtils.isEmpty(token)) {
                throw new JimuReportException("token获取为空，请实现JmReportTokenServiceI中的getToken方法！");
            }
            if (OkConvertUtils.isEmpty(str)) {
                throw new JimuReportException("用户账号获取为空，请实现JmReportTokenServiceI中的getUsername方法！");
            }
        }
        return str;
    }

    public String getUsername() {
        String str = JmConst.STRING_EMPTY;
        try {
            String token = getToken();
            if (OkConvertUtils.isNotEmpty(this.jimuTokenService) && OkConvertUtils.isNotEmpty(token)) {
                str = this.jimuTokenService.getUsername(token);
            }
        } catch (Exception e) {
            log.error(e.getMessage(), e);
        }
        return str;
    }

    public Boolean verifyToken(HttpServletRequest request) {
        Boolean bool = true;
        if (OkConvertUtils.isNotEmpty(this.jimuTokenService)) {
            bool = this.jimuTokenService.verifyToken(getToken(request));
        }
        return bool;
    }

    @Deprecated
    public Map<String, Object> getUserInfo(String token) {
        Map<String, Object> map = null;
        if (OkConvertUtils.isNotEmpty(this.jimuTokenService) && OkConvertUtils.isNotEmpty(token)) {
            try {
                map = this.jimuTokenService.getUserInfo(token);
                if (map == null) {
                    map = new HashMap(5);
                }
                Date date = new Date();
                if (map.get(JmReportTokenServiceI.SYS_DATE) == null) {
                    map.put(JmReportTokenServiceI.SYS_DATE, CommonUtils.formatDate(date));
                }
                if (map.get(JmReportTokenServiceI.SYS_DATE_TIME) == null) {
                    map.put(JmReportTokenServiceI.SYS_DATE_TIME, CommonUtils.formatDateTime(date));
                }
            } catch (Exception e) {
                log.error("获取用户信息异常: " + e.getMessage());
            }
        }
        return map;
    }

    /* JADX WARN: Multi-variable type inference failed */
    public Map<String, Object> getUserInformation(String token) {
        Map hashMap = new HashMap(5);
        if (OkConvertUtils.isNotEmpty(this.jimuTokenService)) {
            try {
                if (OkConvertUtils.isEmpty(token)) {
                    token = this.jimuTokenService.getToken();
                    if (OkConvertUtils.isEmpty(token)) {
                        return hashMap;
                    }
                }
                hashMap = this.jimuTokenService.getUserInfo(token);
            } catch (Exception e) {
                log.error("获取用户信息异常: " + e.getMessage());
            }
        }
        return hashMap;
    }

    public HttpHeaders customApiHeader() {
        HttpHeaders httpHeaders = null;
        if (OkConvertUtils.isNotEmpty(this.jimuTokenService)) {
            httpHeaders = this.jimuTokenService.customApiHeader();
        }
        return httpHeaders;
    }

    public String getTenantId() {
        String str = JmConst.STRING_EMPTY;
        try {
            if (OkConvertUtils.isNotEmpty(this.jimuTokenService)) {
                str = this.jimuTokenService.getTenantId();
            }
        } catch (Exception e) {
            log.error(e.getMessage(), e);
        }
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        return str;
    }

    public String[] getPermissions(HttpServletRequest request) {
        if (OkConvertUtils.isNotEmpty(this.jimuTokenService)) {
            return this.jimuTokenService.getPermissions(getToken(request));
        }
        return null;
    }
}
