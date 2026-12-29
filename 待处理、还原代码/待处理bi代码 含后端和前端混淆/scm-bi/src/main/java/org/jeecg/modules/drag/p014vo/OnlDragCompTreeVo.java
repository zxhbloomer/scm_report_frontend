package org.jeecg.modules.drag.p014vo;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.jeecg.modules.drag.entity.OnlDragComp;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/vo/OnlDragCompTreeVo.class */
public class OnlDragCompTreeVo implements Serializable {
    private static final long serialVersionUID = 1;
    private String key;
    private String value;
    private String title;
    private boolean isLeaf;

    /* renamed from: id */
    private String f403id;
    private String compName;
    private String parentId;
    private String compType;
    private String typeId;
    private String compConfig;
    private String icon;
    private String orderNum;
    private String status;
    private String createBy;
    private Date createTime;
    private String updateBy;
    private Date updateTime;
    private List<OnlDragCompTreeVo> children = new ArrayList();

    public OnlDragCompTreeVo(OnlDragComp onlDragComp) {
        this.key = onlDragComp.getId();
        this.value = onlDragComp.getId();
        this.title = onlDragComp.getCompName();
        this.f403id = onlDragComp.getId();
        this.parentId = onlDragComp.getParentId();
        this.compName = onlDragComp.getCompName();
        this.compType = onlDragComp.getCompType();
        this.typeId = onlDragComp.getTypeId();
        this.compConfig = onlDragComp.getCompConfig();
        this.icon = onlDragComp.getIcon();
        this.orderNum = onlDragComp.getOrderNum();
        this.status = onlDragComp.getStatus();
        this.createBy = onlDragComp.getCreateBy();
        this.createTime = onlDragComp.getCreateTime();
        this.updateBy = onlDragComp.getUpdateBy();
        this.updateTime = onlDragComp.getUpdateTime();
    }

    public boolean getIsLeaf() {
        return this.isLeaf;
    }

    public void setIsLeaf(boolean isleaf) {
        this.isLeaf = isleaf;
    }

    public String getKey() {
        return this.key;
    }

    public void setKey(String key) {
        this.key = key;
    }

    public String getValue() {
        return this.value;
    }

    public void setValue(String value) {
        this.value = value;
    }

    public String getTitle() {
        return this.title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getId() {
        return this.f403id;
    }

    public void setId(String id) {
        this.f403id = id;
    }

    public List<OnlDragCompTreeVo> getChildren() {
        return this.children;
    }

    public void setChildren(List<OnlDragCompTreeVo> children) {
        if (children == null) {
            this.isLeaf = true;
        }
        this.children = children;
    }

    public String getParentId() {
        return this.parentId;
    }

    public void setParentId(String parentId) {
        this.parentId = parentId;
    }

    public void setCompName(String compName) {
        this.compName = compName;
    }

    public void setCompType(String compType) {
        this.compType = compType;
    }

    public void setTypeId(String typeId) {
        this.typeId = typeId;
    }

    public void setCompConfig(String compConfig) {
        this.compConfig = compConfig;
    }

    public String getCreateBy() {
        return this.createBy;
    }

    public void setCreateBy(String createBy) {
        this.createBy = createBy;
    }

    public Date getCreateTime() {
        return this.createTime;
    }

    public void setCreateTime(Date createTime) {
        this.createTime = createTime;
    }

    public String getUpdateBy() {
        return this.updateBy;
    }

    public void setUpdateBy(String updateBy) {
        this.updateBy = updateBy;
    }

    public Date getUpdateTime() {
        return this.updateTime;
    }

    public void setUpdateTime(Date updateTime) {
        this.updateTime = updateTime;
    }

    public OnlDragCompTreeVo() {
    }

    public boolean isLeaf() {
        return this.isLeaf;
    }

    public void setLeaf(boolean leaf) {
        this.isLeaf = leaf;
    }

    public String getCompName() {
        return this.compName;
    }

    public String getCompType() {
        return this.compType;
    }

    public String getTypeId() {
        return this.typeId;
    }

    public String getCompConfig() {
        return this.compConfig;
    }

    public String getIcon() {
        return this.icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }

    public String getOrderNum() {
        return this.orderNum;
    }

    public void setOrderNum(String orderNum) {
        this.orderNum = orderNum;
    }

    public String getStatus() {
        return this.status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
