package org.jeecg.modules.jmreport.desreport.entity;

import org.jeecg.modules.jmreport.common.constant.JmConst;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/entity/JimuReportLink.class */
public class JimuReportLink {

    /* renamed from: id */
    private String id;
    private String reportId;
    private Object parameter;
    private String ejectType;
    private String linkName;
    private String apiMethod;
    private String linkType;
    private String apiUrl;
    private String linkChartId;
    private String requirement;

    public JimuReportLink setId(String id) {
        this.id = id;
        return this;
    }

    public JimuReportLink setReportId(String reportId) {
        this.reportId = reportId;
        return this;
    }

    public JimuReportLink setParameter(Object parameter) {
        this.parameter = parameter;
        return this;
    }

    public JimuReportLink setEjectType(String ejectType) {
        this.ejectType = ejectType;
        return this;
    }

    public JimuReportLink setLinkName(String linkName) {
        this.linkName = linkName;
        return this;
    }

    public JimuReportLink setApiMethod(String apiMethod) {
        this.apiMethod = apiMethod;
        return this;
    }

    public JimuReportLink setLinkType(String linkType) {
        this.linkType = linkType;
        return this;
    }

    public JimuReportLink setApiUrl(String apiUrl) {
        this.apiUrl = apiUrl;
        return this;
    }

    public JimuReportLink setLinkChartId(String linkChartId) {
        this.linkChartId = linkChartId;
        return this;
    }

    public JimuReportLink setRequirement(String requirement) {
        this.requirement = requirement;
        return this;
    }

    public String toString() {
        return "JimuReportLink(id=" + getId() + ", reportId=" + getReportId() + ", parameter=" + getParameter() + ", ejectType=" + getEjectType() + ", linkName=" + getLinkName() + ", apiMethod=" + getApiMethod() + ", linkType=" + getLinkType() + ", apiUrl=" + getApiUrl() + ", linkChartId=" + getLinkChartId() + ", requirement=" + getRequirement() + JmConst.RIGHT_BRACKET;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof JimuReportLink)) {
            return false;
        }
        JimuReportLink jimuReportLink = (JimuReportLink) o;
        if (!jimuReportLink.canEqual(this)) {
            return false;
        }
        String id = getId();
        String id2 = jimuReportLink.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String reportId = getReportId();
        String reportId2 = jimuReportLink.getReportId();
        if (reportId == null) {
            if (reportId2 != null) {
                return false;
            }
        } else if (!reportId.equals(reportId2)) {
            return false;
        }
        Object parameter = getParameter();
        Object parameter2 = jimuReportLink.getParameter();
        if (parameter == null) {
            if (parameter2 != null) {
                return false;
            }
        } else if (!parameter.equals(parameter2)) {
            return false;
        }
        String ejectType = getEjectType();
        String ejectType2 = jimuReportLink.getEjectType();
        if (ejectType == null) {
            if (ejectType2 != null) {
                return false;
            }
        } else if (!ejectType.equals(ejectType2)) {
            return false;
        }
        String linkName = getLinkName();
        String linkName2 = jimuReportLink.getLinkName();
        if (linkName == null) {
            if (linkName2 != null) {
                return false;
            }
        } else if (!linkName.equals(linkName2)) {
            return false;
        }
        String apiMethod = getApiMethod();
        String apiMethod2 = jimuReportLink.getApiMethod();
        if (apiMethod == null) {
            if (apiMethod2 != null) {
                return false;
            }
        } else if (!apiMethod.equals(apiMethod2)) {
            return false;
        }
        String linkType = getLinkType();
        String linkType2 = jimuReportLink.getLinkType();
        if (linkType == null) {
            if (linkType2 != null) {
                return false;
            }
        } else if (!linkType.equals(linkType2)) {
            return false;
        }
        String apiUrl = getApiUrl();
        String apiUrl2 = jimuReportLink.getApiUrl();
        if (apiUrl == null) {
            if (apiUrl2 != null) {
                return false;
            }
        } else if (!apiUrl.equals(apiUrl2)) {
            return false;
        }
        String linkChartId = getLinkChartId();
        String linkChartId2 = jimuReportLink.getLinkChartId();
        if (linkChartId == null) {
            if (linkChartId2 != null) {
                return false;
            }
        } else if (!linkChartId.equals(linkChartId2)) {
            return false;
        }
        String requirement = getRequirement();
        String requirement2 = jimuReportLink.getRequirement();
        return requirement == null ? requirement2 == null : requirement.equals(requirement2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof JimuReportLink;
    }

    public int hashCode() {
        String id = getId();
        int hashCode = (1 * 59) + (id == null ? 43 : id.hashCode());
        String reportId = getReportId();
        int hashCode2 = (hashCode * 59) + (reportId == null ? 43 : reportId.hashCode());
        Object parameter = getParameter();
        int hashCode3 = (hashCode2 * 59) + (parameter == null ? 43 : parameter.hashCode());
        String ejectType = getEjectType();
        int hashCode4 = (hashCode3 * 59) + (ejectType == null ? 43 : ejectType.hashCode());
        String linkName = getLinkName();
        int hashCode5 = (hashCode4 * 59) + (linkName == null ? 43 : linkName.hashCode());
        String apiMethod = getApiMethod();
        int hashCode6 = (hashCode5 * 59) + (apiMethod == null ? 43 : apiMethod.hashCode());
        String linkType = getLinkType();
        int hashCode7 = (hashCode6 * 59) + (linkType == null ? 43 : linkType.hashCode());
        String apiUrl = getApiUrl();
        int hashCode8 = (hashCode7 * 59) + (apiUrl == null ? 43 : apiUrl.hashCode());
        String linkChartId = getLinkChartId();
        int hashCode9 = (hashCode8 * 59) + (linkChartId == null ? 43 : linkChartId.hashCode());
        String requirement = getRequirement();
        return (hashCode9 * 59) + (requirement == null ? 43 : requirement.hashCode());
    }

    public String getId() {
        return this.id;
    }

    public String getReportId() {
        return this.reportId;
    }

    public Object getParameter() {
        return this.parameter;
    }

    public String getEjectType() {
        return this.ejectType;
    }

    public String getLinkName() {
        return this.linkName;
    }

    public String getApiMethod() {
        return this.apiMethod;
    }

    public String getLinkType() {
        return this.linkType;
    }

    public String getApiUrl() {
        return this.apiUrl;
    }

    public String getLinkChartId() {
        return this.linkChartId;
    }

    public String getRequirement() {
        return this.requirement;
    }
}
