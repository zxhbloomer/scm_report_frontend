package org.jeecg.modules.jmreport.desreport.entity;

import java.util.Date;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecgframework.minidao.annotation.Transient;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/entity/JimuReportExportLog.class */
public class JimuReportExportLog {

    /* renamed from: id */
    private String id;
    private String batchNo;
    private String exportChannel;
    private String exportFrom;
    private String fromId;
    private String exportType;
    private String reportId;
    private String downloadPath;
    private String status;
    private String errMsg;
    private String createBy;
    private Date createTime;
    private Date updateTime;
    private String tenantId;

    @Transient
    private String fromJobName;

    public JimuReportExportLog setId(String id) {
        this.id = id;
        return this;
    }

    public JimuReportExportLog setBatchNo(String batchNo) {
        this.batchNo = batchNo;
        return this;
    }

    public JimuReportExportLog setExportChannel(String exportChannel) {
        this.exportChannel = exportChannel;
        return this;
    }

    public JimuReportExportLog setExportFrom(String exportFrom) {
        this.exportFrom = exportFrom;
        return this;
    }

    public JimuReportExportLog setFromId(String fromId) {
        this.fromId = fromId;
        return this;
    }

    public JimuReportExportLog setExportType(String exportType) {
        this.exportType = exportType;
        return this;
    }

    public JimuReportExportLog setReportId(String reportId) {
        this.reportId = reportId;
        return this;
    }

    public JimuReportExportLog setDownloadPath(String downloadPath) {
        this.downloadPath = downloadPath;
        return this;
    }

    public JimuReportExportLog setStatus(String status) {
        this.status = status;
        return this;
    }

    public JimuReportExportLog setErrMsg(String errMsg) {
        this.errMsg = errMsg;
        return this;
    }

    public JimuReportExportLog setCreateBy(String createBy) {
        this.createBy = createBy;
        return this;
    }

    public JimuReportExportLog setCreateTime(Date createTime) {
        this.createTime = createTime;
        return this;
    }

    public JimuReportExportLog setUpdateTime(Date updateTime) {
        this.updateTime = updateTime;
        return this;
    }

    public JimuReportExportLog setTenantId(String tenantId) {
        this.tenantId = tenantId;
        return this;
    }

    public JimuReportExportLog setFromJobName(String fromJobName) {
        this.fromJobName = fromJobName;
        return this;
    }

    public String toString() {
        return "JimuReportExportLog(id=" + getId() + ", batchNo=" + getBatchNo() + ", exportChannel=" + getExportChannel() + ", exportFrom=" + getExportFrom() + ", fromId=" + getFromId() + ", exportType=" + getExportType() + ", reportId=" + getReportId() + ", downloadPath=" + getDownloadPath() + ", status=" + getStatus() + ", errMsg=" + getErrMsg() + ", createBy=" + getCreateBy() + ", createTime=" + getCreateTime() + ", updateTime=" + getUpdateTime() + ", tenantId=" + getTenantId() + ", fromJobName=" + getFromJobName() + JmConst.RIGHT_BRACKET;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof JimuReportExportLog)) {
            return false;
        }
        JimuReportExportLog jimuReportExportLog = (JimuReportExportLog) o;
        if (!jimuReportExportLog.canEqual(this)) {
            return false;
        }
        String id = getId();
        String id2 = jimuReportExportLog.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String batchNo = getBatchNo();
        String batchNo2 = jimuReportExportLog.getBatchNo();
        if (batchNo == null) {
            if (batchNo2 != null) {
                return false;
            }
        } else if (!batchNo.equals(batchNo2)) {
            return false;
        }
        String exportChannel = getExportChannel();
        String exportChannel2 = jimuReportExportLog.getExportChannel();
        if (exportChannel == null) {
            if (exportChannel2 != null) {
                return false;
            }
        } else if (!exportChannel.equals(exportChannel2)) {
            return false;
        }
        String exportFrom = getExportFrom();
        String exportFrom2 = jimuReportExportLog.getExportFrom();
        if (exportFrom == null) {
            if (exportFrom2 != null) {
                return false;
            }
        } else if (!exportFrom.equals(exportFrom2)) {
            return false;
        }
        String fromId = getFromId();
        String fromId2 = jimuReportExportLog.getFromId();
        if (fromId == null) {
            if (fromId2 != null) {
                return false;
            }
        } else if (!fromId.equals(fromId2)) {
            return false;
        }
        String exportType = getExportType();
        String exportType2 = jimuReportExportLog.getExportType();
        if (exportType == null) {
            if (exportType2 != null) {
                return false;
            }
        } else if (!exportType.equals(exportType2)) {
            return false;
        }
        String reportId = getReportId();
        String reportId2 = jimuReportExportLog.getReportId();
        if (reportId == null) {
            if (reportId2 != null) {
                return false;
            }
        } else if (!reportId.equals(reportId2)) {
            return false;
        }
        String downloadPath = getDownloadPath();
        String downloadPath2 = jimuReportExportLog.getDownloadPath();
        if (downloadPath == null) {
            if (downloadPath2 != null) {
                return false;
            }
        } else if (!downloadPath.equals(downloadPath2)) {
            return false;
        }
        String status = getStatus();
        String status2 = jimuReportExportLog.getStatus();
        if (status == null) {
            if (status2 != null) {
                return false;
            }
        } else if (!status.equals(status2)) {
            return false;
        }
        String errMsg = getErrMsg();
        String errMsg2 = jimuReportExportLog.getErrMsg();
        if (errMsg == null) {
            if (errMsg2 != null) {
                return false;
            }
        } else if (!errMsg.equals(errMsg2)) {
            return false;
        }
        String createBy = getCreateBy();
        String createBy2 = jimuReportExportLog.getCreateBy();
        if (createBy == null) {
            if (createBy2 != null) {
                return false;
            }
        } else if (!createBy.equals(createBy2)) {
            return false;
        }
        Date createTime = getCreateTime();
        Date createTime2 = jimuReportExportLog.getCreateTime();
        if (createTime == null) {
            if (createTime2 != null) {
                return false;
            }
        } else if (!createTime.equals(createTime2)) {
            return false;
        }
        Date updateTime = getUpdateTime();
        Date updateTime2 = jimuReportExportLog.getUpdateTime();
        if (updateTime == null) {
            if (updateTime2 != null) {
                return false;
            }
        } else if (!updateTime.equals(updateTime2)) {
            return false;
        }
        String tenantId = getTenantId();
        String tenantId2 = jimuReportExportLog.getTenantId();
        if (tenantId == null) {
            if (tenantId2 != null) {
                return false;
            }
        } else if (!tenantId.equals(tenantId2)) {
            return false;
        }
        String fromJobName = getFromJobName();
        String fromJobName2 = jimuReportExportLog.getFromJobName();
        return fromJobName == null ? fromJobName2 == null : fromJobName.equals(fromJobName2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof JimuReportExportLog;
    }

    public int hashCode() {
        String id = getId();
        int hashCode = (1 * 59) + (id == null ? 43 : id.hashCode());
        String batchNo = getBatchNo();
        int hashCode2 = (hashCode * 59) + (batchNo == null ? 43 : batchNo.hashCode());
        String exportChannel = getExportChannel();
        int hashCode3 = (hashCode2 * 59) + (exportChannel == null ? 43 : exportChannel.hashCode());
        String exportFrom = getExportFrom();
        int hashCode4 = (hashCode3 * 59) + (exportFrom == null ? 43 : exportFrom.hashCode());
        String fromId = getFromId();
        int hashCode5 = (hashCode4 * 59) + (fromId == null ? 43 : fromId.hashCode());
        String exportType = getExportType();
        int hashCode6 = (hashCode5 * 59) + (exportType == null ? 43 : exportType.hashCode());
        String reportId = getReportId();
        int hashCode7 = (hashCode6 * 59) + (reportId == null ? 43 : reportId.hashCode());
        String downloadPath = getDownloadPath();
        int hashCode8 = (hashCode7 * 59) + (downloadPath == null ? 43 : downloadPath.hashCode());
        String status = getStatus();
        int hashCode9 = (hashCode8 * 59) + (status == null ? 43 : status.hashCode());
        String errMsg = getErrMsg();
        int hashCode10 = (hashCode9 * 59) + (errMsg == null ? 43 : errMsg.hashCode());
        String createBy = getCreateBy();
        int hashCode11 = (hashCode10 * 59) + (createBy == null ? 43 : createBy.hashCode());
        Date createTime = getCreateTime();
        int hashCode12 = (hashCode11 * 59) + (createTime == null ? 43 : createTime.hashCode());
        Date updateTime = getUpdateTime();
        int hashCode13 = (hashCode12 * 59) + (updateTime == null ? 43 : updateTime.hashCode());
        String tenantId = getTenantId();
        int hashCode14 = (hashCode13 * 59) + (tenantId == null ? 43 : tenantId.hashCode());
        String fromJobName = getFromJobName();
        return (hashCode14 * 59) + (fromJobName == null ? 43 : fromJobName.hashCode());
    }

    public String getId() {
        return this.id;
    }

    public String getBatchNo() {
        return this.batchNo;
    }

    public String getExportChannel() {
        return this.exportChannel;
    }

    public String getExportFrom() {
        return this.exportFrom;
    }

    public String getFromId() {
        return this.fromId;
    }

    public String getExportType() {
        return this.exportType;
    }

    public String getReportId() {
        return this.reportId;
    }

    public String getDownloadPath() {
        return this.downloadPath;
    }

    public String getStatus() {
        return this.status;
    }

    public String getErrMsg() {
        return this.errMsg;
    }

    public String getCreateBy() {
        return this.createBy;
    }

    public Date getCreateTime() {
        return this.createTime;
    }

    public Date getUpdateTime() {
        return this.updateTime;
    }

    public String getTenantId() {
        return this.tenantId;
    }

    public String getFromJobName() {
        return this.fromJobName;
    }
}
