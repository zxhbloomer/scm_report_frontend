package org.jeecg.modules.drag.p004b;

import java.util.HashMap;
import java.util.Map;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.service.IOnlDragShareService;
import org.jeecg.modules.drag.util.CommonUtil;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.jeecg.modules.drag.util.OnlDragSpringContextUtils;
import org.jeecg.modules.drag.util.ViewFreemarker;
import org.jeecg.modules.jmreport.common.annotation.JimuNoLoginRequired;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

/* compiled from: DragIndexController.java */
@RequestMapping({"/jimubi", "/drag"})
@Controller("dragIndexController")
/* renamed from: org.jeecg.modules.drag.b.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/a.class */
public class DragIndexController {

    /* renamed from: c */
    private static final Logger logger = LoggerFactory.getLogger(DragIndexController.class);

    /* renamed from: d */
    private static final Log log = LogFactory.getLog(DragIndexController.class);

    /* renamed from: a */
    public static final String PAGE_ID = "pageId";

    /* renamed from: b */
    public static final String COMP_NAME = "compName";

    @Autowired
    @Lazy
    private JmReportTokenClient onlDragTokenClient;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired
    private IOnlDragShareService onlDragShareService;

    public DragIndexController(JmReportTokenClient jmReportTokenClient, JmReportBaseConfig jmReportBaseConfig, IOnlDragShareService iOnlDragShareService) {
        this.onlDragTokenClient = jmReportTokenClient;
        this.jmBaseConfig = jmReportBaseConfig;
        this.onlDragShareService = iOnlDragShareService;
    }

    @RequestMapping({"/index"})
    /* renamed from: a */
    public void handleIndexRequest(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, @RequestParam(name = "pageId", required = false, defaultValue = "") String str, @RequestParam(name = "token", required = false, defaultValue = "") String str2) throws Exception {
        this.onlDragTokenClient.verifyToken(httpServletRequest);
        HashMap hashMap = new HashMap(5);
        String signatureSecret = this.jmBaseConfig.getSignatureSecret();
        boolean booleanValue = this.jmBaseConfig.getFirewall() != null ? this.jmBaseConfig.getFirewall().getDataSourceSafe().booleanValue() : true;
        String m235a = CommonUtil.m235a(httpServletRequest);
        hashMap.put("token", str2);
        hashMap.put("domainURL", m235a);
        hashMap.put(OnlDragConstant.SIGNATURE_SECRET, signatureSecret);
        hashMap.put(OnlDragConstant.DATA_SOURCE_SAFE, String.valueOf(booleanValue));
        hashMap.put(PAGE_ID, str);
        hashMap.put(COMP_NAME, "DragEngine");
        processRequest(httpServletRequest, httpServletResponse, hashMap, "templates/drag/view/index.ftl");
    }

    @RequestMapping({"/view"})
    @JimuNoLoginRequired
    /* renamed from: b */
    public void handleViewRequest(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, @RequestParam(name = "pageId", required = false, defaultValue = "") String str, @RequestParam(name = "token", required = false, defaultValue = "") String str2) throws Exception {
        this.onlDragTokenClient.verifyToken(httpServletRequest);
        HashMap hashMap = new HashMap(5);
        String m235a = CommonUtil.m235a(httpServletRequest);
        String signatureSecret = this.jmBaseConfig.getSignatureSecret();
        hashMap.put("domainURL", m235a);
        hashMap.put("token", str2);
        hashMap.put(OnlDragConstant.SIGNATURE_SECRET, signatureSecret);
        hashMap.put(PAGE_ID, str);
        hashMap.put(COMP_NAME, "ViewEngine");
        processRequest(httpServletRequest, httpServletResponse, hashMap, "templates/drag/view/index.ftl");
    }

    @RequestMapping({"/share"})
    /* renamed from: c */
    public void handleShareRequest(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, @RequestParam(name = "pageId", required = false, defaultValue = "") String str, @RequestParam(name = "token", required = false, defaultValue = "") String str2) throws Exception {
        this.onlDragTokenClient.verifyToken(httpServletRequest);
        HashMap hashMap = new HashMap(5);
        String m235a = CommonUtil.m235a(httpServletRequest);
        String signatureSecret = this.jmBaseConfig.getSignatureSecret();
        hashMap.put("domainURL", m235a);
        hashMap.put(OnlDragConstant.SIGNATURE_SECRET, signatureSecret);
        hashMap.put(PAGE_ID, str);
        hashMap.put(COMP_NAME, "ViewEngine");
        processRequest(httpServletRequest, httpServletResponse, hashMap, "templates/drag/view/index.ftl");
    }

    @RequestMapping({"/share/view/{id}"})
    @JimuNoLoginRequired
    /* renamed from: d */
    public void handleShareViewRequest(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, @PathVariable("id") String str, @RequestParam(name = "token", required = false, defaultValue = "") String str2) throws Exception {
        Boolean bool = false;
        try {
            bool = this.onlDragTokenClient.verifyToken(httpServletRequest);
        } catch (Exception e) {
            logger.warn(e.getMessage(), e);
        }
        HashMap hashMap = new HashMap(5);
        if (!bool.booleanValue()) {
            Map<String, Object> verifyShareToken = this.onlDragShareService.verifyShareToken(str, httpServletRequest);
            if (!((Boolean) verifyShareToken.get("effectiveToken")).booleanValue()) {
                hashMap.put(CommonConstant.ERROR_MSG, verifyShareToken.get(CommonConstant.ERROR_MSG));
                hashMap.put("pageStyle", verifyShareToken.get("pageStyle"));
                processRequest(httpServletRequest, httpServletResponse, hashMap, "templates/drag/view/error.ftl");
                return;
            } else if (verifyShareToken.containsKey("previewLock")) {
                hashMap.put("previewLock", verifyShareToken.get("previewLock"));
            }
        } else {
            Map<String, Object> verifyPage = this.onlDragShareService.verifyPage(str, httpServletRequest);
            if (OkConvertUtils.isNotEmptyObject(verifyPage) && verifyPage.containsKey(CommonConstant.ERROR_MSG)) {
                hashMap.put(CommonConstant.ERROR_MSG, verifyPage.get(CommonConstant.ERROR_MSG));
                hashMap.put("pageStyle", verifyPage.get("pageStyle"));
                processRequest(httpServletRequest, httpServletResponse, hashMap, "templates/drag/view/error.ftl");
                return;
            }
        }
        String m235a = CommonUtil.m235a(httpServletRequest);
        String signatureSecret = this.jmBaseConfig.getSignatureSecret();
        hashMap.put("domainURL", m235a);
        hashMap.put("token", str2);
        hashMap.put(OnlDragConstant.SIGNATURE_SECRET, signatureSecret);
        hashMap.put(PAGE_ID, str);
        hashMap.put(COMP_NAME, "ViewEngine");
        processRequest(httpServletRequest, httpServletResponse, hashMap, "templates/drag/view/index.ftl");
    }

    @RequestMapping({"/list"})
    /* renamed from: a */
    public void handleListRequest(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse) throws Exception {
        logger.debug(" --- 进入仪表盘设计器列表展示 --- ");
        HashMap hashMap = new HashMap(5);
        String token = this.onlDragTokenClient.getToken();
        String tenantId = this.onlDragTokenClient.getTenantId();
        hashMap.put("token", token);
        hashMap.put(OnlDragConstant.TENANT_ID, tenantId);
        hashMap.put("hasExternalImpl", OnlDragSpringContextUtils.hasExternalImplementation());
        processRequest(httpServletRequest, httpServletResponse, hashMap, "templates/drag/list/list.ftl");
    }

    /* renamed from: a */
    private void processRequest(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, Map map, String str) throws Exception {
        try {
            if (OkConvertUtils.isEmptyMap((Map<?, ?>) map)) {
                map = new HashMap(5);
            }
            logger.debug(" toPath content Config JSON : {}", map);
            String customPrePath = this.jmBaseConfig.getCustomPrePath();
            logger.debug("customPrePath: {}", customPrePath);
            if (OkConvertUtils.isNotEmptyObject((Object) customPrePath) && !customPrePath.startsWith("/")) {
                customPrePath = "/" + customPrePath;
            }
            map.put("base", httpServletRequest.getContextPath());
            map.put("customPrePath", OkConvertUtils.trimOrDefault(customPrePath, OnlDragConstant.f114v));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            map.put("message", e.getMessage());
        }
        ViewFreemarker.handleRequest(httpServletRequest, httpServletResponse, str, map);
    }
}
