package org.jeecg.modules.jmreport.desreport.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.util.Date;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecgframework.minidao.annotation.Transient;
import org.jeecgframework.poi.excel.annotation.Excel;
import org.springframework.format.annotation.DateTimeFormat;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/entity/JmReportDataSource.class */
public class JmReportDataSource {

    /* renamed from: id */
    private String id;

    @Excel(name = "数据源编码", width = 15.0d)
    private String code;

    @Excel(name = "数据源名称", width = 15.0d)
    private String name;

    @Excel(name = "报表id", width = 15.0d)
    private String reportId;

    @Excel(name = "备注", width = 15.0d)
    private String remark;

    @Excel(name = "数据库类型", width = 15.0d, dicCode = "database_type")
    private String dbType;

    @Excel(name = "驱动类", width = 15.0d)
    private String dbDriver;

    @Excel(name = "数据源地址", width = 15.0d)
    private String dbUrl;

    @Excel(name = "用户名", width = 15.0d)
    private String dbUsername;

    @Excel(name = "密码", width = 15.0d)
    private String dbPassword;
    private String createBy;

    @DateTimeFormat(pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    private Date createTime;
    private String updateBy;

    @DateTimeFormat(pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    private Date updateTime;
    private Integer connectTimes;
    private String tenantId;
    private String type = JmConst.DB_SOURCE_TYPE_REPORT;

    @Transient
    private String withoutDbType;

    public JmReportDataSource setId(String id) {
        this.id = id;
        return this;
    }

    public JmReportDataSource setCode(String code) {
        this.code = code;
        return this;
    }

    public JmReportDataSource setName(String name) {
        this.name = name;
        return this;
    }

    public JmReportDataSource setReportId(String reportId) {
        this.reportId = reportId;
        return this;
    }

    public JmReportDataSource setRemark(String remark) {
        this.remark = remark;
        return this;
    }

    public JmReportDataSource setDbType(String dbType) {
        this.dbType = dbType;
        return this;
    }

    public JmReportDataSource setDbDriver(String dbDriver) {
        this.dbDriver = dbDriver;
        return this;
    }

    public JmReportDataSource setDbUrl(String dbUrl) {
        this.dbUrl = dbUrl;
        return this;
    }

    public JmReportDataSource setDbUsername(String dbUsername) {
        this.dbUsername = dbUsername;
        return this;
    }

    public JmReportDataSource setDbPassword(String dbPassword) {
        this.dbPassword = dbPassword;
        return this;
    }

    public JmReportDataSource setCreateBy(String createBy) {
        this.createBy = createBy;
        return this;
    }

    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    public JmReportDataSource setCreateTime(Date createTime) {
        this.createTime = createTime;
        return this;
    }

    public JmReportDataSource setUpdateBy(String updateBy) {
        this.updateBy = updateBy;
        return this;
    }

    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    public JmReportDataSource setUpdateTime(Date updateTime) {
        this.updateTime = updateTime;
        return this;
    }

    public JmReportDataSource setConnectTimes(Integer connectTimes) {
        this.connectTimes = connectTimes;
        return this;
    }

    public JmReportDataSource setTenantId(String tenantId) {
        this.tenantId = tenantId;
        return this;
    }

    public JmReportDataSource setType(String type) {
        this.type = type;
        return this;
    }

    public JmReportDataSource setWithoutDbType(String withoutDbType) {
        this.withoutDbType = withoutDbType;
        return this;
    }

    public String toString() {
        return "JmReportDataSource(id=" + getId() + ", code=" + getCode() + ", name=" + getName() + ", reportId=" + getReportId() + ", remark=" + getRemark() + ", dbType=" + getDbType() + ", dbDriver=" + getDbDriver() + ", dbUrl=" + getDbUrl() + ", dbUsername=" + getDbUsername() + ", dbPassword=" + getDbPassword() + ", createBy=" + getCreateBy() + ", createTime=" + getCreateTime() + ", updateBy=" + getUpdateBy() + ", updateTime=" + getUpdateTime() + ", connectTimes=" + getConnectTimes() + ", tenantId=" + getTenantId() + ", type=" + getType() + ", withoutDbType=" + getWithoutDbType() + JmConst.RIGHT_BRACKET;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof JmReportDataSource)) {
            return false;
        }
        JmReportDataSource jmReportDataSource = (JmReportDataSource) o;
        if (!jmReportDataSource.canEqual(this)) {
            return false;
        }
        Integer connectTimes = getConnectTimes();
        Integer connectTimes2 = jmReportDataSource.getConnectTimes();
        if (connectTimes == null) {
            if (connectTimes2 != null) {
                return false;
            }
        } else if (!connectTimes.equals(connectTimes2)) {
            return false;
        }
        String id = getId();
        String id2 = jmReportDataSource.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String code = getCode();
        String code2 = jmReportDataSource.getCode();
        if (code == null) {
            if (code2 != null) {
                return false;
            }
        } else if (!code.equals(code2)) {
            return false;
        }
        String name = getName();
        String name2 = jmReportDataSource.getName();
        if (name == null) {
            if (name2 != null) {
                return false;
            }
        } else if (!name.equals(name2)) {
            return false;
        }
        String reportId = getReportId();
        String reportId2 = jmReportDataSource.getReportId();
        if (reportId == null) {
            if (reportId2 != null) {
                return false;
            }
        } else if (!reportId.equals(reportId2)) {
            return false;
        }
        String remark = getRemark();
        String remark2 = jmReportDataSource.getRemark();
        if (remark == null) {
            if (remark2 != null) {
                return false;
            }
        } else if (!remark.equals(remark2)) {
            return false;
        }
        String dbType = getDbType();
        String dbType2 = jmReportDataSource.getDbType();
        if (dbType == null) {
            if (dbType2 != null) {
                return false;
            }
        } else if (!dbType.equals(dbType2)) {
            return false;
        }
        String dbDriver = getDbDriver();
        String dbDriver2 = jmReportDataSource.getDbDriver();
        if (dbDriver == null) {
            if (dbDriver2 != null) {
                return false;
            }
        } else if (!dbDriver.equals(dbDriver2)) {
            return false;
        }
        String dbUrl = getDbUrl();
        String dbUrl2 = jmReportDataSource.getDbUrl();
        if (dbUrl == null) {
            if (dbUrl2 != null) {
                return false;
            }
        } else if (!dbUrl.equals(dbUrl2)) {
            return false;
        }
        String dbUsername = getDbUsername();
        String dbUsername2 = jmReportDataSource.getDbUsername();
        if (dbUsername == null) {
            if (dbUsername2 != null) {
                return false;
            }
        } else if (!dbUsername.equals(dbUsername2)) {
            return false;
        }
        String dbPassword = getDbPassword();
        String dbPassword2 = jmReportDataSource.getDbPassword();
        if (dbPassword == null) {
            if (dbPassword2 != null) {
                return false;
            }
        } else if (!dbPassword.equals(dbPassword2)) {
            return false;
        }
        String createBy = getCreateBy();
        String createBy2 = jmReportDataSource.getCreateBy();
        if (createBy == null) {
            if (createBy2 != null) {
                return false;
            }
        } else if (!createBy.equals(createBy2)) {
            return false;
        }
        Date createTime = getCreateTime();
        Date createTime2 = jmReportDataSource.getCreateTime();
        if (createTime == null) {
            if (createTime2 != null) {
                return false;
            }
        } else if (!createTime.equals(createTime2)) {
            return false;
        }
        String updateBy = getUpdateBy();
        String updateBy2 = jmReportDataSource.getUpdateBy();
        if (updateBy == null) {
            if (updateBy2 != null) {
                return false;
            }
        } else if (!updateBy.equals(updateBy2)) {
            return false;
        }
        Date updateTime = getUpdateTime();
        Date updateTime2 = jmReportDataSource.getUpdateTime();
        if (updateTime == null) {
            if (updateTime2 != null) {
                return false;
            }
        } else if (!updateTime.equals(updateTime2)) {
            return false;
        }
        String tenantId = getTenantId();
        String tenantId2 = jmReportDataSource.getTenantId();
        if (tenantId == null) {
            if (tenantId2 != null) {
                return false;
            }
        } else if (!tenantId.equals(tenantId2)) {
            return false;
        }
        String type = getType();
        String type2 = jmReportDataSource.getType();
        if (type == null) {
            if (type2 != null) {
                return false;
            }
        } else if (!type.equals(type2)) {
            return false;
        }
        String withoutDbType = getWithoutDbType();
        String withoutDbType2 = jmReportDataSource.getWithoutDbType();
        return withoutDbType == null ? withoutDbType2 == null : withoutDbType.equals(withoutDbType2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof JmReportDataSource;
    }

    public int hashCode() {
        Integer connectTimes = getConnectTimes();
        int hashCode = (1 * 59) + (connectTimes == null ? 43 : connectTimes.hashCode());
        String id = getId();
        int hashCode2 = (hashCode * 59) + (id == null ? 43 : id.hashCode());
        String code = getCode();
        int hashCode3 = (hashCode2 * 59) + (code == null ? 43 : code.hashCode());
        String name = getName();
        int hashCode4 = (hashCode3 * 59) + (name == null ? 43 : name.hashCode());
        String reportId = getReportId();
        int hashCode5 = (hashCode4 * 59) + (reportId == null ? 43 : reportId.hashCode());
        String remark = getRemark();
        int hashCode6 = (hashCode5 * 59) + (remark == null ? 43 : remark.hashCode());
        String dbType = getDbType();
        int hashCode7 = (hashCode6 * 59) + (dbType == null ? 43 : dbType.hashCode());
        String dbDriver = getDbDriver();
        int hashCode8 = (hashCode7 * 59) + (dbDriver == null ? 43 : dbDriver.hashCode());
        String dbUrl = getDbUrl();
        int hashCode9 = (hashCode8 * 59) + (dbUrl == null ? 43 : dbUrl.hashCode());
        String dbUsername = getDbUsername();
        int hashCode10 = (hashCode9 * 59) + (dbUsername == null ? 43 : dbUsername.hashCode());
        String dbPassword = getDbPassword();
        int hashCode11 = (hashCode10 * 59) + (dbPassword == null ? 43 : dbPassword.hashCode());
        String createBy = getCreateBy();
        int hashCode12 = (hashCode11 * 59) + (createBy == null ? 43 : createBy.hashCode());
        Date createTime = getCreateTime();
        int hashCode13 = (hashCode12 * 59) + (createTime == null ? 43 : createTime.hashCode());
        String updateBy = getUpdateBy();
        int hashCode14 = (hashCode13 * 59) + (updateBy == null ? 43 : updateBy.hashCode());
        Date updateTime = getUpdateTime();
        int hashCode15 = (hashCode14 * 59) + (updateTime == null ? 43 : updateTime.hashCode());
        String tenantId = getTenantId();
        int hashCode16 = (hashCode15 * 59) + (tenantId == null ? 43 : tenantId.hashCode());
        String type = getType();
        int hashCode17 = (hashCode16 * 59) + (type == null ? 43 : type.hashCode());
        String withoutDbType = getWithoutDbType();
        return (hashCode17 * 59) + (withoutDbType == null ? 43 : withoutDbType.hashCode());
    }

    public String getId() {
        return this.id;
    }

    public String getCode() {
        return this.code;
    }

    public String getName() {
        return this.name;
    }

    public String getReportId() {
        return this.reportId;
    }

    public String getRemark() {
        return this.remark;
    }

    public String getDbType() {
        return this.dbType;
    }

    public String getDbDriver() {
        return this.dbDriver;
    }

    public String getDbUrl() {
        return this.dbUrl;
    }

    public String getDbUsername() {
        return this.dbUsername;
    }

    public String getDbPassword() {
        return this.dbPassword;
    }

    public String getCreateBy() {
        return this.createBy;
    }

    public Date getCreateTime() {
        return this.createTime;
    }

    public String getUpdateBy() {
        return this.updateBy;
    }

    public Date getUpdateTime() {
        return this.updateTime;
    }

    public Integer getConnectTimes() {
        return this.connectTimes;
    }

    public String getTenantId() {
        return this.tenantId;
    }

    public String getType() {
        return this.type;
    }

    public String getWithoutDbType() {
        return this.withoutDbType;
    }
}
