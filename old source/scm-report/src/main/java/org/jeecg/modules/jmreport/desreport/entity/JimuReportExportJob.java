package org.jeecg.modules.jmreport.desreport.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.util.Date;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecgframework.minidao.annotation.id.IdType;
import org.jeecgframework.minidao.annotation.id.TableId;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/entity/JimuReportExportJob.class */
public class JimuReportExportJob {

    /* renamed from: id */
    @TableId(type = IdType.ID_WORKER)
    private String id;
    private String name;

    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    private Date beginTime;

    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    private Date endTime;
    private String execInterval;
    private String reportConf;

    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    private Date lastRunTime;
    private String receiverEmail;
    private String fileSyncPath;
    private Integer status;
    private String createBy;
    private Date createTime;
    private Date updateTime;
    private String updateBy;
    private String tenantId;

    public JimuReportExportJob setId(String id) {
        this.id = id;
        return this;
    }

    public JimuReportExportJob setName(String name) {
        this.name = name;
        return this;
    }

    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    public JimuReportExportJob setBeginTime(Date beginTime) {
        this.beginTime = beginTime;
        return this;
    }

    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    public JimuReportExportJob setEndTime(Date endTime) {
        this.endTime = endTime;
        return this;
    }

    public JimuReportExportJob setExecInterval(String execInterval) {
        this.execInterval = execInterval;
        return this;
    }

    public JimuReportExportJob setReportConf(String reportConf) {
        this.reportConf = reportConf;
        return this;
    }

    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    public JimuReportExportJob setLastRunTime(Date lastRunTime) {
        this.lastRunTime = lastRunTime;
        return this;
    }

    public JimuReportExportJob setReceiverEmail(String receiverEmail) {
        this.receiverEmail = receiverEmail;
        return this;
    }

    public JimuReportExportJob setFileSyncPath(String fileSyncPath) {
        this.fileSyncPath = fileSyncPath;
        return this;
    }

    public JimuReportExportJob setStatus(Integer status) {
        this.status = status;
        return this;
    }

    public JimuReportExportJob setCreateBy(String createBy) {
        this.createBy = createBy;
        return this;
    }

    public JimuReportExportJob setCreateTime(Date createTime) {
        this.createTime = createTime;
        return this;
    }

    public JimuReportExportJob setUpdateTime(Date updateTime) {
        this.updateTime = updateTime;
        return this;
    }

    public JimuReportExportJob setUpdateBy(String updateBy) {
        this.updateBy = updateBy;
        return this;
    }

    public JimuReportExportJob setTenantId(String tenantId) {
        this.tenantId = tenantId;
        return this;
    }

    public String toString() {
        return "JimuReportExportJob(id=" + getId() + ", name=" + getName() + ", beginTime=" + getBeginTime() + ", endTime=" + getEndTime() + ", execInterval=" + getExecInterval() + ", reportConf=" + getReportConf() + ", lastRunTime=" + getLastRunTime() + ", receiverEmail=" + getReceiverEmail() + ", fileSyncPath=" + getFileSyncPath() + ", status=" + getStatus() + ", createBy=" + getCreateBy() + ", createTime=" + getCreateTime() + ", updateTime=" + getUpdateTime() + ", updateBy=" + getUpdateBy() + ", tenantId=" + getTenantId() + JmConst.RIGHT_BRACKET;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof JimuReportExportJob)) {
            return false;
        }
        JimuReportExportJob jimuReportExportJob = (JimuReportExportJob) o;
        if (!jimuReportExportJob.canEqual(this)) {
            return false;
        }
        Integer status = getStatus();
        Integer status2 = jimuReportExportJob.getStatus();
        if (status == null) {
            if (status2 != null) {
                return false;
            }
        } else if (!status.equals(status2)) {
            return false;
        }
        String id = getId();
        String id2 = jimuReportExportJob.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String name = getName();
        String name2 = jimuReportExportJob.getName();
        if (name == null) {
            if (name2 != null) {
                return false;
            }
        } else if (!name.equals(name2)) {
            return false;
        }
        Date beginTime = getBeginTime();
        Date beginTime2 = jimuReportExportJob.getBeginTime();
        if (beginTime == null) {
            if (beginTime2 != null) {
                return false;
            }
        } else if (!beginTime.equals(beginTime2)) {
            return false;
        }
        Date endTime = getEndTime();
        Date endTime2 = jimuReportExportJob.getEndTime();
        if (endTime == null) {
            if (endTime2 != null) {
                return false;
            }
        } else if (!endTime.equals(endTime2)) {
            return false;
        }
        String execInterval = getExecInterval();
        String execInterval2 = jimuReportExportJob.getExecInterval();
        if (execInterval == null) {
            if (execInterval2 != null) {
                return false;
            }
        } else if (!execInterval.equals(execInterval2)) {
            return false;
        }
        String reportConf = getReportConf();
        String reportConf2 = jimuReportExportJob.getReportConf();
        if (reportConf == null) {
            if (reportConf2 != null) {
                return false;
            }
        } else if (!reportConf.equals(reportConf2)) {
            return false;
        }
        Date lastRunTime = getLastRunTime();
        Date lastRunTime2 = jimuReportExportJob.getLastRunTime();
        if (lastRunTime == null) {
            if (lastRunTime2 != null) {
                return false;
            }
        } else if (!lastRunTime.equals(lastRunTime2)) {
            return false;
        }
        String receiverEmail = getReceiverEmail();
        String receiverEmail2 = jimuReportExportJob.getReceiverEmail();
        if (receiverEmail == null) {
            if (receiverEmail2 != null) {
                return false;
            }
        } else if (!receiverEmail.equals(receiverEmail2)) {
            return false;
        }
        String fileSyncPath = getFileSyncPath();
        String fileSyncPath2 = jimuReportExportJob.getFileSyncPath();
        if (fileSyncPath == null) {
            if (fileSyncPath2 != null) {
                return false;
            }
        } else if (!fileSyncPath.equals(fileSyncPath2)) {
            return false;
        }
        String createBy = getCreateBy();
        String createBy2 = jimuReportExportJob.getCreateBy();
        if (createBy == null) {
            if (createBy2 != null) {
                return false;
            }
        } else if (!createBy.equals(createBy2)) {
            return false;
        }
        Date createTime = getCreateTime();
        Date createTime2 = jimuReportExportJob.getCreateTime();
        if (createTime == null) {
            if (createTime2 != null) {
                return false;
            }
        } else if (!createTime.equals(createTime2)) {
            return false;
        }
        Date updateTime = getUpdateTime();
        Date updateTime2 = jimuReportExportJob.getUpdateTime();
        if (updateTime == null) {
            if (updateTime2 != null) {
                return false;
            }
        } else if (!updateTime.equals(updateTime2)) {
            return false;
        }
        String updateBy = getUpdateBy();
        String updateBy2 = jimuReportExportJob.getUpdateBy();
        if (updateBy == null) {
            if (updateBy2 != null) {
                return false;
            }
        } else if (!updateBy.equals(updateBy2)) {
            return false;
        }
        String tenantId = getTenantId();
        String tenantId2 = jimuReportExportJob.getTenantId();
        return tenantId == null ? tenantId2 == null : tenantId.equals(tenantId2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof JimuReportExportJob;
    }

    public int hashCode() {
        Integer status = getStatus();
        int hashCode = (1 * 59) + (status == null ? 43 : status.hashCode());
        String id = getId();
        int hashCode2 = (hashCode * 59) + (id == null ? 43 : id.hashCode());
        String name = getName();
        int hashCode3 = (hashCode2 * 59) + (name == null ? 43 : name.hashCode());
        Date beginTime = getBeginTime();
        int hashCode4 = (hashCode3 * 59) + (beginTime == null ? 43 : beginTime.hashCode());
        Date endTime = getEndTime();
        int hashCode5 = (hashCode4 * 59) + (endTime == null ? 43 : endTime.hashCode());
        String execInterval = getExecInterval();
        int hashCode6 = (hashCode5 * 59) + (execInterval == null ? 43 : execInterval.hashCode());
        String reportConf = getReportConf();
        int hashCode7 = (hashCode6 * 59) + (reportConf == null ? 43 : reportConf.hashCode());
        Date lastRunTime = getLastRunTime();
        int hashCode8 = (hashCode7 * 59) + (lastRunTime == null ? 43 : lastRunTime.hashCode());
        String receiverEmail = getReceiverEmail();
        int hashCode9 = (hashCode8 * 59) + (receiverEmail == null ? 43 : receiverEmail.hashCode());
        String fileSyncPath = getFileSyncPath();
        int hashCode10 = (hashCode9 * 59) + (fileSyncPath == null ? 43 : fileSyncPath.hashCode());
        String createBy = getCreateBy();
        int hashCode11 = (hashCode10 * 59) + (createBy == null ? 43 : createBy.hashCode());
        Date createTime = getCreateTime();
        int hashCode12 = (hashCode11 * 59) + (createTime == null ? 43 : createTime.hashCode());
        Date updateTime = getUpdateTime();
        int hashCode13 = (hashCode12 * 59) + (updateTime == null ? 43 : updateTime.hashCode());
        String updateBy = getUpdateBy();
        int hashCode14 = (hashCode13 * 59) + (updateBy == null ? 43 : updateBy.hashCode());
        String tenantId = getTenantId();
        return (hashCode14 * 59) + (tenantId == null ? 43 : tenantId.hashCode());
    }

    public String getId() {
        return this.id;
    }

    public String getName() {
        return this.name;
    }

    public Date getBeginTime() {
        return this.beginTime;
    }

    public Date getEndTime() {
        return this.endTime;
    }

    public String getExecInterval() {
        return this.execInterval;
    }

    public String getReportConf() {
        return this.reportConf;
    }

    public Date getLastRunTime() {
        return this.lastRunTime;
    }

    public String getReceiverEmail() {
        return this.receiverEmail;
    }

    public String getFileSyncPath() {
        return this.fileSyncPath;
    }

    public Integer getStatus() {
        return this.status;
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

    public String getUpdateBy() {
        return this.updateBy;
    }

    public String getTenantId() {
        return this.tenantId;
    }
}
