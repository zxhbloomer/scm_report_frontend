package org.jeecg.modules.jmreport.api.vo;

import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: RoleOptionsVO.java */
/* renamed from: org.jeecg.modules.jmreport.api.a.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/api/a/c.class */
public class RoleOptionsVO {

    /* renamed from: a */
    String id;

    /* renamed from: b */
    String roleName;

    public void setId(String id) {
        this.id = id;
    }

    public void setRoleName(String roleName) {
        this.roleName = roleName;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof RoleOptionsVO)) {
            return false;
        }
        RoleOptionsVO roleOptionsVO = (RoleOptionsVO) o;
        if (!roleOptionsVO.m2a(this)) {
            return false;
        }
        String id = getId();
        String id2 = roleOptionsVO.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String roleName = getRoleName();
        String roleName2 = roleOptionsVO.getRoleName();
        return roleName == null ? roleName2 == null : roleName.equals(roleName2);
    }

    /* renamed from: a */
    protected boolean m2a(Object obj) {
        return obj instanceof RoleOptionsVO;
    }

    public int hashCode() {
        String id = getId();
        int hashCode = (1 * 59) + (id == null ? 43 : id.hashCode());
        String roleName = getRoleName();
        return (hashCode * 59) + (roleName == null ? 43 : roleName.hashCode());
    }

    public String toString() {
        return "RoleOptionsVO(id=" + getId() + ", roleName=" + getRoleName() + JmConst.RIGHT_BRACKET;
    }

    public String getId() {
        return this.id;
    }

    public String getRoleName() {
        return this.roleName;
    }
}
