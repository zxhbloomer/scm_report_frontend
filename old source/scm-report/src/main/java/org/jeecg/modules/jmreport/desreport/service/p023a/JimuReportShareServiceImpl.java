package org.jeecg.modules.jmreport.desreport.service.p023a;

import java.util.*;

import jakarta.servlet.http.HttpServletRequest;
import org.apache.commons.lang3.ArrayUtils;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.EncryptionUtil;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.config.firewall.interceptor.enums.ShareUrlEnum;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportLinkDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportShareDao;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportShare;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDb;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.model.JmReportShareVo;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService;
import org.jeecg.modules.jmreport.desreport.util.HttpsUtils;
import org.jeecg.modules.jmreport.desreport.util.JmPageUtil;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.HandlerMapping;

/* compiled from: JimuReportShareServiceImpl.java */
@Service("jimuReportShareServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.g */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/g.class */
public class JimuReportShareServiceImpl implements IJimuReportShareService {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportShareServiceImpl.class);

    @Autowired
    private JimuReportShareDao jimuReportShareDao;

    @Autowired
    private JimuReportDao jimuReportDao;

    @Autowired
    private JimuReportDbDao jimuReportDbDao;

    @Autowired
    private JimuReportLinkDao jimuReportLinkDao;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService
    public JimuReportShare selectJurisdiction(String reportId) {
        return this.jimuReportShareDao.selectJurisdiction(reportId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService
    public boolean isSharingEffective(String reportIdUrl, HttpServletRequest request) {
        JmReportDb jmReportDb;
        if (ShareUrlEnum.getShareUrls().stream().anyMatch(str -> {
            return reportIdUrl.startsWith(str);
        })) {
            String str2 = JmConst.STRING_EMPTY;
            if (reportIdUrl.startsWith(ShareUrlEnum.GET_QUERY_INFO.getValue()) || reportIdUrl.startsWith(ShareUrlEnum.SHARE_VERIFICATION.getValue())) {
                str2 = request.getParameter(JmConst.Form_Constant.REPORT_ID);
            } else if (reportIdUrl.startsWith(ShareUrlEnum.QUERYMAP_BY_CODE.getValue()) || reportIdUrl.startsWith(ShareUrlEnum.GET_CHAR_DATA.getValue())) {
                str2 = HttpsUtils.getJsonFieldFromRequest(request, JmConst.Form_Constant.REPORT_ID);
            } else if (reportIdUrl.startsWith(ShareUrlEnum.EXPORT_PDF_STREAM.getValue()) || reportIdUrl.startsWith(ShareUrlEnum.EXPORT_ALL_EXCEL_STREAM.getValue())) {
                str2 = HttpsUtils.getJsonFieldFromRequest(request, JmConst.EXCEL_CONFIG_ID);
            } else if (reportIdUrl.startsWith(ShareUrlEnum.QUREST_SQL.getValue()) || reportIdUrl.startsWith(ShareUrlEnum.QUREST_API.getValue())) {
                String m1141a = HttpsUtils.getJsonFieldFromRequest(request, "apiSelectId");
                if (OkConvertUtils.isNotEmpty(m1141a) && (jmReportDb = this.jimuReportDbDao.get(m1141a)) != null) {
                    str2 = jmReportDb.getJimuReportId();
                }
            } else if (reportIdUrl.startsWith(ShareUrlEnum.SHOW_DATA.getValue())) {
                str2 = request.getParameter("id");
                if (OkConvertUtils.isEmpty(str2)) {
                    str2 = HttpsUtils.getJsonFieldFromRequest(request, "id");
                }
            } else {
                str2 = (String) ((Map) request.getAttribute(HandlerMapping.URI_TEMPLATE_VARIABLES_ATTRIBUTE)).get("id");
            }
            if (OkConvertUtils.isEmpty(str2)) {
                return false;
            }
            JimuReportShare selectJurisdiction = selectJurisdiction(str2);
            if (OkConvertUtils.isNotEmpty(selectJurisdiction.getShareToken())) {
                return isShareingToken(reportIdUrl, request);
            }
            return "0".equals(compareToDate(selectJurisdiction).getStatus());
        }
        return ShareUrlEnum.getDragShareUrls().stream().anyMatch(str3 -> {
            return reportIdUrl.startsWith(str3);
        });
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService
    public String getExtractionCode() {
        StringBuilder sb = new StringBuilder(4);
        for (int i = 0; i < 4; i++) {
            sb.append("0123456789abcdefghijklmnopqrstuvwxyz".charAt(new Random().nextInt("0123456789abcdefghijklmnopqrstuvwxyz".length())));
        }
        return sb.toString();
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService
    public JimuReportShare compareToDate(JimuReportShare jurisdiction) {
        Date lastUpdateTime = jurisdiction.getLastUpdateTime();
        String termOfValidity = jurisdiction.getTermOfValidity();
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(lastUpdateTime);
        if ("2".equals(termOfValidity)) {
            calendar.add(5, 7);
        } else if ("3".equals(termOfValidity)) {
            calendar.add(5, 1);
        } else {
            return jurisdiction;
        }
        if (!new Date().before(calendar.getTime())) {
            jurisdiction.setStatus("1");
            this.jimuReportShareDao.update(jurisdiction);
            return jurisdiction;
        }
        return jurisdiction;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService
    public String passwordVerification(String reportId, String lock) {
        Long count = this.jimuReportDao.count(reportId);
        if (null == count || 0 == count.longValue()) {
            return CommonConstant.NO_EXIST;
        }
        JimuReportShare selectJurisdiction = this.jimuReportShareDao.selectJurisdiction(reportId);
        if (null == selectJurisdiction) {
            return "3";
        }
        JimuReportShare compareToDate = compareToDate(selectJurisdiction);
        if ("1".equals(compareToDate.getStatus())) {
            return "1";
        }
        if ("0".equals(compareToDate.getPreviewLockStatus())) {
            return "0";
        }
        if (!OkConvertUtils.isEmpty(lock) && compareToDate.getPreviewLock().equals(lock)) {
            return "0";
        }
        return "2";
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService
    public JimuReportShare addAndEdit(JimuReportShare jurisdiction) {
        String reportId = jurisdiction.getReportId();
        if ("1".equals(jurisdiction.getPreviewLockStatus())) {
            jurisdiction.setPreviewLock(getExtractionCode());
        }
        JimuReportShare selectJurisdiction = this.jimuReportShareDao.selectJurisdiction(reportId);
        jurisdiction.setLastUpdateTime(new Date());
        if (OkConvertUtils.isNotEmpty(jurisdiction.getStatus()) && "1".equals(jurisdiction.getStatus())) {
            jurisdiction.setPreviewUrl(JmConst.STRING_EMPTY);
        } else {
            try {
                if (OkConvertUtils.isNotEmpty(jurisdiction.getVerifyShareToken()) && "1".equals(jurisdiction.getVerifyShareToken())) {
                    String m288g = EncryptionUtil.hashMD5ToHex(SnowflakeIdWorker.generateId().toString());
                    jurisdiction.setPreviewUrl(CommonConstant.SHAREVIEW + jurisdiction.getReportId() + "?shareToken=" + m288g);
                    jurisdiction.setShareToken(m288g);
                } else {
                    jurisdiction.setPreviewUrl(CommonConstant.SHAREVIEW + jurisdiction.getReportId());
                    jurisdiction.setShareToken(JmConst.STRING_EMPTY);
                }
            } catch (Exception e) {
                log.error("浏览链接生成失败");
                log.error(e.getMessage(), e);
            }
        }
        if (null == selectJurisdiction) {
            jurisdiction.setId(String.valueOf(SnowflakeIdWorker.generateId()));
            this.jimuReportShareDao.insert(jurisdiction);
        } else {
            jurisdiction.setId(selectJurisdiction.getId());
            this.jimuReportShareDao.update(jurisdiction);
        }
        return jurisdiction;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService
    public boolean isShareingToken(String requestPath, HttpServletRequest request) {
        JimuReportShare shareByShareToken;
        String header = request.getHeader(JmConst.JMREPORT_SHARE_TOKEN);
        String str = JmConst.STRING_EMPTY;
        if (OkConvertUtils.isEmpty(header)) {
            header = request.getParameter(JmConst.SHARE_TOKEN);
        }
        String parameter = request.getParameter("jmLink");
        if (OkConvertUtils.isNotEmpty(parameter)) {
            try {
//                String[] split = new String(Base64Utils.decodeFromString(parameter)).split("\\|\\|");
                String[] split = new String(Base64.getDecoder().decode(parameter)).split("\\|\\|");
                if (ArrayUtils.isNotEmpty(split) && split.length == 2) {
                    header = split[0];
                    str = split[1];
                }
            } catch (IllegalArgumentException e) {
                log.error("解密失败：" + e.getMessage());
                log.error(e.getMessage(), e);
                return false;
            }
        }
        if (OkConvertUtils.isEmpty(header) || (shareByShareToken = this.jimuReportShareDao.getShareByShareToken(header)) == null || !"0".equals(compareToDate(shareByShareToken).getStatus())) {
            return false;
        }
        if (requestPath.startsWith("/jmreport/view")) {
            if (OkConvertUtils.isNotEmpty(str)) {
                Long selectLinkCountByLinkId = this.jimuReportLinkDao.selectLinkCountByLinkId(str);
                if (null == selectLinkCountByLinkId || selectLinkCountByLinkId.longValue() > 0) {
                    return true;
                }
                return true;
            }
            return false;
        }
        return true;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService
    public JmPage<JmReportShareVo> getSharePageList(Integer pageNo, Integer pageSize, String reportName, HttpServletRequest request) {
        String str = JmConst.STRING_EMPTY;
        String str2 = JmConst.STRING_EMPTY;
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            str = OkConvertUtils.getString(this.jimuTokenClient.getUsername(request), JmConst.SAAS_NOT_GET_USERACCOUNT);
        }
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            str2 = OkConvertUtils.getString(this.jimuTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT);
        }
        if (OkConvertUtils.isNotEmpty(reportName)) {
            reportName = "%" + reportName + "%";
        }
//        return C0120g.m1144a(this.jimuReportLinkDao.getSharePageList(pageNo, pageSize, reportName, str, str2));
        return (JmPage<JmReportShareVo>) JmPageUtil.convertToJmPage(this.jimuReportLinkDao.getSharePageList(pageNo, pageSize, reportName, str, str2));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService
    public void batchCancelShareByIds(String ids) {
        if (OkConvertUtils.isNotEmpty(ids)) {
            this.jimuReportLinkDao.batchCancelShareByIds(Arrays.asList(ids.split(JmConst.COMMA)));
        }
    }
}
