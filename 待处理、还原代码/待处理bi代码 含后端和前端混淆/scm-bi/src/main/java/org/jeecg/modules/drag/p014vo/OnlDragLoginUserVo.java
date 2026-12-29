package org.jeecg.modules.drag.p014vo;

import java.io.Serializable;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.drag.p003a.DataBaseConstant;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.springframework.util.CollectionUtils;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/vo/OnlDragLoginUserVo.class */
public class OnlDragLoginUserVo implements Serializable {
    private static final long serialVersionUID = 1;
    private String username;
    private String departId;
    private String orgCode;
    private List<String> aggregationDictFields;

    public void setUsername(String username) {
        this.username = username;
    }

    public void setDepartId(String departId) {
        this.departId = departId;
    }

    public void setOrgCode(String orgCode) {
        this.orgCode = orgCode;
    }

    public void setAggregationDictFields(List<String> aggregationDictFields) {
        this.aggregationDictFields = aggregationDictFields;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof OnlDragLoginUserVo)) {
            return false;
        }
        OnlDragLoginUserVo onlDragLoginUserVo = (OnlDragLoginUserVo) o;
        if (!onlDragLoginUserVo.canEqual(this)) {
            return false;
        }
        String username = getUsername();
        String username2 = onlDragLoginUserVo.getUsername();
        if (username == null) {
            if (username2 != null) {
                return false;
            }
        } else if (!username.equals(username2)) {
            return false;
        }
        String departId = getDepartId();
        String departId2 = onlDragLoginUserVo.getDepartId();
        if (departId == null) {
            if (departId2 != null) {
                return false;
            }
        } else if (!departId.equals(departId2)) {
            return false;
        }
        String orgCode = getOrgCode();
        String orgCode2 = onlDragLoginUserVo.getOrgCode();
        if (orgCode == null) {
            if (orgCode2 != null) {
                return false;
            }
        } else if (!orgCode.equals(orgCode2)) {
            return false;
        }
        List<String> aggregationDictFields = getAggregationDictFields();
        List<String> aggregationDictFields2 = onlDragLoginUserVo.getAggregationDictFields();
        return aggregationDictFields == null ? aggregationDictFields2 == null : aggregationDictFields.equals(aggregationDictFields2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof OnlDragLoginUserVo;
    }

    public int hashCode() {
        String username = getUsername();
        int hashCode = (1 * 59) + (username == null ? 43 : username.hashCode());
        String departId = getDepartId();
        int hashCode2 = (hashCode * 59) + (departId == null ? 43 : departId.hashCode());
        String orgCode = getOrgCode();
        int hashCode3 = (hashCode2 * 59) + (orgCode == null ? 43 : orgCode.hashCode());
        List<String> aggregationDictFields = getAggregationDictFields();
        return (hashCode3 * 59) + (aggregationDictFields == null ? 43 : aggregationDictFields.hashCode());
    }

    public String toString() {
        return "OnlDragLoginUserVo(username=" + getUsername() + ", departId=" + getDepartId() + ", orgCode=" + getOrgCode() + ", aggregationDictFields=" + getAggregationDictFields() + ")";
    }

    public String getUsername() {
        return this.username;
    }

    public String getDepartId() {
        return this.departId;
    }

    public String getOrgCode() {
        return this.orgCode;
    }

    public List<String> getAggregationDictFields() {
        return this.aggregationDictFields;
    }

    public OnlDragLoginUserVo(Map<String, Object> userInfo) {
        if (!CollectionUtils.isEmpty(userInfo)) {
            this.username = OkConvertUtils.trimObjectOrDefault(userInfo.get(DataBaseConstant.SYSUSERCODE), (String) null);
            this.orgCode = OkConvertUtils.trimObjectOrDefault(userInfo.get(DataBaseConstant.SYSORGCODE), (String) null);
        }
    }
}
