package org.jeecg.modules.jmreport.desreport.model;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.render.p021b.GroupColumn;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/model/RenderInfo.class */
public class RenderInfo {
    private static final Logger log = LoggerFactory.getLogger(RenderInfo.class);
    private JimuReport report;
    private String strategyName;
    public JSONArray merges;
    public JSONArray loopBlockList;
    public JSONArray zonedEditionList;
    public JSONObject cols;
    private Integer len = 25;
    public List<GroupColumn> groupRightColumns = new LinkedList();
    public List<String> groupUpList = new ArrayList();
    public Map<String, JSONObject> eachRowObj = new LinkedHashMap(5);
    public List<GroupColumn> groupColumnList = new LinkedList();
    public JSONObject newCols = new JSONObject(new LinkedHashMap());

    public void setReport(JimuReport report) {
        this.report = report;
    }

    public void setStrategyName(String strategyName) {
        this.strategyName = strategyName;
    }

    public void setMerges(JSONArray merges) {
        this.merges = merges;
    }

    public void setLen(Integer len) {
        this.len = len;
    }

    public void setLoopBlockList(JSONArray loopBlockList) {
        this.loopBlockList = loopBlockList;
    }

    public void setZonedEditionList(JSONArray zonedEditionList) {
        this.zonedEditionList = zonedEditionList;
    }

    public void setGroupRightColumns(List<GroupColumn> groupRightColumns) {
        this.groupRightColumns = groupRightColumns;
    }

    public void setGroupUpList(List<String> groupUpList) {
        this.groupUpList = groupUpList;
    }

    public void setEachRowObj(Map<String, JSONObject> eachRowObj) {
        this.eachRowObj = eachRowObj;
    }

    public void setGroupColumnList(List<GroupColumn> groupColumnList) {
        this.groupColumnList = groupColumnList;
    }

    public void setCols(JSONObject cols) {
        this.cols = cols;
    }

    public void setNewCols(JSONObject newCols) {
        this.newCols = newCols;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof RenderInfo)) {
            return false;
        }
        RenderInfo renderInfo = (RenderInfo) o;
        if (!renderInfo.canEqual(this)) {
            return false;
        }
        Integer len = getLen();
        Integer len2 = renderInfo.getLen();
        if (len == null) {
            if (len2 != null) {
                return false;
            }
        } else if (!len.equals(len2)) {
            return false;
        }
        JimuReport report = getReport();
        JimuReport report2 = renderInfo.getReport();
        if (report == null) {
            if (report2 != null) {
                return false;
            }
        } else if (!report.equals(report2)) {
            return false;
        }
        String strategyName = getStrategyName();
        String strategyName2 = renderInfo.getStrategyName();
        if (strategyName == null) {
            if (strategyName2 != null) {
                return false;
            }
        } else if (!strategyName.equals(strategyName2)) {
            return false;
        }
        JSONArray merges = getMerges();
        JSONArray merges2 = renderInfo.getMerges();
        if (merges == null) {
            if (merges2 != null) {
                return false;
            }
        } else if (!merges.equals(merges2)) {
            return false;
        }
        JSONArray loopBlockList = getLoopBlockList();
        JSONArray loopBlockList2 = renderInfo.getLoopBlockList();
        if (loopBlockList == null) {
            if (loopBlockList2 != null) {
                return false;
            }
        } else if (!loopBlockList.equals(loopBlockList2)) {
            return false;
        }
        JSONArray zonedEditionList = getZonedEditionList();
        JSONArray zonedEditionList2 = renderInfo.getZonedEditionList();
        if (zonedEditionList == null) {
            if (zonedEditionList2 != null) {
                return false;
            }
        } else if (!zonedEditionList.equals(zonedEditionList2)) {
            return false;
        }
        List<GroupColumn> groupRightColumns = getGroupRightColumns();
        List<GroupColumn> groupRightColumns2 = renderInfo.getGroupRightColumns();
        if (groupRightColumns == null) {
            if (groupRightColumns2 != null) {
                return false;
            }
        } else if (!groupRightColumns.equals(groupRightColumns2)) {
            return false;
        }
        List<String> groupUpList = getGroupUpList();
        List<String> groupUpList2 = renderInfo.getGroupUpList();
        if (groupUpList == null) {
            if (groupUpList2 != null) {
                return false;
            }
        } else if (!groupUpList.equals(groupUpList2)) {
            return false;
        }
        Map<String, JSONObject> eachRowObj = getEachRowObj();
        Map<String, JSONObject> eachRowObj2 = renderInfo.getEachRowObj();
        if (eachRowObj == null) {
            if (eachRowObj2 != null) {
                return false;
            }
        } else if (!eachRowObj.equals(eachRowObj2)) {
            return false;
        }
        List<GroupColumn> groupColumnList = getGroupColumnList();
        List<GroupColumn> groupColumnList2 = renderInfo.getGroupColumnList();
        if (groupColumnList == null) {
            if (groupColumnList2 != null) {
                return false;
            }
        } else if (!groupColumnList.equals(groupColumnList2)) {
            return false;
        }
        JSONObject cols = getCols();
        JSONObject cols2 = renderInfo.getCols();
        if (cols == null) {
            if (cols2 != null) {
                return false;
            }
        } else if (!cols.equals(cols2)) {
            return false;
        }
        JSONObject newCols = getNewCols();
        JSONObject newCols2 = renderInfo.getNewCols();
        return newCols == null ? newCols2 == null : newCols.equals(newCols2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof RenderInfo;
    }

    public int hashCode() {
        Integer len = getLen();
        int hashCode = (1 * 59) + (len == null ? 43 : len.hashCode());
        JimuReport report = getReport();
        int hashCode2 = (hashCode * 59) + (report == null ? 43 : report.hashCode());
        String strategyName = getStrategyName();
        int hashCode3 = (hashCode2 * 59) + (strategyName == null ? 43 : strategyName.hashCode());
        JSONArray merges = getMerges();
        int hashCode4 = (hashCode3 * 59) + (merges == null ? 43 : merges.hashCode());
        JSONArray loopBlockList = getLoopBlockList();
        int hashCode5 = (hashCode4 * 59) + (loopBlockList == null ? 43 : loopBlockList.hashCode());
        JSONArray zonedEditionList = getZonedEditionList();
        int hashCode6 = (hashCode5 * 59) + (zonedEditionList == null ? 43 : zonedEditionList.hashCode());
        List<GroupColumn> groupRightColumns = getGroupRightColumns();
        int hashCode7 = (hashCode6 * 59) + (groupRightColumns == null ? 43 : groupRightColumns.hashCode());
        List<String> groupUpList = getGroupUpList();
        int hashCode8 = (hashCode7 * 59) + (groupUpList == null ? 43 : groupUpList.hashCode());
        Map<String, JSONObject> eachRowObj = getEachRowObj();
        int hashCode9 = (hashCode8 * 59) + (eachRowObj == null ? 43 : eachRowObj.hashCode());
        List<GroupColumn> groupColumnList = getGroupColumnList();
        int hashCode10 = (hashCode9 * 59) + (groupColumnList == null ? 43 : groupColumnList.hashCode());
        JSONObject cols = getCols();
        int hashCode11 = (hashCode10 * 59) + (cols == null ? 43 : cols.hashCode());
        JSONObject newCols = getNewCols();
        return (hashCode11 * 59) + (newCols == null ? 43 : newCols.hashCode());
    }

    public String toString() {
        return "RenderInfo(report=" + getReport() + ", strategyName=" + getStrategyName() + ", merges=" + getMerges() + ", len=" + getLen() + ", loopBlockList=" + getLoopBlockList() + ", zonedEditionList=" + getZonedEditionList() + ", groupRightColumns=" + getGroupRightColumns() + ", groupUpList=" + getGroupUpList() + ", eachRowObj=" + getEachRowObj() + ", groupColumnList=" + getGroupColumnList() + ", cols=" + getCols() + ", newCols=" + getNewCols() + JmConst.RIGHT_BRACKET;
    }

    public RenderInfo(JimuReport report) {
        this.report = report;
    }

    public JimuReport getReport() {
        return this.report;
    }

    public String getStrategyName() {
        return this.strategyName;
    }

    public JSONArray getMerges() {
        return this.merges;
    }

    public Integer getLen() {
        return this.len;
    }

    public JSONArray getLoopBlockList() {
        return this.loopBlockList;
    }

    public JSONArray getZonedEditionList() {
        return this.zonedEditionList;
    }

    public List<GroupColumn> getGroupRightColumns() {
        return this.groupRightColumns;
    }

    public List<String> getGroupUpList() {
        return this.groupUpList;
    }

    public Map<String, JSONObject> getEachRowObj() {
        return this.eachRowObj;
    }

    public List<GroupColumn> getGroupColumnList() {
        return this.groupColumnList;
    }

    public JSONObject getCols() {
        return this.cols;
    }

    public JSONObject getNewCols() {
        return this.newCols;
    }

    public void addMerges(JSONArray merges) {
        this.merges.addAll(merges);
    }

    public void addEachRow(String key, JSONObject row) {
        this.eachRowObj.put(key, row);
    }

    public void addCols(String key, JSONObject col) {
        this.newCols.put(key, col);
    }

    public List<GroupColumn> getGroupRightColumn() {
        LinkedList linkedList = new LinkedList();
        for (GroupColumn groupColumn : this.groupColumnList) {
            if ("right".equals(groupColumn.getDirection())) {
                linkedList.add(groupColumn);
            }
        }
        return linkedList;
    }

    public List<GroupColumn> getGroupUpColumn() {
        LinkedList linkedList = new LinkedList();
        for (GroupColumn groupColumn : this.groupColumnList) {
            if (JmConst.JSON_DIRECTION_UP.equals(groupColumn.getDirection())) {
                linkedList.add(groupColumn);
            }
        }
        return linkedList;
    }

    public List<GroupColumn> getCustGroupColumns(String dataSetKey) {
        LinkedList linkedList = new LinkedList();
        for (GroupColumn groupColumn : this.groupColumnList) {
            if (JmConst.JSON_DIRECTION_CUSTOM.equals(groupColumn.getDirection()) && dataSetKey.equals(groupColumn.getDataSetKey())) {
                groupColumn.setTextOrders(getTextOrders(groupColumn));
                linkedList.add(groupColumn);
            }
        }
        return linkedList;
    }

    private String getTextOrders(GroupColumn groupColumn) {
        JSONObject row = groupColumn.getRow();
        if (row.containsKey(JmConst.JSON_CELLS)) {
            JSONObject jSONObject = row.getJSONObject(JmConst.JSON_CELLS);
            Iterator it = jSONObject.keySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject2 = jSONObject.getJSONObject((String) it.next());
                if (jSONObject2.containsKey("textOrders")) {
                    return jSONObject2.getString("textOrders");
                }
            }
            return JmConst.STRING_EMPTY;
        }
        return JmConst.STRING_EMPTY;
    }
}
