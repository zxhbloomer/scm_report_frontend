package org.jeecg.modules.drag.p014vo;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/vo/TreeModel.class */
public class TreeModel {
    private String title;
    private String value;
    private String pid;

    /* renamed from: id */
    private String f406id;
    private Integer izLeaf;

    public TreeModel(String id, String pid, String value, String title) {
        this.title = title;
        this.value = value;
        this.pid = pid;
        this.f406id = id;
    }

    public TreeModel(String id, String pid, String value, String title, Integer izLeaf) {
        this.title = title;
        this.value = value;
        this.pid = pid;
        this.f406id = id;
        this.izLeaf = izLeaf;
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
        return this.f406id;
    }

    public void setId(String id) {
        this.f406id = id;
    }

    public Integer getIzLeaf() {
        return this.izLeaf;
    }

    public void setIzLeaf(Integer izLeaf) {
        this.izLeaf = izLeaf;
    }
}
