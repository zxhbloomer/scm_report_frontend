package org.jeecg.modules.drag.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.io.Serializable;
import java.util.Date;
import org.jeecgframework.minidao.annotation.id.IdType;
import org.jeecgframework.minidao.annotation.id.TableId;
import org.jeecgframework.poi.excel.annotation.Excel;
import org.springframework.format.annotation.DateTimeFormat;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/entity/OnlDragDatasetItem.class */
public class OnlDragDatasetItem implements Serializable {
    private static final long serialVersionUID = 1;

    /* renamed from: id */
    @TableId(type = IdType.ID_WORKER)
    private String id;
    private String headId;

    @Excel(name = "字段名", width = 15.0d)
    private String fieldName;

    @Excel(name = "字段文本", width = 15.0d)
    private String fieldTxt;

    @Excel(name = "字段类型", width = 15.0d)
    private String fieldType;

    @Excel(name = "控件类型", width = 15.0d)
    private String widgetType;

    @Excel(name = "字典编码", width = 15.0d)
    private String dictCode;

    @Excel(name = "字典table", width = 15.0d)
    private String dictTable;

    @Excel(name = "字典text", width = 15.0d)
    private String dictText;

    @Excel(name = "是否计算总计", width = 15.0d)
    private String izTotal;

    @Excel(name = "是否查询", width = 15.0d)
    private String izSearch;

    @Excel(name = "是否显示", width = 15.0d)
    private String izShow;

    @Excel(name = "查询模式", width = 15.0d)
    private String searchMode;

    @Excel(name = "排序", width = 15.0d)
    private Integer orderNum;

    @Excel(name = "创建人", width = 15.0d)
    private String createBy;

    @Excel(name = "创建时间", width = 20.0d, format = "yyyy-MM-dd HH:mm:ss")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    @JsonFormat(timezone = "GMT+8", pattern = "yyyy-MM-dd HH:mm:ss")
    private Date createTime;

    @Excel(name = "修改人", width = 15.0d)
    private String updateBy;

    @Excel(name = "修改时间", width = 20.0d, format = "yyyy-MM-dd HH:mm:ss")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    @JsonFormat(timezone = "GMT+8", pattern = "yyyy-MM-dd HH:mm:ss")
    private Date updateTime;

    public void setId(String id) {
        this.id = id;
    }

    public void setHeadId(String headId) {
        this.headId = headId;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    public void setFieldTxt(String fieldTxt) {
        this.fieldTxt = fieldTxt;
    }

    public void setFieldType(String fieldType) {
        this.fieldType = fieldType;
    }

    public void setWidgetType(String widgetType) {
        this.widgetType = widgetType;
    }

    public void setDictCode(String dictCode) {
        this.dictCode = dictCode;
    }

    public void setDictTable(String dictTable) {
        this.dictTable = dictTable;
    }

    public void setDictText(String dictText) {
        this.dictText = dictText;
    }

    public void setIzTotal(String izTotal) {
        this.izTotal = izTotal;
    }

    public void setIzSearch(String izSearch) {
        this.izSearch = izSearch;
    }

    public void setIzShow(String izShow) {
        this.izShow = izShow;
    }

    public void setSearchMode(String searchMode) {
        this.searchMode = searchMode;
    }

    public void setOrderNum(Integer orderNum) {
        this.orderNum = orderNum;
    }

    public void setCreateBy(String createBy) {
        this.createBy = createBy;
    }

    @JsonFormat(timezone = "GMT+8", pattern = "yyyy-MM-dd HH:mm:ss")
    public void setCreateTime(Date createTime) {
        this.createTime = createTime;
    }

    public void setUpdateBy(String updateBy) {
        this.updateBy = updateBy;
    }

    @JsonFormat(timezone = "GMT+8", pattern = "yyyy-MM-dd HH:mm:ss")
    public void setUpdateTime(Date updateTime) {
        this.updateTime = updateTime;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof OnlDragDatasetItem)) {
            return false;
        }
        OnlDragDatasetItem onlDragDatasetItem = (OnlDragDatasetItem) o;
        if (!onlDragDatasetItem.canEqual(this)) {
            return false;
        }
        Integer orderNum = getOrderNum();
        Integer orderNum2 = onlDragDatasetItem.getOrderNum();
        if (orderNum == null) {
            if (orderNum2 != null) {
                return false;
            }
        } else if (!orderNum.equals(orderNum2)) {
            return false;
        }
        String id = getId();
        String id2 = onlDragDatasetItem.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String headId = getHeadId();
        String headId2 = onlDragDatasetItem.getHeadId();
        if (headId == null) {
            if (headId2 != null) {
                return false;
            }
        } else if (!headId.equals(headId2)) {
            return false;
        }
        String fieldName = getFieldName();
        String fieldName2 = onlDragDatasetItem.getFieldName();
        if (fieldName == null) {
            if (fieldName2 != null) {
                return false;
            }
        } else if (!fieldName.equals(fieldName2)) {
            return false;
        }
        String fieldTxt = getFieldTxt();
        String fieldTxt2 = onlDragDatasetItem.getFieldTxt();
        if (fieldTxt == null) {
            if (fieldTxt2 != null) {
                return false;
            }
        } else if (!fieldTxt.equals(fieldTxt2)) {
            return false;
        }
        String fieldType = getFieldType();
        String fieldType2 = onlDragDatasetItem.getFieldType();
        if (fieldType == null) {
            if (fieldType2 != null) {
                return false;
            }
        } else if (!fieldType.equals(fieldType2)) {
            return false;
        }
        String widgetType = getWidgetType();
        String widgetType2 = onlDragDatasetItem.getWidgetType();
        if (widgetType == null) {
            if (widgetType2 != null) {
                return false;
            }
        } else if (!widgetType.equals(widgetType2)) {
            return false;
        }
        String dictCode = getDictCode();
        String dictCode2 = onlDragDatasetItem.getDictCode();
        if (dictCode == null) {
            if (dictCode2 != null) {
                return false;
            }
        } else if (!dictCode.equals(dictCode2)) {
            return false;
        }
        String dictTable = getDictTable();
        String dictTable2 = onlDragDatasetItem.getDictTable();
        if (dictTable == null) {
            if (dictTable2 != null) {
                return false;
            }
        } else if (!dictTable.equals(dictTable2)) {
            return false;
        }
        String dictText = getDictText();
        String dictText2 = onlDragDatasetItem.getDictText();
        if (dictText == null) {
            if (dictText2 != null) {
                return false;
            }
        } else if (!dictText.equals(dictText2)) {
            return false;
        }
        String izTotal = getIzTotal();
        String izTotal2 = onlDragDatasetItem.getIzTotal();
        if (izTotal == null) {
            if (izTotal2 != null) {
                return false;
            }
        } else if (!izTotal.equals(izTotal2)) {
            return false;
        }
        String izSearch = getIzSearch();
        String izSearch2 = onlDragDatasetItem.getIzSearch();
        if (izSearch == null) {
            if (izSearch2 != null) {
                return false;
            }
        } else if (!izSearch.equals(izSearch2)) {
            return false;
        }
        String izShow = getIzShow();
        String izShow2 = onlDragDatasetItem.getIzShow();
        if (izShow == null) {
            if (izShow2 != null) {
                return false;
            }
        } else if (!izShow.equals(izShow2)) {
            return false;
        }
        String searchMode = getSearchMode();
        String searchMode2 = onlDragDatasetItem.getSearchMode();
        if (searchMode == null) {
            if (searchMode2 != null) {
                return false;
            }
        } else if (!searchMode.equals(searchMode2)) {
            return false;
        }
        String createBy = getCreateBy();
        String createBy2 = onlDragDatasetItem.getCreateBy();
        if (createBy == null) {
            if (createBy2 != null) {
                return false;
            }
        } else if (!createBy.equals(createBy2)) {
            return false;
        }
        Date createTime = getCreateTime();
        Date createTime2 = onlDragDatasetItem.getCreateTime();
        if (createTime == null) {
            if (createTime2 != null) {
                return false;
            }
        } else if (!createTime.equals(createTime2)) {
            return false;
        }
        String updateBy = getUpdateBy();
        String updateBy2 = onlDragDatasetItem.getUpdateBy();
        if (updateBy == null) {
            if (updateBy2 != null) {
                return false;
            }
        } else if (!updateBy.equals(updateBy2)) {
            return false;
        }
        Date updateTime = getUpdateTime();
        Date updateTime2 = onlDragDatasetItem.getUpdateTime();
        return updateTime == null ? updateTime2 == null : updateTime.equals(updateTime2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof OnlDragDatasetItem;
    }

    public int hashCode() {
        Integer orderNum = getOrderNum();
        int hashCode = (1 * 59) + (orderNum == null ? 43 : orderNum.hashCode());
        String id = getId();
        int hashCode2 = (hashCode * 59) + (id == null ? 43 : id.hashCode());
        String headId = getHeadId();
        int hashCode3 = (hashCode2 * 59) + (headId == null ? 43 : headId.hashCode());
        String fieldName = getFieldName();
        int hashCode4 = (hashCode3 * 59) + (fieldName == null ? 43 : fieldName.hashCode());
        String fieldTxt = getFieldTxt();
        int hashCode5 = (hashCode4 * 59) + (fieldTxt == null ? 43 : fieldTxt.hashCode());
        String fieldType = getFieldType();
        int hashCode6 = (hashCode5 * 59) + (fieldType == null ? 43 : fieldType.hashCode());
        String widgetType = getWidgetType();
        int hashCode7 = (hashCode6 * 59) + (widgetType == null ? 43 : widgetType.hashCode());
        String dictCode = getDictCode();
        int hashCode8 = (hashCode7 * 59) + (dictCode == null ? 43 : dictCode.hashCode());
        String dictTable = getDictTable();
        int hashCode9 = (hashCode8 * 59) + (dictTable == null ? 43 : dictTable.hashCode());
        String dictText = getDictText();
        int hashCode10 = (hashCode9 * 59) + (dictText == null ? 43 : dictText.hashCode());
        String izTotal = getIzTotal();
        int hashCode11 = (hashCode10 * 59) + (izTotal == null ? 43 : izTotal.hashCode());
        String izSearch = getIzSearch();
        int hashCode12 = (hashCode11 * 59) + (izSearch == null ? 43 : izSearch.hashCode());
        String izShow = getIzShow();
        int hashCode13 = (hashCode12 * 59) + (izShow == null ? 43 : izShow.hashCode());
        String searchMode = getSearchMode();
        int hashCode14 = (hashCode13 * 59) + (searchMode == null ? 43 : searchMode.hashCode());
        String createBy = getCreateBy();
        int hashCode15 = (hashCode14 * 59) + (createBy == null ? 43 : createBy.hashCode());
        Date createTime = getCreateTime();
        int hashCode16 = (hashCode15 * 59) + (createTime == null ? 43 : createTime.hashCode());
        String updateBy = getUpdateBy();
        int hashCode17 = (hashCode16 * 59) + (updateBy == null ? 43 : updateBy.hashCode());
        Date updateTime = getUpdateTime();
        return (hashCode17 * 59) + (updateTime == null ? 43 : updateTime.hashCode());
    }

    public String toString() {
        return "OnlDragDatasetItem(id=" + getId() + ", headId=" + getHeadId() + ", fieldName=" + getFieldName() + ", fieldTxt=" + getFieldTxt() + ", fieldType=" + getFieldType() + ", widgetType=" + getWidgetType() + ", dictCode=" + getDictCode() + ", dictTable=" + getDictTable() + ", dictText=" + getDictText() + ", izTotal=" + getIzTotal() + ", izSearch=" + getIzSearch() + ", izShow=" + getIzShow() + ", searchMode=" + getSearchMode() + ", orderNum=" + getOrderNum() + ", createBy=" + getCreateBy() + ", createTime=" + getCreateTime() + ", updateBy=" + getUpdateBy() + ", updateTime=" + getUpdateTime() + ")";
    }

    public String getId() {
        return this.id;
    }

    public String getHeadId() {
        return this.headId;
    }

    public String getFieldName() {
        return this.fieldName;
    }

    public String getFieldTxt() {
        return this.fieldTxt;
    }

    public String getFieldType() {
        return this.fieldType;
    }

    public String getWidgetType() {
        return this.widgetType;
    }

    public String getDictCode() {
        return this.dictCode;
    }

    public String getDictTable() {
        return this.dictTable;
    }

    public String getDictText() {
        return this.dictText;
    }

    public String getIzTotal() {
        return this.izTotal;
    }

    public String getIzSearch() {
        return this.izSearch;
    }

    public String getIzShow() {
        return this.izShow;
    }

    public String getSearchMode() {
        return this.searchMode;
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
}
