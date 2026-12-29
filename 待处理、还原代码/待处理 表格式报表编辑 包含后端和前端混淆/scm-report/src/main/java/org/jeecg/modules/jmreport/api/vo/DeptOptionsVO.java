package org.jeecg.modules.jmreport.api.vo;

import java.util.List;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: DeptOptionsVO.java */
/* renamed from: org.jeecg.modules.jmreport.api.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/api/a/a.class */
public class DeptOptionsVO {

    /* renamed from: a */
    String id;

    /* renamed from: b */
    String departName;

    /* renamed from: c */
    String parentId;

    /* renamed from: d */
    int izLeaf;

    /* renamed from: e */
    List<DeptOptionsVO> f5e;

    public void setId(String id) {
        this.id = id;
    }

    public void setDepartName(String departName) {
        this.departName = departName;
    }

    public void setParentId(String parentId) {
        this.parentId = parentId;
    }

    public void setIzLeaf(int izLeaf) {
        this.izLeaf = izLeaf;
    }

    public void setChildren(List<DeptOptionsVO> children) {
        this.f5e = children;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof DeptOptionsVO)) {
            return false;
        }
        DeptOptionsVO deptOptionsVO = (DeptOptionsVO) o;
        if (!deptOptionsVO.m0a(this) || getIzLeaf() != deptOptionsVO.getIzLeaf()) {
            return false;
        }
        String id = getId();
        String id2 = deptOptionsVO.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String departName = getDepartName();
        String departName2 = deptOptionsVO.getDepartName();
        if (departName == null) {
            if (departName2 != null) {
                return false;
            }
        } else if (!departName.equals(departName2)) {
            return false;
        }
        String parentId = getParentId();
        String parentId2 = deptOptionsVO.getParentId();
        if (parentId == null) {
            if (parentId2 != null) {
                return false;
            }
        } else if (!parentId.equals(parentId2)) {
            return false;
        }
        List<DeptOptionsVO> children = getChildren();
        List<DeptOptionsVO> children2 = deptOptionsVO.getChildren();
        return children == null ? children2 == null : children.equals(children2);
    }

    /* renamed from: a */
    protected boolean m0a(Object obj) {
        return obj instanceof DeptOptionsVO;
    }

    public int hashCode() {
        int izLeaf = (1 * 59) + getIzLeaf();
        String id = getId();
        int hashCode = (izLeaf * 59) + (id == null ? 43 : id.hashCode());
        String departName = getDepartName();
        int hashCode2 = (hashCode * 59) + (departName == null ? 43 : departName.hashCode());
        String parentId = getParentId();
        int hashCode3 = (hashCode2 * 59) + (parentId == null ? 43 : parentId.hashCode());
        List<DeptOptionsVO> children = getChildren();
        return (hashCode3 * 59) + (children == null ? 43 : children.hashCode());
    }

    public String toString() {
        return "DeptOptionsVO(id=" + getId() + ", departName=" + getDepartName() + ", parentId=" + getParentId() + ", izLeaf=" + getIzLeaf() + ", children=" + getChildren() + JmConst.RIGHT_BRACKET;
    }

    public String getId() {
        return this.id;
    }

    public String getDepartName() {
        return this.departName;
    }

    public String getParentId() {
        return this.parentId;
    }

    public int getIzLeaf() {
        return this.izLeaf;
    }

    public List<DeptOptionsVO> getChildren() {
        return this.f5e;
    }
}
