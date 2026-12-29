package org.jeecg.modules.jmreport.desreport.model;

import java.util.List;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/model/JmMoVeFilesVo.class */
public class JmMoVeFilesVo {
    private List<JimuReport> jimuReportList;
    private String toParentId;
    private String formParentId;

    public void setJimuReportList(List<JimuReport> jimuReportList) {
        this.jimuReportList = jimuReportList;
    }

    public void setToParentId(String toParentId) {
        this.toParentId = toParentId;
    }

    public void setFormParentId(String formParentId) {
        this.formParentId = formParentId;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof JmMoVeFilesVo)) {
            return false;
        }
        JmMoVeFilesVo jmMoVeFilesVo = (JmMoVeFilesVo) o;
        if (!jmMoVeFilesVo.canEqual(this)) {
            return false;
        }
        List<JimuReport> jimuReportList = getJimuReportList();
        List<JimuReport> jimuReportList2 = jmMoVeFilesVo.getJimuReportList();
        if (jimuReportList == null) {
            if (jimuReportList2 != null) {
                return false;
            }
        } else if (!jimuReportList.equals(jimuReportList2)) {
            return false;
        }
        String toParentId = getToParentId();
        String toParentId2 = jmMoVeFilesVo.getToParentId();
        if (toParentId == null) {
            if (toParentId2 != null) {
                return false;
            }
        } else if (!toParentId.equals(toParentId2)) {
            return false;
        }
        String formParentId = getFormParentId();
        String formParentId2 = jmMoVeFilesVo.getFormParentId();
        return formParentId == null ? formParentId2 == null : formParentId.equals(formParentId2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof JmMoVeFilesVo;
    }

    public int hashCode() {
        List<JimuReport> jimuReportList = getJimuReportList();
        int hashCode = (1 * 59) + (jimuReportList == null ? 43 : jimuReportList.hashCode());
        String toParentId = getToParentId();
        int hashCode2 = (hashCode * 59) + (toParentId == null ? 43 : toParentId.hashCode());
        String formParentId = getFormParentId();
        return (hashCode2 * 59) + (formParentId == null ? 43 : formParentId.hashCode());
    }

    public String toString() {
        return "JmMoVeFilesVo(jimuReportList=" + getJimuReportList() + ", toParentId=" + getToParentId() + ", formParentId=" + getFormParentId() + JmConst.RIGHT_BRACKET;
    }

    public List<JimuReport> getJimuReportList() {
        return this.jimuReportList;
    }

    public String getToParentId() {
        return this.toParentId;
    }

    public String getFormParentId() {
        return this.formParentId;
    }
}
