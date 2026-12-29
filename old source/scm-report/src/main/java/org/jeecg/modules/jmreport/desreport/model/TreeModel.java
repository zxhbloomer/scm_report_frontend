package org.jeecg.modules.jmreport.desreport.model;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/model/TreeModel.class */
public class TreeModel {
    private String title;
    private String value;
    private String pid;

    /* renamed from: id */
    private String f524id;
    private Integer izLeaf;
    private Integer sortNo;

    public TreeModel(String id, String pid, String value, String title) {
        this.title = title;
        this.value = value;
        this.pid = pid;
        this.f524id = id;
    }

    public TreeModel(String id, String pid, String value, String title, Integer izLeaf, Integer sortNo) {
        this.title = title;
        this.value = value;
        this.pid = pid;
        this.f524id = id;
        this.izLeaf = izLeaf;
        this.sortNo = sortNo;
    }

    public TreeModel() {
    }

    public String getTitle() {
        return this.title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getValue() {
        return this.value;
    }

    public void setValue(String value) {
        this.value = value;
    }

    public String getPid() {
        return this.pid;
    }

    public void setPid(String pid) {
        this.pid = pid;
    }

    public String getId() {
        return this.f524id;
    }

    public void setId(String id) {
        this.f524id = id;
    }

    public Integer getIzLeaf() {
        return this.izLeaf;
    }

    public void setIzLeaf(Integer izLeaf) {
        this.izLeaf = izLeaf;
    }

    public Integer getSortNo() {
        return this.sortNo;
    }

    public void setSortNo(Integer sortNo) {
        this.sortNo = sortNo;
    }
}
