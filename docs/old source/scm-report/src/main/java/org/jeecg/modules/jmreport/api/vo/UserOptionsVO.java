package org.jeecg.modules.jmreport.api.vo;

import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: UserOptionsVO.java */
/* renamed from: org.jeecg.modules.jmreport.api.a.e */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/api/a/e.class */
public class UserOptionsVO {

    /* renamed from: a */
    String id;

    /* renamed from: b */
    String username;

    /* renamed from: c */
    String realname;

    /* renamed from: d */
    String avatar;

    public void setId(String id) {
        this.id = id;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setRealname(String realname) {
        this.realname = realname;
    }

    public void setAvatar(String avatar) {
        this.avatar = avatar;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof UserOptionsVO)) {
            return false;
        }
        UserOptionsVO userOptionsVO = (UserOptionsVO) o;
        if (!userOptionsVO.m5a(this)) {
            return false;
        }
        String id = getId();
        String id2 = userOptionsVO.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String username = getUsername();
        String username2 = userOptionsVO.getUsername();
        if (username == null) {
            if (username2 != null) {
                return false;
            }
        } else if (!username.equals(username2)) {
            return false;
        }
        String realname = getRealname();
        String realname2 = userOptionsVO.getRealname();
        if (realname == null) {
            if (realname2 != null) {
                return false;
            }
        } else if (!realname.equals(realname2)) {
            return false;
        }
        String avatar = getAvatar();
        String avatar2 = userOptionsVO.getAvatar();
        return avatar == null ? avatar2 == null : avatar.equals(avatar2);
    }

    /* renamed from: a */
    protected boolean m5a(Object obj) {
        return obj instanceof UserOptionsVO;
    }

    public int hashCode() {
        String id = getId();
        int hashCode = (1 * 59) + (id == null ? 43 : id.hashCode());
        String username = getUsername();
        int hashCode2 = (hashCode * 59) + (username == null ? 43 : username.hashCode());
        String realname = getRealname();
        int hashCode3 = (hashCode2 * 59) + (realname == null ? 43 : realname.hashCode());
        String avatar = getAvatar();
        return (hashCode3 * 59) + (avatar == null ? 43 : avatar.hashCode());
    }

    public String toString() {
        return "UserOptionsVO(id=" + getId() + ", username=" + getUsername() + ", realname=" + getRealname() + ", avatar=" + getAvatar() + JmConst.RIGHT_BRACKET;
    }

    public String getId() {
        return this.id;
    }

    public String getUsername() {
        return this.username;
    }

    public String getRealname() {
        return this.realname;
    }

    public String getAvatar() {
        return this.avatar;
    }
}
