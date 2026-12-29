package org.jeecg.modules.drag.p014vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.util.Date;
import java.util.List;
import org.jeecg.modules.drag.entity.OnlDragDatasetItem;
import org.jeecg.modules.drag.entity.OnlDragDatasetParam;
import org.springframework.format.annotation.DateTimeFormat;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/vo/OnlDragDatasetHeadPage.class */
public class OnlDragDatasetHeadPage {

    /* renamed from: id */
    private String f404id;
    private String name;
    private String code;
    private String dbSource;
    private String querySql;
    private String dataType;
    private String izAgent;
    private String content;
    private String apiMethod;
    private String parentId;

    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    @JsonFormat(timezone = "GMT+8", pattern = "yyyy-MM-dd HH:mm:ss")
    private Date createTime;
    private String createBy;

    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    @JsonFormat(timezone = "GMT+8", pattern = "yyyy-MM-dd HH:mm:ss")
    private Date updateTime;
    private String updateBy;
    private List<OnlDragDatasetItem> datasetItemList;
    private List<OnlDragDatasetParam> datasetParamList;

    public void setId(String id) {
        this.f404id = id;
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

    public void setDataType(String dataType) {
        this.dataType = dataType;
    }

    public void setIzAgent(String izAgent) {
        this.izAgent = izAgent;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public void setApiMethod(String apiMethod) {
        this.apiMethod = apiMethod;
    }

    public void setParentId(String parentId) {
        this.parentId = parentId;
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

    public void setDatasetItemList(List<OnlDragDatasetItem> datasetItemList) {
        this.datasetItemList = datasetItemList;
    }

    public void setDatasetParamList(List<OnlDragDatasetParam> datasetParamList) {
        this.datasetParamList = datasetParamList;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof OnlDragDatasetHeadPage)) {
            return false;
        }
        OnlDragDatasetHeadPage onlDragDatasetHeadPage = (OnlDragDatasetHeadPage) o;
        if (!onlDragDatasetHeadPage.canEqual(this)) {
            return false;
        }
        String id = getId();
        String id2 = onlDragDatasetHeadPage.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String name = getName();
        String name2 = onlDragDatasetHeadPage.getName();
        if (name == null) {
            if (name2 != null) {
                return false;
            }
        } else if (!name.equals(name2)) {
            return false;
        }
        String code = getCode();
        String code2 = onlDragDatasetHeadPage.getCode();
        if (code == null) {
            if (code2 != null) {
                return false;
            }
        } else if (!code.equals(code2)) {
            return false;
        }
        String dbSource = getDbSource();
        String dbSource2 = onlDragDatasetHeadPage.getDbSource();
        if (dbSource == null) {
            if (dbSource2 != null) {
                return false;
            }
        } else if (!dbSource.equals(dbSource2)) {
            return false;
        }
        String querySql = getQuerySql();
        String querySql2 = onlDragDatasetHeadPage.getQuerySql();
        if (querySql == null) {
            if (querySql2 != null) {
                return false;
            }
        } else if (!querySql.equals(querySql2)) {
            return false;
        }
        String dataType = getDataType();
        String dataType2 = onlDragDatasetHeadPage.getDataType();
        if (dataType == null) {
            if (dataType2 != null) {
                return false;
            }
        } else if (!dataType.equals(dataType2)) {
            return false;
        }
        String izAgent = getIzAgent();
        String izAgent2 = onlDragDatasetHeadPage.getIzAgent();
        if (izAgent == null) {
            if (izAgent2 != null) {
                return false;
            }
        } else if (!izAgent.equals(izAgent2)) {
            return false;
        }
        String content = getContent();
        String content2 = onlDragDatasetHeadPage.getContent();
        if (content == null) {
            if (content2 != null) {
                return false;
            }
        } else if (!content.equals(content2)) {
            return false;
        }
        String apiMethod = getApiMethod();
        String apiMethod2 = onlDragDatasetHeadPage.getApiMethod();
        if (apiMethod == null) {
            if (apiMethod2 != null) {
                return false;
            }
        } else if (!apiMethod.equals(apiMethod2)) {
            return false;
        }
        String parentId = getParentId();
        String parentId2 = onlDragDatasetHeadPage.getParentId();
        if (parentId == null) {
            if (parentId2 != null) {
                return false;
            }
        } else if (!parentId.equals(parentId2)) {
            return false;
        }
        Date createTime = getCreateTime();
        Date createTime2 = onlDragDatasetHeadPage.getCreateTime();
        if (createTime == null) {
            if (createTime2 != null) {
                return false;
            }
        } else if (!createTime.equals(createTime2)) {
            return false;
        }
        String createBy = getCreateBy();
        String createBy2 = onlDragDatasetHeadPage.getCreateBy();
        if (createBy == null) {
            if (createBy2 != null) {
                return false;
            }
        } else if (!createBy.equals(createBy2)) {
            return false;
        }
        Date updateTime = getUpdateTime();
        Date updateTime2 = onlDragDatasetHeadPage.getUpdateTime();
        if (updateTime == null) {
            if (updateTime2 != null) {
                return false;
            }
        } else if (!updateTime.equals(updateTime2)) {
            return false;
        }
        String updateBy = getUpdateBy();
        String updateBy2 = onlDragDatasetHeadPage.getUpdateBy();
        if (updateBy == null) {
            if (updateBy2 != null) {
                return false;
            }
        } else if (!updateBy.equals(updateBy2)) {
            return false;
        }
        List<OnlDragDatasetItem> datasetItemList = getDatasetItemList();
        List<OnlDragDatasetItem> datasetItemList2 = onlDragDatasetHeadPage.getDatasetItemList();
        if (datasetItemList == null) {
            if (datasetItemList2 != null) {
                return false;
            }
        } else if (!datasetItemList.equals(datasetItemList2)) {
            return false;
        }
        List<OnlDragDatasetParam> datasetParamList = getDatasetParamList();
        List<OnlDragDatasetParam> datasetParamList2 = onlDragDatasetHeadPage.getDatasetParamList();
        return datasetParamList == null ? datasetParamList2 == null : datasetParamList.equals(datasetParamList2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof OnlDragDatasetHeadPage;
    }

    public int hashCode() {
        String id = getId();
        int hashCode = (1 * 59) + (id == null ? 43 : id.hashCode());
        String name = getName();
        int hashCode2 = (hashCode * 59) + (name == null ? 43 : name.hashCode());
        String code = getCode();
        int hashCode3 = (hashCode2 * 59) + (code == null ? 43 : code.hashCode());
        String dbSource = getDbSource();
        int hashCode4 = (hashCode3 * 59) + (dbSource == null ? 43 : dbSource.hashCode());
        String querySql = getQuerySql();
        int hashCode5 = (hashCode4 * 59) + (querySql == null ? 43 : querySql.hashCode());
        String dataType = getDataType();
        int hashCode6 = (hashCode5 * 59) + (dataType == null ? 43 : dataType.hashCode());
        String izAgent = getIzAgent();
        int hashCode7 = (hashCode6 * 59) + (izAgent == null ? 43 : izAgent.hashCode());
        String content = getContent();
        int hashCode8 = (hashCode7 * 59) + (content == null ? 43 : content.hashCode());
        String apiMethod = getApiMethod();
        int hashCode9 = (hashCode8 * 59) + (apiMethod == null ? 43 : apiMethod.hashCode());
        String parentId = getParentId();
        int hashCode10 = (hashCode9 * 59) + (parentId == null ? 43 : parentId.hashCode());
        Date createTime = getCreateTime();
        int hashCode11 = (hashCode10 * 59) + (createTime == null ? 43 : createTime.hashCode());
        String createBy = getCreateBy();
        int hashCode12 = (hashCode11 * 59) + (createBy == null ? 43 : createBy.hashCode());
        Date updateTime = getUpdateTime();
        int hashCode13 = (hashCode12 * 59) + (updateTime == null ? 43 : updateTime.hashCode());
        String updateBy = getUpdateBy();
        int hashCode14 = (hashCode13 * 59) + (updateBy == null ? 43 : updateBy.hashCode());
        List<OnlDragDatasetItem> datasetItemList = getDatasetItemList();
        int hashCode15 = (hashCode14 * 59) + (datasetItemList == null ? 43 : datasetItemList.hashCode());
        List<OnlDragDatasetParam> datasetParamList = getDatasetParamList();
        return (hashCode15 * 59) + (datasetParamList == null ? 43 : datasetParamList.hashCode());
    }

    public String toString() {
        return "OnlDragDatasetHeadPage(id=" + getId() + ", name=" + getName() + ", code=" + getCode() + ", dbSource=" + getDbSource() + ", querySql=" + getQuerySql() + ", dataType=" + getDataType() + ", izAgent=" + getIzAgent() + ", content=" + getContent() + ", apiMethod=" + getApiMethod() + ", parentId=" + getParentId() + ", createTime=" + getCreateTime() + ", createBy=" + getCreateBy() + ", updateTime=" + getUpdateTime() + ", updateBy=" + getUpdateBy() + ", datasetItemList=" + getDatasetItemList() + ", datasetParamList=" + getDatasetParamList() + ")";
    }

    public String getId() {
        return this.f404id;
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

    public String getDataType() {
        return this.dataType;
    }

    public String getIzAgent() {
        return this.izAgent;
    }

    public String getContent() {
        return this.content;
    }

    public String getApiMethod() {
        return this.apiMethod;
    }

    public String getParentId() {
        return this.parentId;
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

    public List<OnlDragDatasetItem> getDatasetItemList() {
        return this.datasetItemList;
    }

    public List<OnlDragDatasetParam> getDatasetParamList() {
        return this.datasetParamList;
    }
}
