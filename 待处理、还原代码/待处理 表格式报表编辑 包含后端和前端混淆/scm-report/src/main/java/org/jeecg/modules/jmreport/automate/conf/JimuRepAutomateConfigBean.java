package org.jeecg.modules.jmreport.automate.conf;

import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.stereotype.Component;

/* compiled from: JimuRepAutomateConfigBean.java */
@EnableScheduling
@EnableAsync
@ConfigurationProperties(prefix = "jeecg.jmreport.automate")
@Component("jimuRepAutomateConfigBean")
/* renamed from: org.jeecg.modules.jmreport.automate.conf.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/conf/a.class */
public class JimuRepAutomateConfigBean {

    /* renamed from: a */
    String pyPath;

    /* renamed from: b */
    ExportConfig exportConfig = new ExportConfig();

    public void setPyPath(String pyPath) {
        this.pyPath = pyPath;
    }

    public void setExport(ExportConfig export) {
        this.exportConfig = export;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof JimuRepAutomateConfigBean)) {
            return false;
        }
        JimuRepAutomateConfigBean jimuRepAutomateConfigBean = (JimuRepAutomateConfigBean) o;
        if (!jimuRepAutomateConfigBean.isValidBeanType(this)) {
            return false;
        }
        String pyPath = getPyPath();
        String pyPath2 = jimuRepAutomateConfigBean.getPyPath();
        if (pyPath == null) {
            if (pyPath2 != null) {
                return false;
            }
        } else if (!pyPath.equals(pyPath2)) {
            return false;
        }
        ExportConfig export = getExport();
        ExportConfig export2 = jimuRepAutomateConfigBean.getExport();
        return export == null ? export2 == null : export.equals(export2);
    }

    /* renamed from: a */
    protected boolean isValidBeanType(Object obj) {
        return obj instanceof JimuRepAutomateConfigBean;
    }

    public int hashCode() {
        String pyPath = getPyPath();
        int hashCode = (1 * 59) + (pyPath == null ? 43 : pyPath.hashCode());
        ExportConfig export = getExport();
        return (hashCode * 59) + (export == null ? 43 : export.hashCode());
    }

    public String toString() {
        return "JimuRepAutomateConfigBean(pyPath=" + getPyPath() + ", export=" + getExport() + JmConst.RIGHT_BRACKET;
    }

    public String getPyPath() {
        return this.pyPath;
    }

    public ExportConfig getExport() {
        return this.exportConfig;
    }

    /* compiled from: JimuRepAutomateConfigBean.java */
    /* renamed from: org.jeecg.modules.jmreport.automate.conf.a$a */
    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/conf/a$a.class */
    public static class ExportConfig {

        /* renamed from: a */
        String jimuViewPath;

        /* renamed from: b */
        String downloadPath;

        /* renamed from: e */
        String pluginDomain;

        /* renamed from: c */
        int expired = 30;

        /* renamed from: d */
        int timeout = 10;

        /* renamed from: f */
        boolean jobUsePlugin = false;

        public void setJimuViewPath(String jimuViewPath) {
            this.jimuViewPath = jimuViewPath;
        }

        public void setDownloadPath(String downloadPath) {
            this.downloadPath = downloadPath;
        }

        public void setExpired(int expired) {
            this.expired = expired;
        }

        public void setTimeout(int timeout) {
            this.timeout = timeout;
        }

        public void setPluginDomain(String pluginDomain) {
            this.pluginDomain = pluginDomain;
        }

        public void setJobUsePlugin(boolean jobUsePlugin) {
            this.jobUsePlugin = jobUsePlugin;
        }

        public boolean equals(Object o) {
            if (o == this) {
                return true;
            }
            if (!(o instanceof ExportConfig)) {
                return false;
            }
            ExportConfig exportConfigVar = (ExportConfig) o;
            if (!exportConfigVar.m53a(this) || getExpired() != exportConfigVar.getExpired() || getTimeout() != exportConfigVar.getTimeout() || m52a() != exportConfigVar.m52a()) {
                return false;
            }
            String jimuViewPath = getJimuViewPath();
            String jimuViewPath2 = exportConfigVar.getJimuViewPath();
            if (jimuViewPath == null) {
                if (jimuViewPath2 != null) {
                    return false;
                }
            } else if (!jimuViewPath.equals(jimuViewPath2)) {
                return false;
            }
            String downloadPath = getDownloadPath();
            String downloadPath2 = exportConfigVar.getDownloadPath();
            if (downloadPath == null) {
                if (downloadPath2 != null) {
                    return false;
                }
            } else if (!downloadPath.equals(downloadPath2)) {
                return false;
            }
            String pluginDomain = getPluginDomain();
            String pluginDomain2 = exportConfigVar.getPluginDomain();
            return pluginDomain == null ? pluginDomain2 == null : pluginDomain.equals(pluginDomain2);
        }

        /* renamed from: a */
        protected boolean m53a(Object obj) {
            return obj instanceof ExportConfig;
        }

        public int hashCode() {
            int expired = (((((1 * 59) + getExpired()) * 59) + getTimeout()) * 59) + (m52a() ? 79 : 97);
            String jimuViewPath = getJimuViewPath();
            int hashCode = (expired * 59) + (jimuViewPath == null ? 43 : jimuViewPath.hashCode());
            String downloadPath = getDownloadPath();
            int hashCode2 = (hashCode * 59) + (downloadPath == null ? 43 : downloadPath.hashCode());
            String pluginDomain = getPluginDomain();
            return (hashCode2 * 59) + (pluginDomain == null ? 43 : pluginDomain.hashCode());
        }

        public String toString() {
            return "JimuRepAutomateConfigBean.Export(jimuViewPath=" + getJimuViewPath() + ", downloadPath=" + getDownloadPath() + ", expired=" + getExpired() + ", timeout=" + getTimeout() + ", pluginDomain=" + getPluginDomain() + ", jobUsePlugin=" + m52a() + JmConst.RIGHT_BRACKET;
        }

        public String getJimuViewPath() {
            return this.jimuViewPath;
        }

        public String getDownloadPath() {
            return this.downloadPath;
        }

        public int getExpired() {
            return this.expired;
        }

        public int getTimeout() {
            return this.timeout;
        }

        public String getPluginDomain() {
            return this.pluginDomain;
        }

        /* renamed from: a */
        public boolean m52a() {
            return this.jobUsePlugin;
        }
    }
}
