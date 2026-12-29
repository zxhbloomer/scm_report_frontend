package org.jeecg.modules.jmreport.desreport.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.io.Serializable;
import java.util.Date;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.springframework.format.annotation.DateTimeFormat;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/entity/JmReportDbParam.class */
public class JmReportDbParam implements Serializable {
    private static final long serialVersionUID = 1;

    /* renamed from: id */
    private String id;
    private String jimuReportHeadId;
    private String paramName;
    private String paramTxt;
    private String paramValue;
    private Integer orderNum;
    private String createBy;

    @DateTimeFormat(pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    private Date createTime;
    private String updateBy;

    @DateTimeFormat(pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    private Date updateTime;
    private Integer searchFlag;
    private String widgetType;
    private Integer searchMode;
    private String dictCode;
    private String searchFormat;
    private String extJson;

    public void setId(String id) {
        this.id = id;
    }

    public void setJimuReportHeadId(String jimuReportHeadId) {
        this.jimuReportHeadId = jimuReportHeadId;
    }

    public void setParamName(String paramName) {
        this.paramName = paramName;
    }

    public void setParamTxt(String paramTxt) {
        this.paramTxt = paramTxt;
    }

    public void setParamValue(String paramValue) {
        this.paramValue = paramValue;
    }

    public void setOrderNum(Integer orderNum) {
        this.orderNum = orderNum;
    }

    public void setCreateBy(String createBy) {
        this.createBy = createBy;
    }

    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    public void setCreateTime(Date createTime) {
        this.createTime = createTime;
    }

    public void setUpdateBy(String updateBy) {
        this.updateBy = updateBy;
    }

    @JsonFormat(timezone = "GMT+8", pattern = DateUtils.YYYY_MM_DD_HH_MM_SS)
    public void setUpdateTime(Date updateTime) {
        this.updateTime = updateTime;
    }

    public void setSearchFlag(Integer searchFlag) {
        this.searchFlag = searchFlag;
    }

    public void setWidgetType(String widgetType) {
        this.widgetType = widgetType;
    }

    public void setSearchMode(Integer searchMode) {
        this.searchMode = searchMode;
    }

    public void setDictCode(String dictCode) {
        this.dictCode = dictCode;
    }

    public void setSearchFormat(String searchFormat) {
        this.searchFormat = searchFormat;
    }

    public void setExtJson(String extJson) {
        this.extJson = extJson;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof JmReportDbParam)) {
            return false;
        }
        JmReportDbParam jmReportDbParam = (JmReportDbParam) o;
        if (!jmReportDbParam.canEqual(this)) {
            return false;
        }
        Integer orderNum = getOrderNum();
        Integer orderNum2 = jmReportDbParam.getOrderNum();
        if (orderNum == null) {
            if (orderNum2 != null) {
                return false;
            }
        } else if (!orderNum.equals(orderNum2)) {
            return false;
        }
        Integer searchFlag = getSearchFlag();
        Integer searchFlag2 = jmReportDbParam.getSearchFlag();
        if (searchFlag == null) {
            if (searchFlag2 != null) {
                return false;
            }
        } else if (!searchFlag.equals(searchFlag2)) {
            return false;
        }
        Integer searchMode = getSearchMode();
        Integer searchMode2 = jmReportDbParam.getSearchMode();
        if (searchMode == null) {
            if (searchMode2 != null) {
                return false;
            }
        } else if (!searchMode.equals(searchMode2)) {
            return false;
        }
        String id = getId();
        String id2 = jmReportDbParam.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String jimuReportHeadId = getJimuReportHeadId();
        String jimuReportHeadId2 = jmReportDbParam.getJimuReportHeadId();
        if (jimuReportHeadId == null) {
            if (jimuReportHeadId2 != null) {
                return false;
            }
        } else if (!jimuReportHeadId.equals(jimuReportHeadId2)) {
            return false;
        }
        String paramName = getParamName();
        String paramName2 = jmReportDbParam.getParamName();
        if (paramName == null) {
            if (paramName2 != null) {
                return false;
            }
        } else if (!paramName.equals(paramName2)) {
            return false;
        }
        String paramTxt = getParamTxt();
        String paramTxt2 = jmReportDbParam.getParamTxt();
        if (paramTxt == null) {
            if (paramTxt2 != null) {
                return false;
            }
        } else if (!paramTxt.equals(paramTxt2)) {
            return false;
        }
        String paramValue = getParamValue();
        String paramValue2 = jmReportDbParam.getParamValue();
        if (paramValue == null) {
            if (paramValue2 != null) {
                return false;
            }
        } else if (!paramValue.equals(paramValue2)) {
            return false;
        }
        String createBy = getCreateBy();
        String createBy2 = jmReportDbParam.getCreateBy();
        if (createBy == null) {
            if (createBy2 != null) {
                return false;
            }
        } else if (!createBy.equals(createBy2)) {
            return false;
        }
        Date createTime = getCreateTime();
        Date createTime2 = jmReportDbParam.getCreateTime();
        if (createTime == null) {
            if (createTime2 != null) {
                return false;
            }
        } else if (!createTime.equals(createTime2)) {
            return false;
        }
        String updateBy = getUpdateBy();
        String updateBy2 = jmReportDbParam.getUpdateBy();
        if (updateBy == null) {
            if (updateBy2 != null) {
                return false;
            }
        } else if (!updateBy.equals(updateBy2)) {
            return false;
        }
        Date updateTime = getUpdateTime();
        Date updateTime2 = jmReportDbParam.getUpdateTime();
        if (updateTime == null) {
            if (updateTime2 != null) {
                return false;
            }
        } else if (!updateTime.equals(updateTime2)) {
            return false;
        }
        String widgetType = getWidgetType();
        String widgetType2 = jmReportDbParam.getWidgetType();
        if (widgetType == null) {
            if (widgetType2 != null) {
                return false;
            }
        } else if (!widgetType.equals(widgetType2)) {
            return false;
        }
        String dictCode = getDictCode();
        String dictCode2 = jmReportDbParam.getDictCode();
        if (dictCode == null) {
            if (dictCode2 != null) {
                return false;
            }
        } else if (!dictCode.equals(dictCode2)) {
            return false;
        }
        String searchFormat = getSearchFormat();
        String searchFormat2 = jmReportDbParam.getSearchFormat();
        if (searchFormat == null) {
            if (searchFormat2 != null) {
                return false;
            }
        } else if (!searchFormat.equals(searchFormat2)) {
            return false;
        }
        String extJson = getExtJson();
        String extJson2 = jmReportDbParam.getExtJson();
        return extJson == null ? extJson2 == null : extJson.equals(extJson2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof JmReportDbParam;
    }

    public int hashCode() {
        Integer orderNum = getOrderNum();
        int hashCode = (1 * 59) + (orderNum == null ? 43 : orderNum.hashCode());
        Integer searchFlag = getSearchFlag();
        int hashCode2 = (hashCode * 59) + (searchFlag == null ? 43 : searchFlag.hashCode());
        Integer searchMode = getSearchMode();
        int hashCode3 = (hashCode2 * 59) + (searchMode == null ? 43 : searchMode.hashCode());
        String id = getId();
        int hashCode4 = (hashCode3 * 59) + (id == null ? 43 : id.hashCode());
        String jimuReportHeadId = getJimuReportHeadId();
        int hashCode5 = (hashCode4 * 59) + (jimuReportHeadId == null ? 43 : jimuReportHeadId.hashCode());
        String paramName = getParamName();
        int hashCode6 = (hashCode5 * 59) + (paramName == null ? 43 : paramName.hashCode());
        String paramTxt = getParamTxt();
        int hashCode7 = (hashCode6 * 59) + (paramTxt == null ? 43 : paramTxt.hashCode());
        String paramValue = getParamValue();
        int hashCode8 = (hashCode7 * 59) + (paramValue == null ? 43 : paramValue.hashCode());
        String createBy = getCreateBy();
        int hashCode9 = (hashCode8 * 59) + (createBy == null ? 43 : createBy.hashCode());
        Date createTime = getCreateTime();
        int hashCode10 = (hashCode9 * 59) + (createTime == null ? 43 : createTime.hashCode());
        String updateBy = getUpdateBy();
        int hashCode11 = (hashCode10 * 59) + (updateBy == null ? 43 : updateBy.hashCode());
        Date updateTime = getUpdateTime();
        int hashCode12 = (hashCode11 * 59) + (updateTime == null ? 43 : updateTime.hashCode());
        String widgetType = getWidgetType();
        int hashCode13 = (hashCode12 * 59) + (widgetType == null ? 43 : widgetType.hashCode());
        String dictCode = getDictCode();
        int hashCode14 = (hashCode13 * 59) + (dictCode == null ? 43 : dictCode.hashCode());
        String searchFormat = getSearchFormat();
        int hashCode15 = (hashCode14 * 59) + (searchFormat == null ? 43 : searchFormat.hashCode());
        String extJson = getExtJson();
        return (hashCode15 * 59) + (extJson == null ? 43 : extJson.hashCode());
    }

    public String toString() {
        return "JmReportDbParam(id=" + getId() + ", jimuReportHeadId=" + getJimuReportHeadId() + ", paramName=" + getParamName() + ", paramTxt=" + getParamTxt() + ", paramValue=" + getParamValue() + ", orderNum=" + getOrderNum() + ", createBy=" + getCreateBy() + ", createTime=" + getCreateTime() + ", updateBy=" + getUpdateBy() + ", updateTime=" + getUpdateTime() + ", searchFlag=" + getSearchFlag() + ", widgetType=" + getWidgetType() + ", searchMode=" + getSearchMode() + ", dictCode=" + getDictCode() + ", searchFormat=" + getSearchFormat() + ", extJson=" + getExtJson() + JmConst.RIGHT_BRACKET;
    }

    public String getId() {
        return this.id;
    }

    public String getJimuReportHeadId() {
        return this.jimuReportHeadId;
    }

    public String getParamName() {
        return this.paramName;
    }

    public String getParamTxt() {
        return this.paramTxt;
    }

    public String getParamValue() {
        return this.paramValue;
    }

    public Integer getOrderNum() {
        return this.orderNum;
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

    public Integer getSearchFlag() {
        return this.searchFlag;
    }

    public String getWidgetType() {
        return this.widgetType;
    }

    public Integer getSearchMode() {
        return this.searchMode;
    }

    public String getDictCode() {
        return this.dictCode;
    }

    public String getSearchFormat() {
        return this.searchFormat;
    }

    public String getExtJson() {
        return this.extJson;
    }

    public JmReportDbParam() {
    }

    public JmReportDbParam(String id, String jimuReportHeadId, String paramName, String paramTxt, String paramValue, Integer orderNum) {
        this.id = id;
        this.jimuReportHeadId = jimuReportHeadId;
        this.paramName = paramName;
        this.paramTxt = paramTxt;
        this.paramValue = paramValue;
        this.orderNum = orderNum;
        this.searchMode = 0;
    }
}
