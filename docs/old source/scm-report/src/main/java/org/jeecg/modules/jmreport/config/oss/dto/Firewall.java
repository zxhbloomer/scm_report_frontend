package org.jeecg.modules.jmreport.config.oss.dto;

import java.util.List;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/config/oss/dto/Firewall.class */
public class Firewall {
    private Boolean dataSourceSafe = false;
    private String lowCodeMode;
    private String tableDictMode;
    private List<String> apiDsIpWhite;

    public Boolean getDataSourceSafe() {
        return this.dataSourceSafe;
    }

    public void setDataSourceSafe(Boolean dataSourceSafe) {
        this.dataSourceSafe = dataSourceSafe;
    }

    public String getLowCodeMode() {
        return this.lowCodeMode;
    }

    public void setLowCodeMode(String lowCodeMode) {
        this.lowCodeMode = lowCodeMode;
    }

    public String getTableDictMode() {
        return this.tableDictMode;
    }

    public void setTableDictMode(String tableDictMode) {
        this.tableDictMode = tableDictMode;
    }

    public List<String> getApiDsIpWhite() {
        return this.apiDsIpWhite;
    }

    public void setApiDsIpWhite(List<String> apiDsIpWhite) {
        this.apiDsIpWhite = apiDsIpWhite;
    }

    public String toString() {
        return "Firewall{dataSourceSafe=" + this.dataSourceSafe + ", lowCodeMode='" + this.lowCodeMode + "', tableDictMode='" + this.tableDictMode + "', apiDsIpWhite=" + this.apiDsIpWhite + '}';
    }
}
