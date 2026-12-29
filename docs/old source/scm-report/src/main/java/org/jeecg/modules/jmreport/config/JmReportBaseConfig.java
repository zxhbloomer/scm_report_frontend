package org.jeecg.modules.jmreport.config;

import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.oss.dto.Firewall;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@ConfigurationProperties(prefix = "jeecg.jmreport")
@Configuration("jmReportBaseConfig")
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/config/JmReportBaseConfig.class */
public class JmReportBaseConfig {
    private String saasMode;
    private Firewall firewall;
    private String customPrePath;
    private Integer col;
    private Integer row;
    private List<Integer> pageSize;
    private String datasource;
    private List<Map<String, Object>> printPaper;
    private Boolean autoSave;
    private Long interval;
    private String apiBasePath;
    private Integer connectTimeout;
    private String printCallBackUrl;

    @Deprecated
    private Boolean saas = false;
    private String signatureSecret = null;
    private Integer pageSizeNumber = 10000;
    private Long exportTimeout = 600000L;
    private String exportExcelPattern = JmConst.EXCEL_FAST;
    private Boolean exportDisabled = false;
    public Integer selectShowTotal = 10;
    private Boolean enableQueryAll = false;
    private Boolean enableSaveAsOpen = false;

    public Integer getCol() {
        return this.col;
    }

    public void setCol(Integer col) {
        this.col = col;
    }

    public List<Integer> getPageSize() {
        return this.pageSize;
    }

    public void setPageSize(List<Integer> pageSize) {
        this.pageSize = pageSize;
    }

    public List<Map<String, Object>> getPrintPaper() {
        return this.printPaper;
    }

    public void setPrintPaper(List<Map<String, Object>> printPaper) {
        this.printPaper = printPaper;
    }

    public String getDatasource() {
        return this.datasource;
    }

    public void setDatasource(String datasource) {
        this.datasource = datasource;
    }

    public Boolean getAutoSave() {
        return this.autoSave;
    }

    public void setAutoSave(Boolean autoSave) {
        this.autoSave = autoSave;
    }

    public Long getInterval() {
        return this.interval;
    }

    public void setInterval(Long interval) {
        this.interval = interval;
    }

    public String getApiBasePath() {
        return this.apiBasePath;
    }

    public void setApiBasePath(String apiBasePath) {
        this.apiBasePath = apiBasePath;
    }

    public Integer getPageSizeNumber() {
        return this.pageSizeNumber;
    }

    public void setPageSizeNumber(Integer pageSizeNumber) {
        this.pageSizeNumber = pageSizeNumber;
    }

    public Integer getConnectTimeout() {
        return this.connectTimeout;
    }

    public void setConnectTimeout(Integer connectTimeout) {
        this.connectTimeout = connectTimeout;
    }

    public Long getExportTimeout() {
        return this.exportTimeout;
    }

    public void setExportTimeout(Long exportTimeout) {
        this.exportTimeout = exportTimeout;
    }

    public String getExportExcelPattern() {
        return this.exportExcelPattern;
    }

    public void setExportExcelPattern(String exportExcelPattern) {
        this.exportExcelPattern = exportExcelPattern;
    }

    public String getCustomPrePath() {
        return this.customPrePath;
    }

    public void setCustomPrePath(String customPrePath) {
        this.customPrePath = customPrePath;
    }

    public Boolean getExportDisabled() {
        return this.exportDisabled;
    }

    public void setExportDisabled(Boolean exportDisabled) {
        this.exportDisabled = exportDisabled;
    }

    public Integer getSelectShowTotal() {
        return this.selectShowTotal;
    }

    public void setSelectShowTotal(Integer selectShowTotal) {
        this.selectShowTotal = selectShowTotal;
    }

    public String getSignatureSecret() {
        return this.signatureSecret;
    }

    public void setSignatureSecret(String signatureSecret) {
        this.signatureSecret = signatureSecret;
    }

    public String getPrintCallBackUrl() {
        return this.printCallBackUrl;
    }

    public void setPrintCallBackUrl(String printCallBackUrl) {
        this.printCallBackUrl = printCallBackUrl;
    }

    public Integer getRow() {
        return this.row;
    }

    public void setRow(Integer row) {
        this.row = row;
    }

    public Firewall getFirewall() {
        return this.firewall;
    }

    public void setFirewall(Firewall firewall) {
        this.firewall = firewall;
    }

    public String getSaasMode() {
        return this.saasMode;
    }

    public void setSaasMode(String saasMode) {
        this.saasMode = saasMode;
    }

    public Boolean getSaas() {
        if (OkConvertUtils.isNotEmpty(this.saasMode) && JmConst.SAAS_MODE_CREATED.equals(this.saasMode)) {
            return true;
        }
        return false;
    }

    public void setSaas(Boolean saas) {
    }

    public Boolean getEnableQueryAll() {
        return this.enableQueryAll;
    }

    public void setEnableQueryAll(Boolean enableQueryAll) {
        this.enableQueryAll = enableQueryAll;
    }

    public Boolean getEnableSaveAsOpen() {
        return this.enableSaveAsOpen;
    }

    public void setEnableSaveAsOpen(Boolean enableSaveAsOpen) {
        this.enableSaveAsOpen = enableSaveAsOpen;
    }

    public String toString() {
        return "JmReportBaseConfig{, saasMode=" + this.saasMode + ", signatureSecret='" + OkConvertUtils.getString(this.signatureSecret) + "', customPrePath='" + OkConvertUtils.getString(this.customPrePath) + "', col=" + this.col + ", row=" + this.row + ", pageSize=" + this.pageSize + ", datasource='" + OkConvertUtils.getString(this.datasource) + "', printPaper=" + this.printPaper + ", autoSave=" + this.autoSave + ", interval=" + this.interval + ", apiBasePath='" + OkConvertUtils.getString(this.apiBasePath) + "', pageSizeNumber=" + this.pageSizeNumber + ", connectTimeout=" + this.connectTimeout + ", exportExcelPattern='" + OkConvertUtils.getString(this.exportExcelPattern) + "', exportDisabled=" + this.exportDisabled + ", selectShowTotal=" + this.selectShowTotal + ", printCallBackUrl='" + OkConvertUtils.getString(this.printCallBackUrl) + "', firewall='" + this.firewall + "', enableQueryAll='" + this.enableQueryAll + "', enableSaveAsOpen='" + this.enableSaveAsOpen + "'}";
    }
}
