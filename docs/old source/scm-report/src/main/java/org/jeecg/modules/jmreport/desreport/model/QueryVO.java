package org.jeecg.modules.jmreport.desreport.model;

import java.io.Serializable;
import java.util.List;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.p009vo.JmDictModel;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/model/QueryVO.class */
public class QueryVO implements Serializable, Comparable<QueryVO> {
    private static final long serialVersionUID = 1595756015382100119L;
    private String title;
    private String name;
    private String dbCode;
    private String dbText;
    private Boolean duplicate;
    private String type;
    private String realType;
    private Integer mode;
    private String defaultValue;
    private Boolean paramSearch;
    private List<JmDictModel> dictList;
    private Integer sort;
    private String format;
    private String dictCode;
    private String loadTree;
    private String loadTreeByValue;
    private Boolean required = false;

    public void setTitle(String title) {
        this.title = title;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setDbCode(String dbCode) {
        this.dbCode = dbCode;
    }

    public void setDbText(String dbText) {
        this.dbText = dbText;
    }

    public void setDuplicate(Boolean duplicate) {
        this.duplicate = duplicate;
    }

    public void setType(String type) {
        this.type = type;
    }

    public void setMode(Integer mode) {
        this.mode = mode;
    }

    public void setDefaultValue(String defaultValue) {
        this.defaultValue = defaultValue;
    }

    public void setParamSearch(Boolean paramSearch) {
        this.paramSearch = paramSearch;
    }

    public void setDictList(List<JmDictModel> dictList) {
        this.dictList = dictList;
    }

    public void setFormat(String format) {
        this.format = format;
    }

    public void setDictCode(String dictCode) {
        this.dictCode = dictCode;
    }

    public void setLoadTree(String loadTree) {
        this.loadTree = loadTree;
    }

    public void setLoadTreeByValue(String loadTreeByValue) {
        this.loadTreeByValue = loadTreeByValue;
    }

    public void setRequired(Boolean required) {
        this.required = required;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof QueryVO)) {
            return false;
        }
        QueryVO queryVO = (QueryVO) o;
        if (!queryVO.canEqual(this)) {
            return false;
        }
        Boolean duplicate = getDuplicate();
        Boolean duplicate2 = queryVO.getDuplicate();
        if (duplicate == null) {
            if (duplicate2 != null) {
                return false;
            }
        } else if (!duplicate.equals(duplicate2)) {
            return false;
        }
        Integer mode = getMode();
        Integer mode2 = queryVO.getMode();
        if (mode == null) {
            if (mode2 != null) {
                return false;
            }
        } else if (!mode.equals(mode2)) {
            return false;
        }
        Boolean paramSearch = getParamSearch();
        Boolean paramSearch2 = queryVO.getParamSearch();
        if (paramSearch == null) {
            if (paramSearch2 != null) {
                return false;
            }
        } else if (!paramSearch.equals(paramSearch2)) {
            return false;
        }
        Integer sort = getSort();
        Integer sort2 = queryVO.getSort();
        if (sort == null) {
            if (sort2 != null) {
                return false;
            }
        } else if (!sort.equals(sort2)) {
            return false;
        }
        Boolean required = getRequired();
        Boolean required2 = queryVO.getRequired();
        if (required == null) {
            if (required2 != null) {
                return false;
            }
        } else if (!required.equals(required2)) {
            return false;
        }
        String title = getTitle();
        String title2 = queryVO.getTitle();
        if (title == null) {
            if (title2 != null) {
                return false;
            }
        } else if (!title.equals(title2)) {
            return false;
        }
        String name = getName();
        String name2 = queryVO.getName();
        if (name == null) {
            if (name2 != null) {
                return false;
            }
        } else if (!name.equals(name2)) {
            return false;
        }
        String dbCode = getDbCode();
        String dbCode2 = queryVO.getDbCode();
        if (dbCode == null) {
            if (dbCode2 != null) {
                return false;
            }
        } else if (!dbCode.equals(dbCode2)) {
            return false;
        }
        String dbText = getDbText();
        String dbText2 = queryVO.getDbText();
        if (dbText == null) {
            if (dbText2 != null) {
                return false;
            }
        } else if (!dbText.equals(dbText2)) {
            return false;
        }
        String type = getType();
        String type2 = queryVO.getType();
        if (type == null) {
            if (type2 != null) {
                return false;
            }
        } else if (!type.equals(type2)) {
            return false;
        }
        String realType = getRealType();
        String realType2 = queryVO.getRealType();
        if (realType == null) {
            if (realType2 != null) {
                return false;
            }
        } else if (!realType.equals(realType2)) {
            return false;
        }
        String defaultValue = getDefaultValue();
        String defaultValue2 = queryVO.getDefaultValue();
        if (defaultValue == null) {
            if (defaultValue2 != null) {
                return false;
            }
        } else if (!defaultValue.equals(defaultValue2)) {
            return false;
        }
        List<JmDictModel> dictList = getDictList();
        List<JmDictModel> dictList2 = queryVO.getDictList();
        if (dictList == null) {
            if (dictList2 != null) {
                return false;
            }
        } else if (!dictList.equals(dictList2)) {
            return false;
        }
        String format = getFormat();
        String format2 = queryVO.getFormat();
        if (format == null) {
            if (format2 != null) {
                return false;
            }
        } else if (!format.equals(format2)) {
            return false;
        }
        String dictCode = getDictCode();
        String dictCode2 = queryVO.getDictCode();
        if (dictCode == null) {
            if (dictCode2 != null) {
                return false;
            }
        } else if (!dictCode.equals(dictCode2)) {
            return false;
        }
        String loadTree = getLoadTree();
        String loadTree2 = queryVO.getLoadTree();
        if (loadTree == null) {
            if (loadTree2 != null) {
                return false;
            }
        } else if (!loadTree.equals(loadTree2)) {
            return false;
        }
        String loadTreeByValue = getLoadTreeByValue();
        String loadTreeByValue2 = queryVO.getLoadTreeByValue();
        return loadTreeByValue == null ? loadTreeByValue2 == null : loadTreeByValue.equals(loadTreeByValue2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof QueryVO;
    }

    public int hashCode() {
        Boolean duplicate = getDuplicate();
        int hashCode = (1 * 59) + (duplicate == null ? 43 : duplicate.hashCode());
        Integer mode = getMode();
        int hashCode2 = (hashCode * 59) + (mode == null ? 43 : mode.hashCode());
        Boolean paramSearch = getParamSearch();
        int hashCode3 = (hashCode2 * 59) + (paramSearch == null ? 43 : paramSearch.hashCode());
        Integer sort = getSort();
        int hashCode4 = (hashCode3 * 59) + (sort == null ? 43 : sort.hashCode());
        Boolean required = getRequired();
        int hashCode5 = (hashCode4 * 59) + (required == null ? 43 : required.hashCode());
        String title = getTitle();
        int hashCode6 = (hashCode5 * 59) + (title == null ? 43 : title.hashCode());
        String name = getName();
        int hashCode7 = (hashCode6 * 59) + (name == null ? 43 : name.hashCode());
        String dbCode = getDbCode();
        int hashCode8 = (hashCode7 * 59) + (dbCode == null ? 43 : dbCode.hashCode());
        String dbText = getDbText();
        int hashCode9 = (hashCode8 * 59) + (dbText == null ? 43 : dbText.hashCode());
        String type = getType();
        int hashCode10 = (hashCode9 * 59) + (type == null ? 43 : type.hashCode());
        String realType = getRealType();
        int hashCode11 = (hashCode10 * 59) + (realType == null ? 43 : realType.hashCode());
        String defaultValue = getDefaultValue();
        int hashCode12 = (hashCode11 * 59) + (defaultValue == null ? 43 : defaultValue.hashCode());
        List<JmDictModel> dictList = getDictList();
        int hashCode13 = (hashCode12 * 59) + (dictList == null ? 43 : dictList.hashCode());
        String format = getFormat();
        int hashCode14 = (hashCode13 * 59) + (format == null ? 43 : format.hashCode());
        String dictCode = getDictCode();
        int hashCode15 = (hashCode14 * 59) + (dictCode == null ? 43 : dictCode.hashCode());
        String loadTree = getLoadTree();
        int hashCode16 = (hashCode15 * 59) + (loadTree == null ? 43 : loadTree.hashCode());
        String loadTreeByValue = getLoadTreeByValue();
        return (hashCode16 * 59) + (loadTreeByValue == null ? 43 : loadTreeByValue.hashCode());
    }

    public String toString() {
        return "QueryVO(title=" + getTitle() + ", name=" + getName() + ", dbCode=" + getDbCode() + ", dbText=" + getDbText() + ", duplicate=" + getDuplicate() + ", type=" + getType() + ", realType=" + getRealType() + ", mode=" + getMode() + ", defaultValue=" + getDefaultValue() + ", paramSearch=" + getParamSearch() + ", dictList=" + getDictList() + ", sort=" + getSort() + ", format=" + getFormat() + ", dictCode=" + getDictCode() + ", loadTree=" + getLoadTree() + ", loadTreeByValue=" + getLoadTreeByValue() + ", required=" + getRequired() + JmConst.RIGHT_BRACKET;
    }

    public String getTitle() {
        return this.title;
    }

    public String getName() {
        return this.name;
    }

    public String getDbCode() {
        return this.dbCode;
    }

    public String getDbText() {
        return this.dbText;
    }

    public Boolean getDuplicate() {
        return this.duplicate;
    }

    public String getType() {
        return this.type;
    }

    public String getRealType() {
        return this.realType;
    }

    public Integer getMode() {
        return this.mode;
    }

    public String getDefaultValue() {
        return this.defaultValue;
    }

    public Boolean getParamSearch() {
        return this.paramSearch;
    }

    public List<JmDictModel> getDictList() {
        return this.dictList;
    }

    public Integer getSort() {
        return this.sort;
    }

    public String getFormat() {
        return this.format;
    }

    public String getDictCode() {
        return this.dictCode;
    }

    public String getLoadTree() {
        return this.loadTree;
    }

    public String getLoadTreeByValue() {
        return this.loadTreeByValue;
    }

    public Boolean getRequired() {
        return this.required;
    }

    public void setSort(Integer num) {
        if (num == null) {
            this.sort = 999;
        } else {
            this.sort = num;
        }
    }

    public void setRealType(String realType) {
        this.realType = realType;
        if (JmConst.CELL_FORMAT_TIME.equals(realType)) {
            this.type = realType;
        }
    }

    public QueryVO() {
    }

    public QueryVO(String name, String title, String type, Integer mode, String dbCode, String dbText) {
        this.name = name;
        if (title == null || JmConst.STRING_EMPTY.equals(title)) {
            this.title = name;
        } else {
            this.title = title;
        }
        this.type = type;
        this.mode = mode;
        this.dbCode = dbCode;
        this.dbText = dbText;
        this.paramSearch = false;
    }

    @Override // java.lang.Comparable
    public int compareTo(QueryVO o) {
        return this.sort.intValue() - o.getSort().intValue();
    }
}
