package org.jeecg.modules.jmreport.desreport.p010a;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.io.UnsupportedEncodingException;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Collection;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Scanner;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.commons.lang3.ArrayUtils;
import org.apache.poi.xssf.streaming.SXSSFWorkbook;
import org.jeecg.authz.annotation.Logical;
import org.jeecg.authz.annotation.RequiresRoles;
import org.jeecg.modules.jmreport.api.data.IDataSetFactory;
import org.jeecg.modules.jmreport.common.annotation.JimuNoLoginRequired;
import org.jeecg.modules.jmreport.common.constant.JmDesignerConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.DesformConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.JmDictModel;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.*;
import org.jeecg.modules.jmreport.common.util.storage.MinioUtil;
import org.jeecg.modules.jmreport.common.util.storage.OssBootUtil;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.config.firewall.service.SaasModeSecurityUtil;
import org.jeecg.modules.jmreport.config.oss.JmReportUploadConfig;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDataSource;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDb;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbField;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbParam;
import org.jeecg.modules.jmreport.desreport.handlers.JimuFileUploadHandler;
import org.jeecg.modules.jmreport.desreport.model.QueryVO;
import org.jeecg.modules.jmreport.desreport.p011b.p012a.p013a.BaseExportPdf;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportService;
import org.jeecg.modules.jmreport.desreport.service.IJmDesTemplateGenerateService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbFieldService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbParamService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService;
import org.jeecg.modules.jmreport.desreport.service.IJmReportExportExcel;
import org.jeecg.modules.jmreport.desreport.service.IJmreportNoSqlService;
import org.jeecg.modules.jmreport.desreport.util.FileTypeFilter;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.jeecg.modules.jmreport.desreport.util.PageUtil;
import org.jeecg.modules.jmreport.desreport.util.RestTemplateUtils;
import org.jeecg.modules.jmreport.dyndb.p024vo.JmreportDynamicDataSourceVo;
import org.jeecg.modules.jmreport.dyndb.util.JmreportSqlUtils;
import org.jeecg.modules.jmreport.dyndb.util.LocalCache;
import org.jeecg.modules.jmreport.form.p027c.JimuFormUtils;
import org.jeecg.modules.jmreport.form.service.IJimuFormService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Lazy;
import org.springframework.core.io.Resource;
import org.springframework.util.AntPathMatcher;
import org.springframework.util.CollectionUtils;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.multipart.MultipartHttpServletRequest;
import org.springframework.web.servlet.HandlerMapping;

/* compiled from: DesignReportController.java */
@RequestMapping({"/jmreport"})
@RestController("designReportController")
/* renamed from: org.jeecg.modules.jmreport.desreport.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/a/a.class */
public class DesignReportController {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(DesignReportController.class);

    @Value("classpath:static/jmreport/desreport_/js/config/excel.virtual.json")
    private Resource virtualJson;

    @Autowired
    private IJimuReportService jmReportDesignService;

    @Autowired
    private IJmReportDbService reportDbService;

    @Autowired
    private IJimuReportDictService jmReportDictService;

    @Autowired
    private IJmReportDbParamService jmReportDbParamService;

    @Autowired
    private IJmReportDbFieldService jmReportDbFieldService;

    @Autowired
    private IJmReportDbSourceService jmReportDbSourceService;

    @Autowired
    private IJmReportExportExcel exportExcel;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private JmReportUploadConfig jimuReportUploadConfig;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired(required = false)
    @Lazy
    private IJmreportNoSqlService jmreportNoSqlService;

    @Autowired
    private LocalCache localCache;

    @Autowired
    private BaseExportPdf baseExportPdf;

    @Autowired
    private IJmDesTemplateGenerateService desGenerateService;

    @Autowired
    private SaasModeSecurityUtil saasModeSecurityUtil;

    @Autowired
    IJimuFormService jmReportFormService;

    @Autowired
    JimuFileUploadHandler jimuFileUploadHandler;

    /* renamed from: b */
    private static final String apiSelectId = "apiSelectId";

    /* renamed from: a */
    private void renderTemplate(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, String str, Map map) throws Exception {
//        JmPackLoaderUtils.getInstance().invokeMethod("am1yZXBvcnQuZGVzcmVwb3J0LnRlbXBsYXRlLmNvbXBvbmVudHMuYmFyX3ZmX3NldHRpbmc=", "Y29tbW9uLnV0aWwuVmlld0ZyZWVtYXJrZXI=", "view", httpServletRequest, httpServletResponse, str, map);
        //        JmPackLoaderUtils.getInstance().invokeMethod("am1yZXBvcnQuZGVzcmVwb3J0LnRlbXBsYXRlLmNvbXBvbmVudHMuYmFyX3ZmX3NldHRpbmc=", "Y29tbW9uLnV0aWwuVmlld0ZyZWVtYXJrZXI=", "view", httpServletRequest, httpServletResponse, str, map);
//        JmPackLoaderUtils.getInstance().invokeMethod("jmreport.desreport.template.components.bar_vf_setting", "common.util.ViewFreemarker", "view", httpServletRequest, httpServletResponse, str, map);
        ViewFreemarker.view(httpServletRequest, httpServletResponse, str, map);
    }

    @RequestMapping({"/demo"})
    /* renamed from: a */
    public void demo(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse) throws Exception {
        renderTemplateWithParams(httpServletRequest, httpServletResponse, new HashMap(5), "jmreport/desreport/demo.ftl");
    }

    @RequestMapping({"/list"})
    /* renamed from: b */
    public void list(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse) throws Exception {
        HashMap hashMap = new HashMap(5);
        String[] roles = this.jimuTokenClient.getRoles(httpServletRequest);
        if (null != roles && roles.length > 0) {
            hashMap.put("roleAuth", String.join(JmConst.COMMA, roles));
        } else {
            hashMap.put("roleAuth", JmConst.STRING_EMPTY);
            if (!this.jimuTokenClient.isTokenServiceImplemented()) {
                hashMap.put("noTokenImpl", "true");
            }
        }
        renderTemplateWithParams(httpServletRequest, httpServletResponse, hashMap, "jmreport/desreport/list.ftl");
    }

    @PostMapping({"/excelCreate"})
    /* renamed from: a */
    public Result<?> createExcel(HttpServletRequest httpServletRequest, @RequestBody JimuReport jimuReport) {
        try {
            jimuReport.setCreateBy(this.jimuTokenClient.getUsername(httpServletRequest));
            return Result.OK(this.jmReportDesignService.excelCreate(jimuReport));
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }

    @PostMapping({"/excelQueryName"})
    @Deprecated
    /* renamed from: b */
    public Result<?> queryExcelName(HttpServletRequest httpServletRequest, @RequestBody JimuReport jimuReport) {
        return Result.OK();
    }

    @PostMapping({"/editEnhance"})
    /* renamed from: a */
    public Result<?> editEnhance(HttpServletRequest httpServletRequest, @RequestBody JSONObject jSONObject) {
        return Result.OK(this.jmReportDesignService.editEnhance(jSONObject));
    }

    @GetMapping({"/excelQuery"})
    /* renamed from: a */
    public Result<?> queryExcel(@RequestParam(name = "reportType", required = false) String str, @RequestParam(name = "name", required = false) String str2, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        return this.jmReportDesignService.excelQuery(str, str2, httpServletRequest, num, num2, false);
    }

    @GetMapping({"/excelQueryByTemplate"})
    @JimuNoLoginRequired
    /* renamed from: b */
    public Result<?> queryExcelByTemplate(@RequestParam(name = "reportType", required = false) String str, @RequestParam(name = "name") String str2, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        return this.jmReportDesignService.excelQueryByTemplate(str, str2, httpServletRequest, num, num2, false);
    }

    @GetMapping({"/query/report/folder"})
    /* renamed from: c */
    public Result<?> queryReportFolder(@RequestParam(name = "reportType", required = false) String str, @RequestParam(name = "name", required = false) String str2, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        return this.jmReportDesignService.excelQuery(str, str2, httpServletRequest, num, num2, true);
    }

    @GetMapping({"/query/report/folder/template"})
    @JimuNoLoginRequired
    /* renamed from: d */
    public Result<?> queryReportFolderByTemplate(@RequestParam(name = "reportType", required = false) String str, @RequestParam(name = "name") String str2, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        return this.jmReportDesignService.excelQueryByTemplate(str, str2, httpServletRequest, num, num2, true);
    }

    @GetMapping({"/userinfo"})
    /* renamed from: a */
    public Result<?> getUserInfo(HttpServletRequest httpServletRequest) {
        Result m349OK = Result.OK();
        m349OK.setMessage(this.jimuTokenClient.getUsername(httpServletRequest));
        return Result.OK(m349OK);
    }

    /* renamed from: c */
    public void renderIndex(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse) throws Exception {
        renderTemplateWithParams(httpServletRequest, httpServletResponse, new HashMap(5), "jmreport/desreport/index.ftl");
    }

    @RequestMapping({"/index/{id}"})
    /* renamed from: a */
    public void renderIndexById(@PathVariable("id") String str, HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse) throws Exception {
        HashMap hashMap = new HashMap(5);
        if (OkConvertUtils.isNotEmpty(str)) {
            hashMap.put("id", str);
        }
        String str2 = "jmreport/desreport/index.ftl";
        JimuReport byId = this.jmReportDesignService.getById(str);
        String customPrePath = this.jmBaseConfig.getCustomPrePath();
        if (OkConvertUtils.isNotEmpty(customPrePath) && !customPrePath.startsWith("/")) {
            customPrePath = "/" + customPrePath;
        }
        boolean izAllowDesignAndView = this.jmReportDesignService.izAllowDesignAndView(httpServletRequest);
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode()) && !izAllowDesignAndView) {
            String string = OkConvertUtils.getString(this.jimuTokenClient.getUsername(httpServletRequest), JmConst.SAAS_NOT_GET_USERACCOUNT);
            if (byId != null && !string.equals(byId.getCreateBy())) {
                str2 = "jmreport/desreport/authority.ftl";
                if (OkConvertUtils.isNotEmpty(customPrePath)) {
                    str2 = customPrePath + "/" + str2;
                }
            }
        }
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode()) && !izAllowDesignAndView) {
            String string2 = OkConvertUtils.getString(this.jimuTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT);
            if (byId != null && !string2.equals(byId.getTenantId())) {
                str2 = "jmreport/desreport/authority.ftl";
                if (OkConvertUtils.isNotEmpty(customPrePath)) {
                    str2 = customPrePath + "/" + str2;
                }
            }
        }
        renderTemplateWithParams(httpServletRequest, httpServletResponse, hashMap, str2);
    }

    @RequestMapping({"/view/{id}", "view/{id}/{type}/{jmRecordId}"})
    /* renamed from: a */
    public void renderView(@PathVariable("id") String str, @PathVariable(name = "type", required = false) String str2, @PathVariable(name = "jmRecordId", required = false) String str3, HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse) throws Exception {
        HashMap hashMap = new HashMap(5);
        if (OkConvertUtils.isNotEmpty(str)) {
            hashMap.put("id", str);
        }
//        if (!JmReportUtil.isRequestAllowed(httpServletRequest)) {
//            httpServletResponse.setStatus(429);
////            hashMap.put(JmConst.STR_MESSAGE, new String(Base64.getDecoder().decode("VG9vIG1hbnkgcmVxdWVzdHPvvIxQbGVhc2UgdXBncmFkZSB0aGUgY29tbWVyY2lhbCB2ZXJzaW9u77yB"), StandardCharsets.UTF_8));
//            hashMap.put(JmConst.STR_MESSAGE, "Too many requests，Please upgrade the commercial version！");
//            renderTemplateWithParams(httpServletRequest, httpServletResponse, hashMap, "jmreport/desreport/error.ftl");
//            return;
//        }
        JimuReport byId = this.jmReportDesignService.getById(str);
        String str4 = JmConst.STRING_EMPTY;
        String parameter = httpServletRequest.getParameter("jmLink");
        if (OkConvertUtils.isNotEmpty(parameter)) {
//            String[] split = new String(Base64Utils.decodeFromString(parameter), StandardCharsets.UTF_8).split("\\|\\|");
            String[] split = new String( Base64.getDecoder().decode(parameter), StandardCharsets.UTF_8).split("\\|\\|");
            if (ArrayUtils.isNotEmpty(split) && split.length == 2) {
                str4 = split[0];
            }
        }
        boolean izAllowView = this.jmReportDesignService.izAllowView(httpServletRequest);
        if ((null == byId || !JmConst.TEMPLATE_FLAG_1.equals(byId.getTemplate())) && OkConvertUtils.isEmpty(str4) && !izAllowView) {
            this.saasModeSecurityUtil.rejectAccessSaasData(httpServletRequest, str);
        }
        hashMap.put(JmConst.SHARE_TOKEN, str4);
        hashMap.put("token", this.jimuTokenClient.getToken(httpServletRequest));
        hashMap.put(JmConst.TENANT_ID, this.jimuTokenClient.getTenantId());
        hashMap.put("shareView", "0");
        hashMap.put("enableSaveAsOpen", this.jmBaseConfig.getEnableSaveAsOpen());
        if (OkConvertUtils.isNotEmpty(this.jmBaseConfig.getExportTimeout())) {
            hashMap.put("exportTimeout", this.jmBaseConfig.getExportTimeout().toString());
        }
        if (OkConvertUtils.isNotEmpty(str2)) {
            hashMap.put("pageType", str2);
        }
        if (OkConvertUtils.isNotEmpty(str3)) {
            if (EncryptionUtil.isValidBase64(str3)) {
                str3 = new String(org.apache.commons.codec.binary.Base64.decodeBase64(str3), StandardCharsets.UTF_8);
            }
            hashMap.put(JmConst.Form_Constant.JM_RECORD_ID, str3);
        }
        renderTemplateWithParams(httpServletRequest, httpServletResponse, hashMap, "jmreport/desreport/view.ftl");
    }

    @RequestMapping({"/shareView/{id}", "/shareView/{id}/{type}/{jmRecordId}"})
    /* renamed from: a */
    public void renderShareView(@PathVariable("id") String str, @PathVariable(name = "type", required = false) String str2, @PathVariable(name = "jmRecordId", required = false) String str3, HttpServletResponse httpServletResponse, HttpServletRequest httpServletRequest) throws Exception {
        HashMap hashMap = new HashMap(5);
        if (OkConvertUtils.isNotEmpty(str)) {
            hashMap.put("id", str);
        }
        hashMap.put("shareView", "1");
        String str4 = JmConst.STRING_EMPTY;
        if (OkConvertUtils.isNotEmpty(httpServletRequest.getParameter(JmConst.SHARE_TOKEN))) {
            str4 = httpServletRequest.getParameter(JmConst.SHARE_TOKEN);
        }
        hashMap.put(JmConst.SHARE_TOKEN, str4);
        hashMap.put("token", this.jimuTokenClient.getToken(httpServletRequest));
        hashMap.put(JmConst.TENANT_ID, this.jimuTokenClient.getTenantId());
        hashMap.put("enableSaveAsOpen", this.jmBaseConfig.getEnableSaveAsOpen());
        if (OkConvertUtils.isNotEmpty(str2)) {
            hashMap.put("pageType", str2);
        }
        if (OkConvertUtils.isNotEmpty(str3)) {
            if (EncryptionUtil.isValidBase64(str3)) {
                str3 = new String(org.apache.commons.codec.binary.Base64.decodeBase64(str3), StandardCharsets.UTF_8);
            }
            hashMap.put(JmConst.Form_Constant.JM_RECORD_ID, str3);
        }
        renderTemplateWithParams(httpServletRequest, httpServletResponse, hashMap, "jmreport/desreport/view.ftl");
    }

    @PostMapping({"/addViewCount/{id}"})
    /* renamed from: a */
    public Result<?> incrementViewCount(@PathVariable("id") String str) {
        boolean z = false;
        if (Integer.valueOf(this.jmReportDesignService.updateViewCount(str)).intValue() > 0) {
            z = true;
        }
        return Result.OK(JmConst.STRING_EMPTY, Boolean.valueOf(z));
    }

    @GetMapping({"/checkParam/{id}"})
    /* renamed from: b */
    public Result<List<JmReportDbParam>> checkReportParams(@PathVariable(name = "id") String str) {
        Result<List<JmReportDbParam>> result = new Result<>();
        List<JmReportDbParam> queryReportParam = this.jmReportDesignService.queryReportParam(str);
        if (queryReportParam == null || queryReportParam.size() == 0) {
            result.setSuccess(false);
        } else {
            result.setSuccess(true);
            result.setResult(queryReportParam);
        }
        return result;
    }

    @GetMapping({"/show"})
    /* renamed from: a */
    public Result<?> showReport(@RequestParam(name = "id") String str, HttpServletRequest httpServletRequest) {
        try {
            return this.jmReportDesignService.show(str, httpServletRequest.getParameter("params"), null);
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }

    /* JADX WARN: Multi-variable type inference failed */
    @PostMapping({"/show"})
    /* renamed from: a */
    public Result<?> showReportWithParams(@RequestBody JSONObject jSONObject, HttpServletRequest httpServletRequest) {
        String string = jSONObject.getString("id");
        try {
            Result<JimuReport> show = this.jmReportDesignService.show(string, jSONObject.getString("params"), null);
            JimuReport result = show.getResult();
            JSONObject jsonStrJson = result.getJsonStrJson();
            if (null != result.getSubmitForm() && 1 == result.getSubmitForm().intValue()) {
                this.jmReportFormService.initFormSetting(jsonStrJson);
                List arrayList = new ArrayList();
                if (jSONObject.containsKey(JmConst.Form_Constant.JM_RECORD_ID) && null != jSONObject.getJSONArray(JmConst.Form_Constant.JM_RECORD_ID)) {
                    JSONArray jSONArray = jSONObject.getJSONArray(JmConst.Form_Constant.JM_RECORD_ID);
                    if (null != jSONArray) {
                        arrayList = jSONArray.toJavaList(String.class);
                    }
                } else {
                    arrayList = JimuFormUtils.getQueryFormIds(result);
                }
                if (OkConvertUtils.isNotEmpty(arrayList)) {
                    this.jmReportFormService.querySubmitData(jsonStrJson, arrayList);
                }
            }
            if (OkConvertUtils.isNotEmpty(jsonStrJson)) {
                result.setJsonStr(jsonStrJson.toJSONString());
            }
            return show;
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }

    @PostMapping({"/save"})
    /* renamed from: b */
    public Result<?> saveReport(HttpServletRequest httpServletRequest, @RequestBody JSONObject jSONObject) {
        try {
            return Result.OK(this.jmReportDesignService.saveReport(jSONObject, httpServletRequest));
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return Result.error(OkConvertUtils.getString(e.getMessage(), "保存失败！"));
        }
    }

    @GetMapping({"/get/{id}"})
    /* renamed from: a */
    public Result<?> getReportById(HttpServletRequest httpServletRequest, @PathVariable("id") String str) {
        return Result.OK(this.jmReportDesignService.getById(str));
    }

    @GetMapping({"/mockPieData"})
    /* renamed from: a */
    public Result<?> mockPieData() {
        ArrayList arrayList = new ArrayList();
        Random random = new Random();
        for (String str : new String[]{"IE", "Safari", "Firefox", "Opera", "Chrome"}) {
            HashMap hashMap = new HashMap(5);
            hashMap.put("name", str);
            hashMap.put("value", Integer.valueOf(random.nextInt(1901) + 100));
            arrayList.add(hashMap);
        }
        return Result.OK(arrayList);
    }

    @GetMapping({"/mockChartData"})
    /* renamed from: b */
    public Result<?> mockChartData() {
        ArrayList arrayList = new ArrayList();
        Random random = new Random();
        for (String str : new String[]{"邮件营销", "联盟广告", "视频广告", "直接访问", "搜索引擎"}) {
            HashMap hashMap = new HashMap(5);
            hashMap.put("name", str);
            ArrayList arrayList2 = new ArrayList();
            for (int i = 0; i < 7; i++) {
                arrayList2.add(Integer.valueOf(random.nextInt(1901) + 100));
            }
            hashMap.put(JmConst.JSON_DATA, arrayList2);
            arrayList.add(hashMap);
        }
        return Result.OK(arrayList);
    }

    @RequestMapping(value = {"/getCount"}, method = {RequestMethod.GET})
    public Result<Map> getCount() {
        Result<Map> result = new Result<>();
        try {
            HashMap hashMap = new HashMap(5);
            Integer valueOf = Integer.valueOf(this.jmReportDbSourceService.getTableNum());
            Integer count = this.jmReportDesignService.getCount();
            hashMap.put("tableCount", valueOf);
            hashMap.put("reportCount", count);
            result.setResult(hashMap);
            result.setSuccess(true);
        } catch (SQLException e) {
            log.warn(e.getMessage(), e);
        } catch (JimuReportException e2) {
            log.warn(e2.getMessage(), e2);
        }
        return result;
    }

    @PostMapping({"/upload"})
    /* renamed from: d */
    public Result<?> uploadFile(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse) {
        Result<?> result = new Result<>();
        try {
            MultipartFile file = ((MultipartHttpServletRequest) httpServletRequest).getFile("file");
            FileTypeFilter.validateFileType(file);
            String parameter = httpServletRequest.getParameter("bizType");
            if (OkConvertUtils.isEmpty(parameter)) {
                parameter = this.jimuReportUploadConfig.getUploadType();
            }
            String str = JmConst.STRING_EMPTY;
            if (CommonConstant.ALIOSS.equals(parameter)) {
                str = OssBootUtil.uploadMultipartFilePath(file, "jimureport/images");
            } else if (CommonConstant.MINIO.equals(parameter)) {
                str = MinioUtil.uploadMultipartFileToMinio(file, "jimureport/images");
            } else if (CommonConstant.LOCAL.equals(parameter)) {
                str = this.jimuFileUploadHandler.uploadFileWithDefaultStrategy(file, "jimureport");
            }
            result.setMessage(str);
            result.setSuccess(true);
        } catch (JimuReportException e) {
            throw e;
        } catch (Exception e2) {
            result.setSuccess(false);
            result.setMessage(JmConst.STRING_EMPTY);
            log.error(e2.getMessage(), e2);
        }
        return result;
    }

    @GetMapping({"/img/**"})
    @JimuNoLoginRequired
    @CrossOrigin
    /* renamed from: e */
    public void serveImage(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse) {
        httpServletResponse.setContentType("image/jpeg;charset=utf-8");
        String m379f = extractPath(httpServletRequest);
        try {
            m379f = URLDecoder.decode(m379f, "utf-8");
        } catch (UnsupportedEncodingException e) {
            log.error("图片地址[" + m379f + "]decode失败", e.getMessage());
        }
        BufferedInputStream bufferedInputStream = null;
        OutputStream outputStream = null;
        try {
            try {
                String replace = m379f.replace("..", JmConst.STRING_EMPTY);
                if (replace.endsWith(JmConst.COMMA)) {
                    replace = replace.substring(0, replace.length() - 1);
                }
                FileTypeFilter.validateImageFile(replace);
                if (replace.startsWith(JmDesignerConstant.JMREPORT_IMG)) {
                    replace = replace.replaceFirst(JmDesignerConstant.JMREPORT_IMG, JmConst.STRING_EMPTY);
                } else if (replace.startsWith(JmDesignerConstant.JMREPORT_IMG.substring(1))) {
                    replace = replace.replaceFirst(JmDesignerConstant.JMREPORT_IMG.substring(1), JmConst.STRING_EMPTY);
                }
                String upload = this.jimuReportUploadConfig.getPath().getUpload();
                bufferedInputStream = new BufferedInputStream(new FileInputStream(replace.startsWith("/") ? upload + replace : upload + File.separator + replace));
                outputStream = httpServletResponse.getOutputStream();
                byte[] bArr = new byte[1024];
                while (true) {
                    int read = bufferedInputStream.read(bArr);
                    if (read <= 0) {
                        break;
                    } else {
                        outputStream.write(bArr, 0, read);
                    }
                }
                httpServletResponse.flushBuffer();
                if (bufferedInputStream != null) {
                    try {
                        bufferedInputStream.close();
                    } catch (IOException e2) {
                        log.error(e2.getMessage(), e2);
                    }
                }
                if (outputStream != null) {
                    try {
                        outputStream.close();
                    } catch (IOException e3) {
                        log.error(e3.getMessage(), e3);
                    }
                }
            } catch (IOException e4) {
                log.error("预览图片失败" + e4.getMessage(), e4);
                try {
                    httpServletResponse.flushBuffer();
                } catch (IOException e5) {
                    e5.printStackTrace();
                }
                if (bufferedInputStream != null) {
                    try {
                        bufferedInputStream.close();
                    } catch (IOException e6) {
                        log.error(e6.getMessage(), e6);
                    }
                }
                if (outputStream != null) {
                    try {
                        outputStream.close();
                    } catch (IOException e7) {
                        log.error(e7.getMessage(), e7);
                    }
                }
            }
        } catch (Throwable th) {
            if (bufferedInputStream != null) {
                try {
                    bufferedInputStream.close();
                } catch (IOException e8) {
                    log.error(e8.getMessage(), e8);
                }
            }
            if (outputStream != null) {
                try {
                    outputStream.close();
                } catch (IOException e9) {
                    log.error(e9.getMessage(), e9);
                }
            }
            throw th;
        }
    }

    /* renamed from: a */
    private String readFile(File file) {
        Scanner scanner = null;
        StringBuilder sb = new StringBuilder();
        try {
            try {
                scanner = new Scanner(file, "utf-8");
                while (scanner.hasNextLine()) {
                    sb.append(scanner.nextLine());
                }
                if (scanner != null) {
                    scanner.close();
                }
            } catch (Exception e) {
                e.printStackTrace();
                if (scanner != null) {
                    scanner.close();
                }
            }
            return sb.toString();
        } catch (Throwable th) {
            if (scanner != null) {
                scanner.close();
            }
            throw th;
        }
    }

    /* renamed from: a */
    private void renderTemplateWithParams(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, Map map, String str) throws Exception {
        try {
            map.put("base", httpServletRequest.getContextPath());
            map.put("customPrePath", OkConvertUtils.getString(httpServletRequest.getAttribute("customPrePath"), JmConst.STRING_EMPTY));
            map.put("reportConfig", JSON.toJSONString(this.jmBaseConfig));
            if (null != httpServletRequest.getSession() && OkConvertUtils.isNotEmpty(httpServletRequest.getSession().getAttribute("loginFrom"))) {
                map.put("loginFrom", httpServletRequest.getSession().getAttribute("loginFrom"));
            }
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            map.put(JmConst.STR_MESSAGE, e.getMessage());
        }
        renderTemplate(httpServletRequest, httpServletResponse, str, map);
    }

    /* renamed from: f */
    private static String extractPath(HttpServletRequest httpServletRequest) {
        String str = (String) httpServletRequest.getAttribute(HandlerMapping.PATH_WITHIN_HANDLER_MAPPING_ATTRIBUTE);
        return new AntPathMatcher().extractPathWithinPattern((String) httpServletRequest.getAttribute(HandlerMapping.BEST_MATCHING_PATTERN_ATTRIBUTE), str);
    }

    @PostMapping({"/loadTable"})
    /* renamed from: a */
    public Result<?> loadTable(HttpServletRequest httpServletRequest, @RequestParam("dbSource") String str, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "50") Integer num2) throws Exception {
        if (OkConvertUtils.isNotEmpty(str) && this.jmReportDbSourceService.getByDbKey(str) == null) {
            return Result.error("数据源不存在");
        }
        return Result.OK(PageUtil.m1268a(this.reportDbService.loadDataSourceTable(str), num, num2));
    }

    @RequiresRoles(value = {"admin", "lowdeveloper", "dbadeveloper"}, logical = Logical.OR)
    @PostMapping({"/loadTableData"})
    /* renamed from: a */
    public Result<?> loadTableData(@RequestBody JSONObject jSONObject) throws Exception {
        String string = jSONObject.getString(JmConst.Form_Constant.DB_SOURCE);
        String string2 = jSONObject.getString("tableName");
        Integer integer = jSONObject.getInteger("pageNo");
        Integer integer2 = jSONObject.getInteger("pageSize");
        String string3 = jSONObject.getString("sql");
        String string4 = jSONObject.getString("paramArray");
        SqlInjectionUtil.specialFilterContentForOnlineReport(string3);
        if ((this.jmBaseConfig.getFirewall() != null ? this.jmBaseConfig.getFirewall().getDataSourceSafe().booleanValue() : false) && OkConvertUtils.isEmpty(string)) {
            return Result.error(1001, "数据源不允许为空，请选择数据源！");
        }
        if (OkConvertUtils.isNotEmpty(string) && this.jmReportDbSourceService.getByDbKey(string) == null) {
            return Result.error("数据源不存在");
        }
        try {
            return Result.OK(this.reportDbService.loadTableData(string, string2, integer, integer2, string3, string4));
        } catch (Exception e) {
            e.printStackTrace();
            return Result.error("SQL执行失败，{}" + e.getMessage());
        }
    }

    @PostMapping({"/queryFieldBySql"})
    /* renamed from: b */
    public Result<?> queryFieldsBySql(@RequestBody JSONObject jSONObject, HttpServletRequest httpServletRequest) {
        String string = jSONObject.getString("sql");
        try {
            SqlInjectionUtil.specialFilterContentForOnlineReport(string);
            String string2 = jSONObject.getString(JmConst.Form_Constant.DB_SOURCE);
            Object obj = jSONObject.get("paramArray");
            String string3 = jSONObject.getString("type");
            if ((this.jmBaseConfig.getFirewall() != null ? this.jmBaseConfig.getFirewall().getDataSourceSafe().booleanValue() : false) && OkConvertUtils.isEmpty(string2)) {
                throw new JimuReportException("请选择数据源，不允许为空！");
            }
            if (OkConvertUtils.isNotEmpty(string2)) {
                JmreportDynamicDataSourceVo byDbKey = this.jmReportDbSourceService.getByDbKey(string2);
                Integer connectTimes = byDbKey.getConnectTimes();
                if (connectTimes != null && connectTimes.intValue() > 5) {
                    return Result.error("数据源配置不正确,请修改!");
                }
                if (byDbKey == null) {
                    return Result.error("数据源不存在");
                }
            }
            try {
                Map<String, Object> parseReportSql = this.reportDbService.parseReportSql(string, string2, obj, string3, this.jimuTokenClient.getRoles(httpServletRequest));
                if (parseReportSql.get(JmConst.STR_MESSAGE) != null) {
                    return Result.OK(parseReportSql);
                }
                if (OkConvertUtils.isEmpty(parseReportSql.get("fieldList"))) {
                    return Result.error(1001, "执行成功，但是数据为空，无法解析报表字段！");
                }
                return Result.OK("解析成功", parseReportSql);
            } catch (Exception e) {
                log.error(e.getMessage(), e);
                if (e instanceof JimuReportException) {
                    JimuReportException jimuReportException = (JimuReportException) e;
                    return Result.error(jimuReportException.getExceptionCode(), jimuReportException.getMessage());
                }
                return Result.error(e.getMessage());
            }
        } catch (JimuReportException e2) {
            log.error(e2.getMessage(), e2);
            return Result.error(e2.getExceptionCode(), "SQL解析失败：" + e2.getMessage());
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @PostMapping({"/queryFieldByBean"})
    /* renamed from: b */
    public Result<?> queryFieldsByBean(@RequestBody JSONObject jSONObject) {
        String string = jSONObject.getString(JmConst.Form_Constant.JAVA_TYPE);
        String string2 = jSONObject.getString(JmConst.Form_Constant.JAVA_VALUE);
        Boolean bool = jSONObject.getBoolean("isPage");
        Map<String, Object> m1171b = JmReportUtil.jsonToMap(jSONObject.getJSONObject("param"));
        try {
            Object m1167c = JmReportUtil.getObject(string, string2);
            if (m1167c != null && (m1167c instanceof IDataSetFactory)) {
                List<Map<String, Object>> m1170a = JmReportUtil.createDataList((IDataSetFactory) m1167c, m1171b, bool);
                if (m1170a == null || m1170a.size() == 0) {
                    return Result.error("解析成功但是无数据!");
                }
                return Result.OK("解析成功", m1170a);
            }
            return Result.error("javabean数据集需要实现接口IDataSetFactory");
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }

    @PostMapping({"/executeSelectApi"})
    /* renamed from: a */
    public Result<?> executeSelectApi(HttpServletRequest httpServletRequest, @RequestParam("api") String str, @RequestParam("method") String str2) {
        String parameter = httpServletRequest.getParameter("token");
        String parameter2 = httpServletRequest.getParameter("apiConvert");
        String parameter3 = httpServletRequest.getParameter("paramArray");
        if (OkConvertUtils.isEmpty(parameter)) {
            parameter = this.jimuTokenClient.getToken();
        }
        return Result.OK(this.reportDbService.parseData(this.reportDbService.executeSelectApi(str, str2, parameter, parameter2, parameter3), str));
    }

    @PostMapping({"/saveDb"})
    /* renamed from: a */
    public Result<?> saveDb(HttpServletRequest httpServletRequest, @RequestBody JmReportDb jmReportDb) {
        try {
            if ("0".equals(jmReportDb.getDbType())) {
                SqlInjectionUtil.specialFilterContentForOnlineReport(jmReportDb.getDbDynSql());
                if ((this.jmBaseConfig.getFirewall() != null ? this.jmBaseConfig.getFirewall().getDataSourceSafe().booleanValue() : false) && OkConvertUtils.isEmpty(jmReportDb.getDbSource())) {
                    throw new JimuReportException("安全模式下，保存数据集 不允许使用平台数据源（请配置数据源）！");
                }
            }
            jmReportDb.setCreateBy(this.jimuTokenClient.getUsername(httpServletRequest));
            Date date = new Date();
            jmReportDb.setCreateTime(date);
            jmReportDb.setUpdateTime(date);
            return Result.OK(this.reportDbService.saveDb(jmReportDb));
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }

    @GetMapping({"/field/tree/{reportId}"})
    /* renamed from: b */
    public Result<?> getFieldTree(HttpServletRequest httpServletRequest, @PathVariable("reportId") String str) {
        Collection arrayList = new ArrayList();
        try {
            arrayList = this.reportDbService.fieldTree(str);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return Result.OK(arrayList);
    }

    @GetMapping({"/queryIsPage/{reportId}"})
    /* renamed from: c */
    public Result<?> queryIsPage(HttpServletRequest httpServletRequest, @PathVariable("reportId") String str) {
        return Result.OK(Boolean.valueOf(this.reportDbService.queryIsPage(str, httpServletRequest.getParameter("dbcode"))));
    }

    @GetMapping({"/loadDbData/{dbId}"})
    /* renamed from: b */
    public Result<?> m388b(HttpServletRequest httpServletRequest, @PathVariable("dbId") String str, @RequestParam(value = "reportId", required = false) String str2) {
        return Result.OK(this.reportDbService.loadDbData(str, str2));
    }

    @GetMapping({"/initDataSource"})
    /* renamed from: b */
    public Result<?> initDataSource(HttpServletRequest httpServletRequest) {
        String str = JmConst.STRING_EMPTY;
        String str2 = JmConst.STRING_EMPTY;
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            str = OkConvertUtils.getString(this.jimuTokenClient.getUsername(httpServletRequest), JmConst.SAAS_NOT_GET_USERACCOUNT);
        }
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            str2 = OkConvertUtils.getString(this.jimuTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT);
        }
        return Result.OK(this.reportDbService.initDataSource(str, str2));
    }

    @GetMapping({"/delDbData/{dbId}"})
    /* renamed from: d */
    public Result<?> deleteDbData(HttpServletRequest httpServletRequest, @PathVariable("dbId") String str) {
        this.reportDbService.delDbData(str);
        return Result.OK(JmConst.STRING_EMPTY);
    }

    @PostMapping({"/deleteParamByIds"})
    /* renamed from: c */
    public Result<?> deleteParamsByIds(HttpServletRequest httpServletRequest, @RequestBody JSONObject jSONObject) {
        this.jmReportDbParamService.deleteParamByIdsAndUpdateDbSql(jSONObject.getJSONArray("selectIds"), jSONObject.getString("id"), jSONObject.getString("dbDynSql"));
        return Result.OK();
    }

    @DeleteMapping({"/deleteFieldByIds"})
    /* renamed from: e */
    public Result<?> deleteFieldsByIds(HttpServletRequest httpServletRequest, @RequestBody String str) {
        this.jmReportDbFieldService.deleteByIds(str);
        return Result.OK();
    }

    @DeleteMapping({"/delete"})
    @ResponseBody
    /* renamed from: f */
    public Result<?> deleteReportById(HttpServletRequest httpServletRequest, @RequestParam(name = "id", required = true) String str) {
        JimuReport jimuReport = new JimuReport();
        jimuReport.setId(str);
        jimuReport.setDelFlag(1);
        this.jmReportDesignService.updateById(jimuReport);
        return Result.OK("删除成功!", true);
    }

    @GetMapping({"/reportCopy"})
    @ResponseBody
    /* renamed from: g */
    public Result<?> copyReport(HttpServletRequest httpServletRequest, @RequestParam(name = "id", required = true) String str) {
        try {
            String username = this.jimuTokenClient.getUsername(httpServletRequest);
            JimuReport jimuReport = new JimuReport();
            jimuReport.setCreateBy(username);
            Date date = new Date();
            jimuReport.setCreateTime(date);
            jimuReport.setUpdateTime(date);
            jimuReport.setId(str);
            this.jmReportDesignService.reportCopy(jimuReport);
            return Result.OK("复制成功!", true);
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            e.printStackTrace();
            return Result.error(403, "系统操作失败");
        }
    }

    @GetMapping({"/setTemplate"})
    @ResponseBody
    /* renamed from: a */
    public Result<?> setTemplate(HttpServletRequest httpServletRequest, @RequestParam(name = "id", required = true) String str, @RequestParam(name = "template", required = true) Integer num) {
        JimuReport jimuReport = new JimuReport();
        jimuReport.setId(str);
        jimuReport.setTemplate(num);
        boolean z = false;
        if (this.jmReportDesignService.updateById(jimuReport).intValue() > 0) {
            z = true;
        }
        return Result.OK("设置成功!", Boolean.valueOf(z));
    }

    @PostMapping({"/importExcel"})
    @ResponseBody
    /* renamed from: a */
    public Result<Object> importExcel(HttpServletRequest httpServletRequest, @RequestParam("file") MultipartFile multipartFile) throws IOException {
        Result<Object> result = new Result<>();
        Map<Integer, Map> importExcel = this.jmReportDesignService.importExcel(multipartFile);
        if (importExcel.size() > 0 && !importExcel.isEmpty()) {
            result.setResult(importExcel);
            result.setSuccess(true);
        } else {
            result.setSuccess(false);
        }
        return result;
    }

    @PostMapping({"/exportAllExcel"})
    @ResponseBody
    /* renamed from: a */
    public Result<Object> exportAllExcel(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, @RequestBody JSONObject jSONObject) throws Exception {
        HashMap hashMap = new HashMap(httpServletRequest.getParameterMap());
        if (hashMap.containsKey("token")) {
            hashMap.remove("token");
        }
        String string = jSONObject.getString(JmConst.EXCEL_CONFIG_ID);
        JSONObject jSONObject2 = jSONObject.getJSONObject("queryParam");
        System.currentTimeMillis();
        Map<String, Object> exportExcel = this.exportExcel.exportExcel(string, jSONObject2, jSONObject.getJSONArray("base64Arry"), null);
        File file = new File(exportExcel.get("name").toString());
        httpServletResponse.getOutputStream();
        SXSSFWorkbook sXSSFWorkbook = (SXSSFWorkbook) exportExcel.get("workbook");
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        HashMap hashMap2 = new HashMap(5);
        try {
            try {
                sXSSFWorkbook.write(byteArrayOutputStream);
//                hashMap2.put("file", Base64Utils.encodeToString(byteArrayOutputStream.toByteArray()));
                hashMap2.put("file", Base64.getEncoder().encode(byteArrayOutputStream.toByteArray()));
                hashMap2.put(DesformConstant.SUCCESS, true);
                hashMap2.put("name", file.getName());
                try {
                    byteArrayOutputStream.close();
                } catch (IOException e) {
                    e.printStackTrace();
                }
            } catch (IOException e2) {
                e2.printStackTrace();
                hashMap2.put("error", e2.getMessage());
                try {
                    byteArrayOutputStream.close();
                } catch (IOException e3) {
                    e3.printStackTrace();
                }
            }
            System.currentTimeMillis();
            return Result.OK(hashMap2);
        } catch (Throwable th) {
            try {
                byteArrayOutputStream.close();
            } catch (IOException e4) {
                e4.printStackTrace();
            }
            throw th;
        }
    }

    @PostMapping({"/exportAllExcelStream"})
    /* renamed from: b */
    public void exportAllExcelStream(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, @RequestBody JSONObject jSONObject) throws IOException {
        httpServletResponse.setCharacterEncoding("utf-8");
        httpServletResponse.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        httpServletResponse.addHeader("Content-Disposition", "attachment;filename=jmexport.xlsx");
        HashMap hashMap = new HashMap(httpServletRequest.getParameterMap());
        if (hashMap.containsKey("token")) {
            hashMap.remove("token");
        }
        String string = jSONObject.getString(JmConst.EXCEL_CONFIG_ID);
        JSONObject jSONObject2 = jSONObject.getJSONObject("queryParam");
        long currentTimeMillis = System.currentTimeMillis();
        List jSONArray = jSONObject.getJSONArray("base64Arry");
        Object obj = jSONObject2.get("bigDataMode");
        OutputStream outputStream = null;
        try {
            try {
                outputStream = httpServletResponse.getOutputStream();
                SXSSFWorkbook sXSSFWorkbook = (SXSSFWorkbook) this.exportExcel.exportExcel(string, jSONObject2, jSONArray, Boolean.valueOf(Boolean.parseBoolean(OkConvertUtils.getString(obj, "false")))).get("workbook");
                sXSSFWorkbook.write(outputStream);
                outputStream.flush();
                outputStream.close();
                sXSSFWorkbook.dispose();
                sXSSFWorkbook.close();
                if (outputStream != null) {
                    outputStream.flush();
                    outputStream.close();
                }
                System.gc();
            } catch (Throwable th) {
                log.error(th.getMessage(), th);
                httpServletResponse.reset();
                httpServletResponse.setContentType("application/json; charset=utf-8");
                String message = th.getMessage();
                if ((th instanceof OutOfMemoryError) || (th instanceof StackOverflowError)) {
                    message = "数据量过大，内存溢出。";
                }
                httpServletResponse.getWriter().write(JSONObject.toJSONString(Result.error(message)));
                if (outputStream != null) {
                    outputStream.flush();
                    outputStream.close();
                }
                System.gc();
            }
            long currentTimeMillis2 = System.currentTimeMillis();
            double d = (currentTimeMillis2 - currentTimeMillis) / 60000.0d;
            double d2 = (currentTimeMillis2 - currentTimeMillis) / 1000.0d;
        } catch (Throwable th2) {
            if (outputStream != null) {
                outputStream.flush();
                outputStream.close();
            }
            System.gc();
            throw th2;
        }
    }

    @RequestMapping({"/print"})
    /* renamed from: a */
    public void printReport(HttpServletResponse httpServletResponse, HttpServletRequest httpServletRequest) throws Exception {
        renderTemplateWithParams(httpServletRequest, httpServletResponse, new HashMap(5), "jmreport/desreport/print.ftl");
    }

    @PostMapping({"/putFile"})
    @ResponseBody
    /* renamed from: h */
    public Result<JimuReport> uploadCoverImage(HttpServletRequest httpServletRequest, @RequestParam("id") String str) {
        String m644a;
        Result<JimuReport> result = new Result<>();
        try {
            MultipartFile file = ((MultipartHttpServletRequest) httpServletRequest).getFile("file");
            String uploadType = this.jimuReportUploadConfig.getUploadType();
            if (CommonConstant.ALIOSS.equals(uploadType)) {
                m644a = OssBootUtil.uploadMultipartFilePath(file, "jimureport/images");
            } else if (CommonConstant.MINIO.equals(uploadType)) {
                m644a = MinioUtil.uploadMultipartFileToMinio(file, "jimureport/images");
            } else {
                m644a = this.jimuFileUploadHandler.uploadFileWithDefaultStrategy(file, "jimureport");
            }
            JimuReport jimuReport = new JimuReport();
            if (OkConvertUtils.isNotEmpty(m644a) && OkConvertUtils.isNotEmpty(str)) {
                jimuReport.setId(str);
                jimuReport.setThumb(m644a);
                this.jmReportDesignService.updateById(jimuReport);
                result.setMessage("封面图上传成功!");
                result.setResult(jimuReport);
            }
        } catch (Exception e) {
            result.setSuccess(false);
            result.setMessage(JmConst.STRING_EMPTY);
            log.error(e.getMessage(), e);
        }
        return result;
    }

    @GetMapping({"/download/image"})
    @JimuNoLoginRequired
    @ResponseBody
    /* renamed from: f */
    public Result<Object> downloadImage(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse) throws IOException {
        String parameter = httpServletRequest.getParameter("imageUrl");
        Result<Object> result = new Result<>();
        if (OkConvertUtils.isEmpty(parameter)) {
            result.setSuccess(false);
            return result;
        }
        if (!parameter.contains("http")) {
            result.setSuccess(true);
            result.setResult(parameter);
        }
        String str = File.separator + "designreport" + File.separator + "images" + File.separator;
        String substring = parameter.substring(parameter.lastIndexOf("/") + 1);
        if (parameter.contains(JmConst.API_QUESTION_MARK)) {
            substring = parameter.substring(parameter.lastIndexOf("/") + 1, parameter.lastIndexOf(JmConst.API_QUESTION_MARK));
        }
        String upload = this.jimuReportUploadConfig.getPath().getUpload();
        String replace = parameter.replace("..", JmConst.STRING_EMPTY);
        FileTypeFilter.validateImageFile(substring);
        File file = new File(upload + str);
        if (!file.exists()) {
            file.mkdirs();
        }
        File file2 = new File(upload + str + substring);
        if (!file2.exists()) {
            JmReportUtil.downloadImage(replace, file2);
        }
        result.setSuccess(true);
        result.setResult(str + substring);
        return result;
    }

    @PostMapping({"/addDataSource"})
    /* renamed from: a */
    public Result<?> addDataSource(HttpServletRequest httpServletRequest, @RequestBody JmReportDataSource jmReportDataSource) {
        return this.reportDbService.addDataSource(jmReportDataSource, httpServletRequest);
    }

    @PostMapping({"/querySourceCode"})
    /* renamed from: b */
    public Result<?> querySourceCode(HttpServletRequest httpServletRequest, @RequestBody JmReportDataSource jmReportDataSource) {
        return Result.OK(Boolean.valueOf(this.reportDbService.querySourceCode(jmReportDataSource)));
    }

    @PostMapping({"/delDataSource"})
    /* renamed from: c */
    public Result<?> deleteDataSource(HttpServletRequest httpServletRequest, @RequestBody JmReportDataSource jmReportDataSource) {
        this.reportDbService.delDataSource(jmReportDataSource);
        return Result.OK("删除成功", true);
    }

    @PostMapping({"/testConnection"})
    /* renamed from: a */
    public Result testConnection(@RequestBody JmreportDynamicDataSourceVo jmreportDynamicDataSourceVo, HttpServletRequest httpServletRequest) {
        boolean booleanValue = this.jmBaseConfig.getFirewall() != null ? this.jmBaseConfig.getFirewall().getDataSourceSafe().booleanValue() : false;
        boolean m251a = CommonUtils.hasCommonElements(this.jimuTokenClient.getRoles(httpServletRequest), JmConst.ALLOW_DEV_SQL_ROLES);
        if (booleanValue && !m251a) {
            return Result.error("数据源安全模式下，禁止使用数据源连接测试！");
        }
        Connection connection = null;
        String jmreportDynamicDataSourceVo2 = jmreportDynamicDataSourceVo.toString();
        this.jmReportDbSourceService.verifyConnectNumber();
        Object m1389a = this.localCache.m1389a(jmreportDynamicDataSourceVo2);
        if (OkConvertUtils.isNotEmpty(m1389a)) {
            int intValue = OkConvertUtils.getInt(m1389a).intValue();
            if (intValue >= 3) {
                return Result.error("数据源已连接错误3次以上,请检查配置信息！");
            }
            if (intValue == 0) {
                return Result.OK("数据库连接成功", true);
            }
        } else {
            this.localCache.m1388a(jmreportDynamicDataSourceVo2, 0, DateUtils.MILLISECONDS_IN_AN_HOUR);
        }
        try {
            try {
                if (this.jmReportDbSourceService.isHave(JmConst.NO_SQL, jmreportDynamicDataSourceVo.getDbType())) {
                    if (this.jmreportNoSqlService.testConnection(jmreportDynamicDataSourceVo).booleanValue()) {
                        Result m351OK = Result.OK("数据库连接成功", true);
                        if (0 != 0) {
                            try {
                                if (!connection.isClosed()) {
                                    connection.close();
                                }
                            } catch (SQLException e) {
                                log.error(e.toString(), e);
                            }
                        }
                        return m351OK;
                    }
                    this.localCache.m1387a(jmreportDynamicDataSourceVo2, 1);
                    Result<Object> error = Result.error("数据库连接失败,请检查连接信息是否正确.");
                    if (0 != 0) {
                        try {
                            if (!connection.isClosed()) {
                                connection.close();
                            }
                        } catch (SQLException e2) {
                            log.error(e2.toString(), e2);
                        }
                    }
                    return error;
                }
                Class.forName(jmreportDynamicDataSourceVo.getDbDriver());
                DriverManager.setLoginTimeout(60);
                String m1412h = JmreportSqlUtils.m1412h(jmreportDynamicDataSourceVo.getDbUrl());
                Connection connection2 = DriverManager.getConnection(m1412h, jmreportDynamicDataSourceVo.getDbUsername(), jmreportDynamicDataSourceVo.getDbPassword());
                if (connection2 == null) {
                    this.localCache.m1387a(jmreportDynamicDataSourceVo2, 1);
                    Result m351OK2 = Result.OK("数据库连接失败：错误未知", true);
                    if (connection2 != null) {
                        try {
                            if (!connection2.isClosed()) {
                                connection2.close();
                            }
                        } catch (SQLException e3) {
                            log.error(e3.toString(), e3);
                        }
                    }
                    return m351OK2;
                }
                String name = DriverManager.getDriver(m1412h).getClass().getName();
                if ("org.mariadb.jdbc.Driver".equals(name) || "com.mysql.cj.jdbc.Driver".equals(name) || "com.mysql.jdbc.Driver".equals(name)) {
                    if ("MYSQL5.7".equals(jmreportDynamicDataSourceVo.getDbType().toUpperCase()) && !"com.mysql.cj.jdbc.Driver".equals(jmreportDynamicDataSourceVo.getDbDriver())) {
                        this.localCache.m1387a(jmreportDynamicDataSourceVo2, 1);
                        Result m351OK3 = Result.OK("数据库连接成功,数据库驱动可能不正确", false);
                        if (connection2 != null) {
                            try {
                                if (!connection2.isClosed()) {
                                    connection2.close();
                                }
                            } catch (SQLException e4) {
                                log.error(e4.toString(), e4);
                            }
                        }
                        return m351OK3;
                    }
                    if ("MYSQL5.5".equals(jmreportDynamicDataSourceVo.getDbType().toUpperCase()) && !"com.mysql.jdbc.Driver".equals(jmreportDynamicDataSourceVo.getDbDriver())) {
                        this.localCache.m1387a(jmreportDynamicDataSourceVo2, 1);
                        Result m351OK4 = Result.OK("数据库连接成功,数据库驱动可能不正确", false);
                        if (connection2 != null) {
                            try {
                                if (!connection2.isClosed()) {
                                    connection2.close();
                                }
                            } catch (SQLException e5) {
                                log.error(e5.toString(), e5);
                            }
                        }
                        return m351OK4;
                    }
                    if ("MARIADB".equals(jmreportDynamicDataSourceVo.getDbType().toUpperCase()) && !"org.mariadb.jdbc.Driver".equals(jmreportDynamicDataSourceVo.getDbDriver())) {
                        this.localCache.m1387a(jmreportDynamicDataSourceVo2, 1);
                        Result m351OK5 = Result.OK("数据库连接成功,数据库驱动可能不正确", false);
                        if (connection2 != null) {
                            try {
                                if (!connection2.isClosed()) {
                                    connection2.close();
                                }
                            } catch (SQLException e6) {
                                log.error(e6.toString(), e6);
                            }
                        }
                        return m351OK5;
                    }
                } else if (!name.equals(jmreportDynamicDataSourceVo.getDbDriver())) {
                    this.localCache.m1387a(jmreportDynamicDataSourceVo2, 1);
                    Result m351OK6 = Result.OK("数据库连接成功,数据库驱动可能不正确", false);
                    if (connection2 != null) {
                        try {
                            if (!connection2.isClosed()) {
                                connection2.close();
                            }
                        } catch (SQLException e7) {
                            log.error(e7.toString(), e7);
                        }
                    }
                    return m351OK6;
                }
                Result m351OK7 = Result.OK("数据库连接成功", true);
                if (connection2 != null) {
                    try {
                        if (!connection2.isClosed()) {
                            connection2.close();
                        }
                    } catch (SQLException e8) {
                        log.error(e8.toString(), e8);
                    }
                }
                return m351OK7;
            } catch (JimuReportException e9) {
                log.error(e9.toString(), e9);
                Result<Object> error2 = Result.error("数据库连接失败：" + e9.getMessage());
                if (0 != 0) {
                    try {
                        if (!connection.isClosed()) {
                            connection.close();
                        }
                    } catch (SQLException e10) {
                        log.error(e10.toString(), e10);
                        return error2;
                    }
                }
                return error2;
            } catch (Exception e11) {
                log.error(e11.toString(), e11);
                this.localCache.m1387a(jmreportDynamicDataSourceVo2, 1);
                Result<Object> error3 = Result.error("数据库连接失败：" + e11.getMessage());
                if (0 != 0) {
                    try {
                        if (!connection.isClosed()) {
                            connection.close();
                        }
                    } catch (SQLException e12) {
                        log.error(e12.toString(), e12);
                        return error3;
                    }
                }
                return error3;
            }
        } catch (Throwable th) {
            if (0 != 0) {
                try {
                    if (!connection.isClosed()) {
                        connection.close();
                    }
                } catch (SQLException e15) {
                    log.error(e15.toString(), e15);
                    throw th;
                }
            }
            throw th;
        }
    }

    @PostMapping({"/qurestApi"})
    /* renamed from: c */
    public Result<?> queryApi(@RequestBody JSONObject jSONObject, HttpServletRequest httpServletRequest) {
        String string = jSONObject.getString(apiSelectId);
        jSONObject.remove(apiSelectId);
        JmReportDb byId = this.reportDbService.getById(string);
        if (byId == null) {
            return Result.OK(JmConst.STRING_EMPTY, null);
        }
        String parameter = httpServletRequest.getParameter("token");
        if (OkConvertUtils.isEmpty(parameter)) {
            parameter = httpServletRequest.getHeader("token");
        }
        String apiUrl = byId.getApiUrl();
        Map<String, Object> userInfo = this.jimuTokenClient.getUserInfo(parameter);
        if (OkConvertUtils.isNotEmpty(apiUrl)) {
            JmReportUtil.getFullUrl(JmReportUtil.replaceDomainUrl(apiUrl, userInfo, this.jmBaseConfig.getApiBasePath()));
        }
        List<JmReportDbParam> list = this.jmReportDbParamService.list(byId.getId());
        if ("1".equals(byId.getDbType())) {
            Map apiData = this.jmReportDesignService.getApiData(byId, parameter, this.jmReportDesignService.getApiRequestParams(byId, JmReportUtil.m1197a(byId, jSONObject), "true", JmConst.STRING_EMPTY));
            Object obj = apiData.get(JmConst.DATA_LIST);
            JSONObject jSONObject2 = new JSONObject();
            jSONObject2.put(JmConst.JSON_DATA, obj);
            if (apiData.containsKey(JmConst.LINK_LIST)) {
                jSONObject2.put(JmConst.JSON_LINKS, apiData.get(JmConst.LINK_LIST));
            }
            return Result.OK(jSONObject2);
        }
        if ("3".equals(byId.getDbType())) {
            return Result.OK(JSONObject.parseObject(byId.getJsonData()));
        }
        if ("2".equals(byId.getDbType())) {
            HashMap hashMap = new HashMap(5);
            for (JmReportDbParam jmReportDbParam : list) {
                hashMap.put(jmReportDbParam.getParamName(), jmReportDbParam.getParamValue());
            }
            JSONObject.parseObject(byId.getJsonData());
            IDataSetFactory m1169d = JmReportUtil.getDataSetFactory(byId.getJavaType(), byId.getJavaValue());
            if ("1".equals(byId.getIsPage())) {
                return Result.OK(m1169d.createPageData(hashMap).getRecords());
            }
            return Result.OK(m1169d.createData(hashMap));
        }
        return null;
    }

    @PostMapping({"/qurestSql"})
    /* renamed from: d */
    public Result<?> querySql(@RequestBody JSONObject jSONObject, HttpServletRequest httpServletRequest) throws Exception {
        String string = jSONObject.getString(apiSelectId);
        jSONObject.remove(apiSelectId);
        JmReportDb byId = this.reportDbService.getById(string);
        List<Map<String, Object>> qurestechSql = this.reportDbService.qurestechSql(byId, jSONObject);
        this.jmReportDesignService.replaceDbCode(byId, qurestechSql);
        return Result.OK(JmReportUtil.convertListMap(qurestechSql));
    }

    @GetMapping({"/dataCodeExist"})
    /* renamed from: a */
    public Result<Boolean> checkDataCodeExist(@RequestParam(name = "reportId", required = false) String str, @RequestParam(name = "code") String str2) {
        return Result.OK(Boolean.valueOf(this.reportDbService.getCount(str, str2) > 0));
    }

    @GetMapping({"/getQueryInfo"})
    /* renamed from: a */
    public Result<Map<String, Object>> getQueryInfo(@RequestParam(name = "reportId") String str, HttpServletRequest httpServletRequest, @RequestParam("param") String str2) throws Exception {
        List<QueryVO> reportQueryInfo = this.jmReportDesignService.getReportQueryInfo(str, str2);
        HashMap hashMap = new HashMap(5);
        hashMap.put("list", reportQueryInfo);
        JimuReport byId = this.jmReportDesignService.getById(str);
        hashMap.put("submitForm", byId.getSubmitForm());
        Map<String, Object> systemParam = JmReportUtil.getSystemParam();
        if (!CollectionUtils.isEmpty(systemParam)) {
            byId.setJsStr(JmReportUtil.replaceHashPlaceholders(byId.getJsStr(), systemParam));
        }
        hashMap.put("jsStr", byId.getJsStr());
        hashMap.put("cssStr", byId.getCssStr());
        hashMap.put("rpName", byId.getName());
        hashMap.put("jsonStr", byId.getJsonStrJson());
        return Result.OK(hashMap);
    }

    @RequestMapping({"/addChart"})
    /* renamed from: b */
    public Result<?> addChart(@RequestParam(name = "chartType") String str, HttpServletRequest httpServletRequest) {
        return Result.OK(this.jmReportDesignService.addChart(str));
    }

    @PostMapping({"/queryTableName"})
    /* renamed from: a */
    public Result<?> queryTableName(HttpServletRequest httpServletRequest, @RequestParam("dbSource") String str, @RequestParam("tableName") String str2, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "50") Integer num2) throws Exception {
        return Result.OK(PageUtil.m1268a(this.reportDbService.queryTableName(str, str2), num, num2));
    }

    @PostMapping({"/queryTableFields"})
    /* renamed from: c */
    public Result<?> queryTableFields(HttpServletRequest httpServletRequest, @RequestParam("dbSource") String str, @RequestParam("tableName") String str2) throws Exception {
        return Result.OK(this.reportDbService.loadDsTableFields(str, str2));
    }

    @GetMapping({"/getReportByUser"})
    /* renamed from: i */
    public Result<List<JimuReport>> getReportByUser(HttpServletRequest httpServletRequest, @RequestParam(name = "reportId") String str) {
        Result<List<JimuReport>> result = new Result<>();
        String str2 = JmConst.STRING_EMPTY;
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode()) && OkConvertUtils.isNotEmpty(this.jimuTokenClient.getToken())) {
            str2 = OkConvertUtils.getString(this.jimuTokenClient.getUsername(httpServletRequest), JmConst.SAAS_NOT_GET_USERACCOUNT);
        }
        List<JimuReport> reportByUser = this.jmReportDesignService.getReportByUser(str2, str);
        result.setSuccess(true);
        result.setResult(reportByUser);
        return result;
    }

    @GetMapping({"/getReportChars"})
    /* renamed from: b */
    public Result<List<JSONObject>> getReportCharts(@RequestParam(name = "reportId") String str, @RequestParam(name = "charId", required = false) String str2) {
        Object obj;
        ArrayList arrayList = new ArrayList();
        JimuReport byId = this.jmReportDesignService.getById(str);
        if (byId != null && null != (obj = byId.getJsonStrJson().get("chartList"))) {
            JSONArray parseArray = JSONArray.parseArray(obj.toString());
            for (int i = 0; i < parseArray.size(); i++) {
                JSONObject jSONObject = new JSONObject();
                Object obj2 = parseArray.getJSONObject(i).get(JmConst.LAYER_ID);
                Object obj3 = JSONObject.parseObject(parseArray.getJSONObject(i).get("config").toString()).getJSONObject("title").get("text");
                if (null != obj3 && null != obj2) {
                    if (OkConvertUtils.isNotEmpty(str2) && !str2.equals(obj2)) {
                        jSONObject.put("id", obj2);
                        jSONObject.put("name", obj3);
                        arrayList.add(jSONObject);
                    }
                    if (OkConvertUtils.isEmpty(str2)) {
                        jSONObject.put("id", obj2);
                        jSONObject.put("name", obj3);
                        arrayList.add(jSONObject);
                    }
                }
            }
        }
        return Result.OK(arrayList);
    }

    @PostMapping({"/getCharData"})
    /* renamed from: e */
    public Result<JSONObject> getChartData(@RequestBody JSONObject jSONObject, HttpServletRequest httpServletRequest) {
        String parameter = httpServletRequest.getParameter("X-Access-Token");
        return Result.OK(this.jmReportDesignService.getCharData(jSONObject.getString(JmConst.Form_Constant.REPORT_ID), jSONObject.getString("charId"), jSONObject.getString("params"), parameter));
    }

    @GetMapping({"/verificationToken"})
    @JimuNoLoginRequired
    /* renamed from: c */
    public void verifyToken(HttpServletRequest httpServletRequest) {
        this.jimuTokenClient.verifyToken(httpServletRequest);
    }

    @PostMapping({"/exportPdfStream"})
    /* renamed from: c */
    public void exportPdfStream(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse, @RequestBody JSONObject jSONObject) throws Exception {
        HashMap hashMap = new HashMap(httpServletRequest.getParameterMap());
        if (hashMap.containsKey("token")) {
            hashMap.remove("token");
        }
        String string = jSONObject.getString(JmConst.EXCEL_CONFIG_ID);
        JSONObject jSONObject2 = jSONObject.getJSONObject("queryParam");
        jSONObject2.put(JmConst.PRINT_ALL, true);
        JimuReport result = this.jmReportDesignService.show(string, jSONObject2.toJSONString(), null).getResult();
        String parameter = httpServletRequest.getParameter("dpi");
        float f = 96.0f;
        if (OkConvertUtils.isNotEmpty(parameter)) {
            f = Float.parseFloat(parameter);
        }
        this.baseExportPdf.exportToPdf(result, jSONObject.getJSONArray("base64Arry"), f, httpServletResponse);
    }

    @GetMapping({"/getLinkageChartInfo"})
    /* renamed from: d */
    public Result<Object> getLinkageChartInfo(HttpServletRequest httpServletRequest) {
        String parameter = httpServletRequest.getParameter(JmConst.Form_Constant.REPORT_ID);
        String parameter2 = httpServletRequest.getParameter("dbCode");
        List<JmReportDbParam> queryParamByDbcode = this.jmReportDbParamService.queryParamByDbcode(parameter, httpServletRequest.getParameter("linkageDbCode"));
        List<JmReportDbField> queryFieldsByDbcode = this.jmReportDbFieldService.queryFieldsByDbcode(parameter, parameter2);
        HashMap hashMap = new HashMap(5);
        hashMap.put("paramList", queryParamByDbcode);
        hashMap.put("fieldList", queryFieldsByDbcode);
        return Result.OK(hashMap);
    }

    @GetMapping({"/getListReportDb"})
    /* renamed from: c */
    public Result<Map<String, Object>> getListReportDb(@RequestParam(name = "reportId") String str) {
        HashMap hashMap = new HashMap(5);
        List<JmReportDb> listReportDb = this.reportDbService.getListReportDb(str);
        new HashMap(5);
        HashMap hashMap2 = new HashMap(5);
        for (JmReportDb jmReportDb : listReportDb) {
            hashMap2.put(jmReportDb.getDbCode(), this.jmReportDbParamService.list(jmReportDb.getId()));
        }
        hashMap.put("reportDbParam", hashMap2);
        return Result.OK(hashMap);
    }

    @GetMapping({"/dictCodeSearch"})
    /* renamed from: a */
    public Result<List<JmDictModel>> searchDictCode(@RequestParam(name = "key") String str, @RequestParam(name = "text") String str2, @RequestParam(name = "reportId") String str3, @RequestParam(name = "paramSearch") String str4, @RequestParam(name = "params") String str5, @RequestParam(name = "pageNo", defaultValue = "1") Integer num) throws Exception {
        Result<List<JmDictModel>> result = new Result<>();
        List<JmReportDb> listReportDb = this.reportDbService.getListReportDb(str3);
        this.jimuTokenClient.getUsername();
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        String[] split = str.split("__");
        for (JmReportDb jmReportDb : listReportDb) {
            if (split.length == 2 && split[0].equals(jmReportDb.getDbCode())) {
                List<JmReportDbField> byDbId = this.jmReportDbFieldService.getByDbId(jmReportDb.getId());
                if ("false".equals(str4)) {
                    for (JmReportDbField jmReportDbField : byDbId) {
                        if (jmReportDbField.getFieldName().equals(split[1])) {
                            result.setResult(this.jmReportDesignService.queryQueryDictList(jmReportDb, jmReportDbField, str2, str5, num));
                            result.setSuccess(true);
                            return result;
                        }
                    }
                } else {
                    for (JmReportDbParam jmReportDbParam : this.jmReportDbParamService.list(jmReportDb.getId())) {
                        if (jmReportDbParam.getParamName().equals(split[1])) {
                            result.setResult(this.jmReportDictService.queryDictListByCode(jmReportDbParam.getDictCode(), split[1], str2, jmReportDb.getDbSource(), jmReportDbParam.getExtJson(), num, false));
                            result.setSuccess(true);
                            return result;
                        }
                    }
                }
            }
        }
        return null;
    }

    @GetMapping({"/getDataSourceByPage"})
    /* renamed from: a */
    public Result<?> getDataSourceByPage(HttpServletRequest httpServletRequest, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2) {
        String str = JmConst.STRING_EMPTY;
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            str = this.jimuTokenClient.getUsername(httpServletRequest);
            if (OkConvertUtils.isEmpty(str)) {
                return Result.error("当前无登录用户");
            }
        }
        return Result.OK(this.reportDbService.getDataSourceByPages(str, num, num2));
    }

    @GetMapping({"/getDataSourceById"})
    /* renamed from: j */
    public Result<?> getDataSourceById(HttpServletRequest httpServletRequest, @RequestParam(name = "id") String str) throws Exception {
        JmReportDataSource selectById = this.jmReportDbSourceService.selectById(str);
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            if (!OkConvertUtils.getString(this.jimuTokenClient.getUsername(httpServletRequest), JmConst.SAAS_NOT_GET_USERACCOUNT).equals(selectById.getCreateBy())) {
                return Result.error("开启了Saas模式：用户只能看自己的数据！");
            }
        } else if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode()) && !OkConvertUtils.getString(this.jimuTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT).equals(selectById.getTenantId())) {
            return Result.error("开启了Saas模式：用户只能看所属租户的数据！");
        }
        if (OkConvertUtils.isNotEmpty(selectById)) {
            String dbPassword = selectById.getDbPassword();
            if (dbPassword.startsWith(JmConst.PASSWORD_PRE_NEW)) {
                selectById.setDbPassword(EncryptionUtil.decryptPassword(dbPassword));
            } else if (dbPassword.startsWith(JmConst.PASSWORD_PRE)) {
                selectById.setDbPassword(DesUtils.decryptWithTimestamp(selectById.getDbPassword().replace(JmConst.PASSWORD_PRE, JmConst.STRING_EMPTY)));
            }
        }
        return Result.OK(selectById);
    }

    @GetMapping({"/exportReportConfig"})
    @ResponseBody
    /* renamed from: d */
    public Result<Object> exportReportConfig(@RequestParam(name = "id") String str) {
        HashMap hashMap = new HashMap(5);
        try {
//            hashMap.put("file", Base64Utils.encodeToString(this.jmReportDesignService.getExportReportConfigJsonString(str).getBytes("utf-8")));
            hashMap.put("file", Base64.getEncoder().encode(this.jmReportDesignService.getExportReportConfigJsonString(str).getBytes("utf-8")));
            hashMap.put(DesformConstant.SUCCESS, true);
        } catch (Exception e) {
            log.error("导出文件文件出错，e:{}", e);
            hashMap.put("error", e.getMessage());
        }
        return Result.OK(hashMap);
    }

    @RequestMapping(value = {"/importReportConfig"}, method = {RequestMethod.POST})
    /* renamed from: a */
    public Result<Object> importReportConfig(@RequestParam("file") MultipartFile multipartFile, HttpServletRequest httpServletRequest) {
        try {
            this.jmReportDesignService.importReportJson(multipartFile, httpServletRequest.getParameter("type"));
            return Result.OK("导入成功！");
        } catch (Exception e) {
            log.error("导入文件文件出错，e:{}", e);
            return Result.error("导入失败！");
        }
    }

    @GetMapping({"/generateTemplateByDesign"})
    /* renamed from: a */
    public void generateTemplateByDesign(@RequestParam(value = "desformId", required = false) String str, @RequestParam(value = "desformCode", required = false) String str2, @RequestParam("regeneration") Boolean bool, HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse) throws Exception {
        String str3;
        String str4;
        String baseUrl = DesUtils.getBaseUrl();
        if (baseUrl.endsWith("/")) {
            baseUrl = baseUrl.substring(0, baseUrl.lastIndexOf("/"));
        }
        HashMap hashMap = new HashMap();
        hashMap.put("X-Access-Token", this.jimuTokenClient.getToken(httpServletRequest));
        if (OkConvertUtils.isNotEmpty(str)) {
            str3 = baseUrl + DesformConstant.DESFORM_QUERY_BY_ID_OR_CODE_ID + str;
            str4 = baseUrl + DesformConstant.DESFORM_API_V2_DATA.replace("${desformId}", str);
        } else {
            str3 = baseUrl + DesformConstant.DESFORM_QUERY_BY_ID_OR_CODE_DESFORM_CODE + str2;
            str4 = baseUrl + DesformConstant.DESFORM_API_DATA.replace("${desformCode}", str2);
        }
        JSONObject parseObject = JSONObject.parseObject((String) RestTemplateUtils.m1278a(str3, (Map<String, String>) hashMap, String.class, new Object[0]).getBody());
        if (parseObject.getBoolean(DesformConstant.SUCCESS).booleanValue()) {
            String string = parseObject.getJSONObject(DesformConstant.RESULT).getString(DesformConstant.DESFORM_CODE);
            httpServletResponse.sendRedirect(baseUrl + JmConst.JM_DESIGN_URL + String.valueOf(this.desGenerateService.generateTemplateByDesign(str4, parseObject.getJSONObject(DesformConstant.RESULT).getString("id"), string, (String) RestTemplateUtils.m1278a(baseUrl + DesformConstant.DESFORM_API_FIELDS + string + DesformConstant.SUB_TABLE + true, (Map<String, String>) hashMap, String.class, new Object[0]).getBody(), baseUrl, bool).get(JmConst.EXCEL_CONFIG_ID)) + "?token=" + this.jimuTokenClient.getToken(httpServletRequest) + "&tenantId=" + this.jimuTokenClient.getTenantId());
            return;
        }
        throw new JimuReportException("生成模板失败");
    }

    @DeleteMapping({"/deleteReportById"})
    /* renamed from: k */
    public Result<?> m426k(HttpServletRequest httpServletRequest, @RequestParam(name = "id") String str) {
        this.saasModeSecurityUtil.rejectAccessSaasData(httpServletRequest, str);
        this.jmReportDesignService.deleteById(str);
        return Result.OK("删除成功!", true);
    }

    @PostMapping({"/revertReportById"})
    /* renamed from: b */
    public Result<?> revertReportById(HttpServletRequest httpServletRequest, @RequestBody JmReportDb jmReportDb) {
        this.saasModeSecurityUtil.rejectAccessSaasData(httpServletRequest, jmReportDb.getId());
        JimuReport jimuReport = new JimuReport();
        jimuReport.setId(jmReportDb.getId());
        jimuReport.setDelFlag(CommonConstant.ZERO);
        this.jmReportDesignService.updateById(jimuReport);
        return Result.OK("还原成功!", true);
    }

    @PostMapping({"/generateTestData"})
    /* renamed from: e */
    public Result<List<Map<String, Object>>> generateTestData(@RequestBody String str) {
        return Result.OK(this.jmReportDesignService.generateTestData(str));
    }

    @RequiresRoles(value = {"admin", "lowdeveloper", "dbadeveloper"}, logical = Logical.OR)
    @DeleteMapping({"/clearRecycleBin"})
    /* renamed from: e */
    public Result<String> clearRecycleBin(HttpServletRequest httpServletRequest) {
        this.jmReportDesignService.clearRecycleBin(httpServletRequest);
        return Result.OK("清空回收站成功！");
    }

    @GetMapping({"/getDataSourceType"})
    /* renamed from: f */
    public Result<String> getDataSourceType(@RequestParam(value = "dbKey", required = false) String str) {
        String databaseType;
        if (OkConvertUtils.isNotEmpty(str)) {
            JmReportDataSource byId = this.jmReportDbSourceService.getById(str);
            if (null != byId && OkConvertUtils.isNotEmpty(byId.getDbType())) {
                databaseType = byId.getDbType();
            } else {
                databaseType = "mysql";
            }
        } else {
            databaseType = CommonUtils.getDatabaseType();
        }
        return Result.OK(databaseType.toLowerCase());
    }

    @PostMapping({"/updateNameById"})
    /* renamed from: a */
    public Result<String> updateReportNameById(@RequestBody JimuReport jimuReport) {
        this.jmReportDesignService.updateNameById(jimuReport);
        return Result.OK(JmConst.STRING_EMPTY);
    }

    @GetMapping({"/query/multiple/initValue"})
    /* renamed from: a */
    public Result<List<JmDictModel>> queryMultipleInitValue(@RequestParam(name = "key") String str, @RequestParam(name = "reportId") String str2, @RequestParam(name = "paramSearch") String str3, @RequestParam(name = "intValue") String str4) {
        if (OkConvertUtils.isEmpty(str4)) {
            return null;
        }
        Result<List<JmDictModel>> result = new Result<>();
        List<JmReportDb> listReportDb = this.reportDbService.getListReportDb(str2);
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        String[] split = str.split("__");
        for (JmReportDb jmReportDb : listReportDb) {
            if (split.length == 2 && split[0].equals(jmReportDb.getDbCode())) {
                List<JmReportDbField> byDbId = this.jmReportDbFieldService.getByDbId(jmReportDb.getId());
                if ("false".equals(str3)) {
                    for (JmReportDbField jmReportDbField : byDbId) {
                        if (jmReportDbField.getFieldName().equals(split[1])) {
                            result.setResult(this.jmReportDictService.queryDictListByInitValue(jmReportDbField.getDictCode(), jmReportDbField.getFieldName(), str4, jmReportDb.getDbSource()));
                            result.setSuccess(true);
                            return result;
                        }
                    }
                } else {
                    for (JmReportDbParam jmReportDbParam : this.jmReportDbParamService.list(jmReportDb.getId())) {
                        if (jmReportDbParam.getParamName().equals(split[1])) {
                            result.setResult(this.jmReportDictService.queryDictListByInitValue(jmReportDbParam.getDictCode(), jmReportDbParam.getParamName(), str4, jmReportDb.getDbSource()));
                            result.setSuccess(true);
                            return result;
                        }
                    }
                }
            }
        }
        return null;
    }
}
