package org.jeecg.modules.jmreport.desreport.render.p021b;

import com.alibaba.fastjson2.JSONObject;
import java.util.LinkedList;
import java.util.List;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;

/* compiled from: GroupColumn.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.render.b.d */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/b/d.class */
public class GroupColumn {

    /* renamed from: a */
    private String column;

    /* renamed from: b */
    private Integer merge;

    /* renamed from: c */
    private String direction;

    /* renamed from: f */
    private JSONObject row;

    /* renamed from: g */
    private String rowKey;

    /* renamed from: h */
    private String totalField;

    /* renamed from: j */
    private String funcName;

    /* renamed from: l */
    private String textOrders;

    /* renamed from: m */
    private String suffixText;

    /* renamed from: n */
    private String dataSetKey;

    /* renamed from: o */
    private String widgetType;

    /* renamed from: d */
    private List<Integer> childSize = new LinkedList();

    /* renamed from: e */
    private List<String> values = new LinkedList();

    /* renamed from: i */
    private String TOTAl = "合计";

    /* renamed from: k */
    private String ASC = "asc";

    public void setColumn(String column) {
        this.column = column;
    }

    public void setMerge(Integer merge) {
        this.merge = merge;
    }

    public void setDirection(String direction) {
        this.direction = direction;
    }

    public void setChildSize(List<Integer> childSize) {
        this.childSize = childSize;
    }

    public void setValues(List<String> values) {
        this.values = values;
    }

    public void setRow(JSONObject row) {
        this.row = row;
    }

    public void setRowKey(String rowKey) {
        this.rowKey = rowKey;
    }

    public void setTotalField(String totalField) {
        this.totalField = totalField;
    }

    public void setTotalText(String totalText) {
        this.TOTAl = totalText;
    }

    public void setFuncName(String funcName) {
        this.funcName = funcName;
    }

    public void setSort(String sort) {
        this.ASC = sort;
    }

    public void setTextOrders(String textOrders) {
        this.textOrders = textOrders;
    }

    public void setSuffixText(String suffixText) {
        this.suffixText = suffixText;
    }

    public void setDataSetKey(String dataSetKey) {
        this.dataSetKey = dataSetKey;
    }

    public void setWidgetType(String widgetType) {
        this.widgetType = widgetType;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof GroupColumn)) {
            return false;
        }
        GroupColumn groupColumn = (GroupColumn) o;
        if (!groupColumn.m784a(this)) {
            return false;
        }
        Integer merge = getMerge();
        Integer merge2 = groupColumn.getMerge();
        if (merge == null) {
            if (merge2 != null) {
                return false;
            }
        } else if (!merge.equals(merge2)) {
            return false;
        }
        String column = getColumn();
        String column2 = groupColumn.getColumn();
        if (column == null) {
            if (column2 != null) {
                return false;
            }
        } else if (!column.equals(column2)) {
            return false;
        }
        String direction = getDirection();
        String direction2 = groupColumn.getDirection();
        if (direction == null) {
            if (direction2 != null) {
                return false;
            }
        } else if (!direction.equals(direction2)) {
            return false;
        }
        List<Integer> childSize = getChildSize();
        List<Integer> childSize2 = groupColumn.getChildSize();
        if (childSize == null) {
            if (childSize2 != null) {
                return false;
            }
        } else if (!childSize.equals(childSize2)) {
            return false;
        }
        List<String> values = getValues();
        List<String> values2 = groupColumn.getValues();
        if (values == null) {
            if (values2 != null) {
                return false;
            }
        } else if (!values.equals(values2)) {
            return false;
        }
        JSONObject row = getRow();
        JSONObject row2 = groupColumn.getRow();
        if (row == null) {
            if (row2 != null) {
                return false;
            }
        } else if (!row.equals(row2)) {
            return false;
        }
        String rowKey = getRowKey();
        String rowKey2 = groupColumn.getRowKey();
        if (rowKey == null) {
            if (rowKey2 != null) {
                return false;
            }
        } else if (!rowKey.equals(rowKey2)) {
            return false;
        }
        String totalField = getTotalField();
        String totalField2 = groupColumn.getTotalField();
        if (totalField == null) {
            if (totalField2 != null) {
                return false;
            }
        } else if (!totalField.equals(totalField2)) {
            return false;
        }
        String totalText = getTotalText();
        String totalText2 = groupColumn.getTotalText();
        if (totalText == null) {
            if (totalText2 != null) {
                return false;
            }
        } else if (!totalText.equals(totalText2)) {
            return false;
        }
        String funcName = getFuncName();
        String funcName2 = groupColumn.getFuncName();
        if (funcName == null) {
            if (funcName2 != null) {
                return false;
            }
        } else if (!funcName.equals(funcName2)) {
            return false;
        }
        String sort = getSort();
        String sort2 = groupColumn.getSort();
        if (sort == null) {
            if (sort2 != null) {
                return false;
            }
        } else if (!sort.equals(sort2)) {
            return false;
        }
        String textOrders = getTextOrders();
        String textOrders2 = groupColumn.getTextOrders();
        if (textOrders == null) {
            if (textOrders2 != null) {
                return false;
            }
        } else if (!textOrders.equals(textOrders2)) {
            return false;
        }
        String suffixText = getSuffixText();
        String suffixText2 = groupColumn.getSuffixText();
        if (suffixText == null) {
            if (suffixText2 != null) {
                return false;
            }
        } else if (!suffixText.equals(suffixText2)) {
            return false;
        }
        String dataSetKey = getDataSetKey();
        String dataSetKey2 = groupColumn.getDataSetKey();
        if (dataSetKey == null) {
            if (dataSetKey2 != null) {
                return false;
            }
        } else if (!dataSetKey.equals(dataSetKey2)) {
            return false;
        }
        String widgetType = getWidgetType();
        String widgetType2 = groupColumn.getWidgetType();
        return widgetType == null ? widgetType2 == null : widgetType.equals(widgetType2);
    }

    /* renamed from: a */
    protected boolean m784a(Object obj) {
        return obj instanceof GroupColumn;
    }

    public int hashCode() {
        Integer merge = getMerge();
        int hashCode = (1 * 59) + (merge == null ? 43 : merge.hashCode());
        String column = getColumn();
        int hashCode2 = (hashCode * 59) + (column == null ? 43 : column.hashCode());
        String direction = getDirection();
        int hashCode3 = (hashCode2 * 59) + (direction == null ? 43 : direction.hashCode());
        List<Integer> childSize = getChildSize();
        int hashCode4 = (hashCode3 * 59) + (childSize == null ? 43 : childSize.hashCode());
        List<String> values = getValues();
        int hashCode5 = (hashCode4 * 59) + (values == null ? 43 : values.hashCode());
        JSONObject row = getRow();
        int hashCode6 = (hashCode5 * 59) + (row == null ? 43 : row.hashCode());
        String rowKey = getRowKey();
        int hashCode7 = (hashCode6 * 59) + (rowKey == null ? 43 : rowKey.hashCode());
        String totalField = getTotalField();
        int hashCode8 = (hashCode7 * 59) + (totalField == null ? 43 : totalField.hashCode());
        String totalText = getTotalText();
        int hashCode9 = (hashCode8 * 59) + (totalText == null ? 43 : totalText.hashCode());
        String funcName = getFuncName();
        int hashCode10 = (hashCode9 * 59) + (funcName == null ? 43 : funcName.hashCode());
        String sort = getSort();
        int hashCode11 = (hashCode10 * 59) + (sort == null ? 43 : sort.hashCode());
        String textOrders = getTextOrders();
        int hashCode12 = (hashCode11 * 59) + (textOrders == null ? 43 : textOrders.hashCode());
        String suffixText = getSuffixText();
        int hashCode13 = (hashCode12 * 59) + (suffixText == null ? 43 : suffixText.hashCode());
        String dataSetKey = getDataSetKey();
        int hashCode14 = (hashCode13 * 59) + (dataSetKey == null ? 43 : dataSetKey.hashCode());
        String widgetType = getWidgetType();
        return (hashCode14 * 59) + (widgetType == null ? 43 : widgetType.hashCode());
    }

    public String toString() {
        return "GroupColumn(column=" + getColumn() + ", merge=" + getMerge() + ", direction=" + getDirection() + ", childSize=" + getChildSize() + ", values=" + getValues() + ", row=" + getRow() + ", rowKey=" + getRowKey() + ", totalField=" + getTotalField() + ", totalText=" + getTotalText() + ", funcName=" + getFuncName() + ", sort=" + getSort() + ", textOrders=" + getTextOrders() + ", suffixText=" + getSuffixText() + ", dataSetKey=" + getDataSetKey() + ", widgetType=" + getWidgetType() + JmConst.RIGHT_BRACKET;
    }

    public String getColumn() {
        return this.column;
    }

    public Integer getMerge() {
        return this.merge;
    }

    public String getDirection() {
        return this.direction;
    }

    public List<Integer> getChildSize() {
        return this.childSize;
    }

    public List<String> getValues() {
        return this.values;
    }

    public JSONObject getRow() {
        return this.row;
    }

    public String getRowKey() {
        return this.rowKey;
    }

    public String getTotalField() {
        return this.totalField;
    }

    public String getTotalText() {
        return this.TOTAl;
    }

    public String getFuncName() {
        return this.funcName;
    }

    public String getSort() {
        return this.ASC;
    }

    public String getTextOrders() {
        return this.textOrders;
    }

    public String getSuffixText() {
        return this.suffixText;
    }

    public String getDataSetKey() {
        return this.dataSetKey;
    }

    public String getWidgetType() {
        return this.widgetType;
    }

    /* renamed from: a */
    public void m782a(Integer num) {
        this.childSize.add(num);
    }

    /* renamed from: a */
    public void m783a(String str) {
        this.values.add(str);
    }

    public String getNoSuffixColumn() {
        if (OkConvertUtils.isNotEmpty(this.suffixText)) {
            return this.column.replaceAll(this.suffixText, JmConst.STRING_EMPTY);
        }
        return this.column;
    }
}
