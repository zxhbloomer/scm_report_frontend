package org.jeecg.modules.drag.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.io.Serializable;
import java.util.Date;
import org.jeecgframework.minidao.annotation.id.IdType;
import org.jeecgframework.minidao.annotation.id.TableId;
import org.springframework.format.annotation.DateTimeFormat;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/entity/OnlDragDatasetHead.class */
public class OnlDragDatasetHead implements Serializable {
    private static final long serialVersionUID = 1;

    /* renamed from: id */
    @TableId(type = IdType.ID_WORKER)
    private String id;
    private String name;
    private String code;
    private String dbSource;
    private String querySql;
    private String content;
    private String dataType;
    private String izAgent;
    private String apiMethod;
    private String parentId;
    private String lowAppId;
    private Integer tenantId;

    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    @JsonFormat(timezone = "GMT+8", pattern = "yyyy-MM-dd HH:mm:ss")
    private Date createTime;
    private String createBy;

    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    @JsonFormat(timezone = "GMT+8", pattern = "yyyy-MM-dd HH:mm:ss")
    private Date updateTime;
    private String updateBy;

    public void setId(String id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public void setDbSource(String dbSource) {
        this.dbSource = dbSource;
    }

    public void setQuerySql(String querySql) {
        this.querySql = querySql;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public void setDataType(String dataType) {
        this.dataType = dataType;
    }

    public void setIzAgent(String izAgent) {
        this.izAgent = izAgent;
    }

    public void setApiMethod(String apiMethod) {
        this.apiMethod = apiMethod;
    }

    public void setParentId(String parentId) {
        this.parentId = parentId;
    }

    public void setLowAppId(String lowAppId) {
        this.lowAppId = lowAppId;
    }

    public void setTenantId(Integer tenantId) {
        this.tenantId = tenantId;
    }

    @JsonFormat(timezone = "GMT+8", pattern = "yyyy-MM-dd HH:mm:ss")
    public void setCreateTime(Date createTime) {
        this.createTime = createTime;
    }

    public void setCreateBy(String createBy) {
        this.createBy = createBy;
    }

    @JsonFormat(timezone = "GMT+8", pattern = "yyyy-MM-dd HH:mm:ss")
    public void setUpdateTime(Date updateTime) {
        this.updateTime = updateTime;
    }

    public void setUpdateBy(String updateBy) {
        this.updateBy = updateBy;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof OnlDragDatasetHead)) {
            return false;
        }
        OnlDragDatasetHead onlDragDatasetHead = (OnlDragDatasetHead) o;
        if (!onlDragDatasetHead.canEqual(this)) {
            return false;
        }
        Integer tenantId = getTenantId();
        Integer tenantId2 = onlDragDatasetHead.getTenantId();
        if (tenantId == null) {
            if (tenantId2 != null) {
                return false;
            }
        } else if (!tenantId.equals(tenantId2)) {
            return false;
        }
        String id = getId();
        String id2 = onlDragDatasetHead.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String name = getName();
        String name2 = onlDragDatasetHead.getName();
        if (name == null) {
            if (name2 != null) {
                return false;
            }
        } else if (!name.equals(name2)) {
            return false;
        }
        String code = getCode();
        String code2 = onlDragDatasetHead.getCode();
        if (code == null) {
            if (code2 != null) {
                return false;
            }
        } else if (!code.equals(code2)) {
            return false;
        }
        String dbSource = getDbSource();
        String dbSource2 = onlDragDatasetHead.getDbSource();
        if (dbSource == null) {
            if (dbSource2 != null) {
                return false;
            }
        } else if (!dbSource.equals(dbSource2)) {
            return false;
        }
        String querySql = getQuerySql();
        String querySql2 = onlDragDatasetHead.getQuerySql();
        if (querySql == null) {
            if (querySql2 != null) {
                return false;
            }
        } else if (!querySql.equals(querySql2)) {
            return false;
        }
        String content = getContent();
        String content2 = onlDragDatasetHead.getContent();
        if (content == null) {
            if (content2 != null) {
                return false;
            }
        } else if (!content.equals(content2)) {
            return false;
        }
        String dataType = getDataType();
        String dataType2 = onlDragDatasetHead.getDataType();
        if (dataType == null) {
            if (dataType2 != null) {
                return false;
            }
        } else if (!dataType.equals(dataType2)) {
            return false;
        }
        String izAgent = getIzAgent();
        String izAgent2 = onlDragDatasetHead.getIzAgent();
        if (izAgent == null) {
            if (izAgent2 != null) {
                return false;
            }
        } else if (!izAgent.equals(izAgent2)) {
            return false;
        }
        String apiMethod = getApiMethod();
        String apiMethod2 = onlDragDatasetHead.getApiMethod();
        if (apiMethod == null) {
            if (apiMethod2 != null) {
                return false;
            }
        } else if (!apiMethod.equals(apiMethod2)) {
            return false;
        }
        String parentId = getParentId();
        String parentId2 = onlDragDatasetHead.getParentId();
        if (parentId == null) {
            if (parentId2 != null) {
                return false;
            }
        } else if (!parentId.equals(parentId2)) {
            return false;
        }
        String lowAppId = getLowAppId();
        String lowAppId2 = onlDragDatasetHead.getLowAppId();
        if (lowAppId == null) {
            if (lowAppId2 != null) {
                return false;
            }
        } else if (!lowAppId.equals(lowAppId2)) {
            return false;
        }
        Date createTime = getCreateTime();
        Date createTime2 = onlDragDatasetHead.getCreateTime();
        if (createTime == null) {
            if (createTime2 != null) {
                return false;
            }
        } else if (!createTime.equals(createTime2)) {
            return false;
        }
        String createBy = getCreateBy();
        String createBy2 = onlDragDatasetHead.getCreateBy();
        if (createBy == null) {
            if (createBy2 != null) {
                return false;
            }
        } else if (!createBy.equals(createBy2)) {
            return false;
        }
        Date updateTime = getUpdateTime();
        Date updateTime2 = onlDragDatasetHead.getUpdateTime();
        if (updateTime == null) {
            if (updateTime2 != null) {
                return false;
            }
        } else if (!updateTime.equals(updateTime2)) {
            return false;
        }
        String updateBy = getUpdateBy();
        String updateBy2 = onlDragDatasetHead.getUpdateBy();
        return updateBy == null ? updateBy2 == null : updateBy.equals(updateBy2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof OnlDragDatasetHead;
    }

    public int hashCode() {
        Integer tenantId = getTenantId();
        int hashCode = (1 * 59) + (tenantId == null ? 43 : tenantId.hashCode());
        String id = getId();
        int hashCode2 = (hashCode * 59) + (id == null ? 43 : id.hashCode());
        String name = getName();
        int hashCode3 = (hashCode2 * 59) + (name == null ? 43 : name.hashCode());
        String code = getCode();
        int hashCode4 = (hashCode3 * 59) + (code == null ? 43 : code.hashCode());
        String dbSource = getDbSource();
        int hashCode5 = (hashCode4 * 59) + (dbSource == null ? 43 : dbSource.hashCode());
        String querySql = getQuerySql();
        int hashCode6 = (hashCode5 * 59) + (querySql == null ? 43 : querySql.hashCode());
        String content = getContent();
        int hashCode7 = (hashCode6 * 59) + (content == null ? 43 : content.hashCode());
        String dataType = getDataType();
        int hashCode8 = (hashCode7 * 59) + (dataType == null ? 43 : dataType.hashCode());
        String izAgent = getIzAgent();
        int hashCode9 = (hashCode8 * 59) + (izAgent == null ? 43 : izAgent.hashCode());
        String apiMethod = getApiMethod();
        int hashCode10 = (hashCode9 * 59) + (apiMethod == null ? 43 : apiMethod.hashCode());
        String parentId = getParentId();
        int hashCode11 = (hashCode10 * 59) + (parentId == null ? 43 : parentId.hashCode());
        String lowAppId = getLowAppId();
        int hashCode12 = (hashCode11 * 59) + (lowAppId == null ? 43 : lowAppId.hashCode());
        Date createTime = getCreateTime();
        int hashCode13 = (hashCode12 * 59) + (createTime == null ? 43 : createTime.hashCode());
        String createBy = getCreateBy();
        int hashCode14 = (hashCode13 * 59) + (createBy == null ? 43 : createBy.hashCode());
        Date updateTime = getUpdateTime();
        int hashCode15 = (hashCode14 * 59) + (updateTime == null ? 43 : updateTime.hashCode());
        String updateBy = getUpdateBy();
        return (hashCode15 * 59) + (updateBy == null ? 43 : updateBy.hashCode());
    }

    public String toString() {
        return "OnlDragDatasetHead(id=" + getId() + ", name=" + getName() + ", code=" + getCode() + ", dbSource=" + getDbSource() + ", querySql=" + getQuerySql() + ", content=" + getContent() + ", dataType=" + getDataType() + ", izAgent=" + getIzAgent() + ", apiMethod=" + getApiMethod() + ", parentId=" + getParentId() + ", lowAppId=" + getLowAppId() + ", tenantId=" + getTenantId() + ", createTime=" + getCreateTime() + ", createBy=" + getCreateBy() + ", updateTime=" + getUpdateTime() + ", updateBy=" + getUpdateBy() + ")";
    }

    public String getId() {
        return this.id;
    }

    public String getName() {
        return this.name;
    }

    public String getCode() {
        return this.code;
    }

    public String getDbSource() {
        return this.dbSource;
    }

    public String getQuerySql() {
        return this.querySql;
    }

    public String getContent() {
        return this.content;
    }

    public String getDataType() {
        return this.dataType;
    }

    public String getIzAgent() {
        return this.izAgent;
    }

    public String getApiMethod() {
        return this.apiMethod;
    }

    public String getParentId() {
        return this.parentId;
    }

    public String getLowAppId() {
        return this.lowAppId;
    }

    public Integer getTenantId() {
        return this.tenantId;
    }

    public Date getCreateTime() {
        return this.createTime;
    }

    public String getCreateBy() {
        return this.createBy;
    }

    public Date getUpdateTime() {
        return this.updateTime;
    }

    public String getUpdateBy() {
        return this.updateBy;
    }
}
