package org.jeecg.modules.drag.p014vo;

import java.io.Serializable;
import java.util.Date;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/vo/DragLogDTO.class */
public class DragLogDTO implements Serializable {
    private static final long serialVersionUID = 8482720462943906924L;
    private String logContent;
    private Integer logType;
    private Integer operateType;
    private OnlDragLoginUserVo loginUser;

    /* renamed from: id */
    private String f400id;
    private String createBy;
    private Date createTime;
    private Long costTime;

    /* renamed from: ip */
    private String f401ip;
    private String requestParam;
    private String requestType;
    private String requestUrl;
    private String method;
    private String username;
    private String userid;
    private Integer tenantId;

    public void setLogContent(String logContent) {
        this.logContent = logContent;
    }

    public void setLogType(Integer logType) {
        this.logType = logType;
    }

    public void setOperateType(Integer operateType) {
        this.operateType = operateType;
    }

    public void setLoginUser(OnlDragLoginUserVo loginUser) {
        this.loginUser = loginUser;
    }

    public void setId(String id) {
        this.f400id = id;
    }

    public void setCreateBy(String createBy) {
        this.createBy = createBy;
    }

    public void setCreateTime(Date createTime) {
        this.createTime = createTime;
    }

    public void setCostTime(Long costTime) {
        this.costTime = costTime;
    }

    public void setIp(String ip) {
        this.f401ip = ip;
    }

    public void setRequestParam(String requestParam) {
        this.requestParam = requestParam;
    }

    public void setRequestType(String requestType) {
        this.requestType = requestType;
    }

    public void setRequestUrl(String requestUrl) {
        this.requestUrl = requestUrl;
    }

    public void setMethod(String method) {
        this.method = method;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setUserid(String userid) {
        this.userid = userid;
    }

    public void setTenantId(Integer tenantId) {
        this.tenantId = tenantId;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof DragLogDTO)) {
            return false;
        }
        DragLogDTO dragLogDTO = (DragLogDTO) o;
        if (!dragLogDTO.canEqual(this)) {
            return false;
        }
        Integer logType = getLogType();
        Integer logType2 = dragLogDTO.getLogType();
        if (logType == null) {
            if (logType2 != null) {
                return false;
            }
        } else if (!logType.equals(logType2)) {
            return false;
        }
        Integer operateType = getOperateType();
        Integer operateType2 = dragLogDTO.getOperateType();
        if (operateType == null) {
            if (operateType2 != null) {
                return false;
            }
        } else if (!operateType.equals(operateType2)) {
            return false;
        }
        Long costTime = getCostTime();
        Long costTime2 = dragLogDTO.getCostTime();
        if (costTime == null) {
            if (costTime2 != null) {
                return false;
            }
        } else if (!costTime.equals(costTime2)) {
            return false;
        }
        Integer tenantId = getTenantId();
        Integer tenantId2 = dragLogDTO.getTenantId();
        if (tenantId == null) {
            if (tenantId2 != null) {
                return false;
            }
        } else if (!tenantId.equals(tenantId2)) {
            return false;
        }
        String logContent = getLogContent();
        String logContent2 = dragLogDTO.getLogContent();
        if (logContent == null) {
            if (logContent2 != null) {
                return false;
            }
        } else if (!logContent.equals(logContent2)) {
            return false;
        }
        OnlDragLoginUserVo loginUser = getLoginUser();
        OnlDragLoginUserVo loginUser2 = dragLogDTO.getLoginUser();
        if (loginUser == null) {
            if (loginUser2 != null) {
                return false;
            }
        } else if (!loginUser.equals(loginUser2)) {
            return false;
        }
        String id = getId();
        String id2 = dragLogDTO.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String createBy = getCreateBy();
        String createBy2 = dragLogDTO.getCreateBy();
        if (createBy == null) {
            if (createBy2 != null) {
                return false;
            }
        } else if (!createBy.equals(createBy2)) {
            return false;
        }
        Date createTime = getCreateTime();
        Date createTime2 = dragLogDTO.getCreateTime();
        if (createTime == null) {
            if (createTime2 != null) {
                return false;
            }
        } else if (!createTime.equals(createTime2)) {
            return false;
        }
        String ip = getIp();
        String ip2 = dragLogDTO.getIp();
        if (ip == null) {
            if (ip2 != null) {
                return false;
            }
        } else if (!ip.equals(ip2)) {
            return false;
        }
        String requestParam = getRequestParam();
        String requestParam2 = dragLogDTO.getRequestParam();
        if (requestParam == null) {
            if (requestParam2 != null) {
                return false;
            }
        } else if (!requestParam.equals(requestParam2)) {
            return false;
        }
        String requestType = getRequestType();
        String requestType2 = dragLogDTO.getRequestType();
        if (requestType == null) {
            if (requestType2 != null) {
                return false;
            }
        } else if (!requestType.equals(requestType2)) {
            return false;
        }
        String requestUrl = getRequestUrl();
        String requestUrl2 = dragLogDTO.getRequestUrl();
        if (requestUrl == null) {
            if (requestUrl2 != null) {
                return false;
            }
        } else if (!requestUrl.equals(requestUrl2)) {
            return false;
        }
        String method = getMethod();
        String method2 = dragLogDTO.getMethod();
        if (method == null) {
            if (method2 != null) {
                return false;
            }
        } else if (!method.equals(method2)) {
            return false;
        }
        String username = getUsername();
        String username2 = dragLogDTO.getUsername();
        if (username == null) {
            if (username2 != null) {
                return false;
            }
        } else if (!username.equals(username2)) {
            return false;
        }
        String userid = getUserid();
        String userid2 = dragLogDTO.getUserid();
        return userid == null ? userid2 == null : userid.equals(userid2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof DragLogDTO;
    }

    public int hashCode() {
        Integer logType = getLogType();
        int hashCode = (1 * 59) + (logType == null ? 43 : logType.hashCode());
        Integer operateType = getOperateType();
        int hashCode2 = (hashCode * 59) + (operateType == null ? 43 : operateType.hashCode());
        Long costTime = getCostTime();
        int hashCode3 = (hashCode2 * 59) + (costTime == null ? 43 : costTime.hashCode());
        Integer tenantId = getTenantId();
        int hashCode4 = (hashCode3 * 59) + (tenantId == null ? 43 : tenantId.hashCode());
        String logContent = getLogContent();
        int hashCode5 = (hashCode4 * 59) + (logContent == null ? 43 : logContent.hashCode());
        OnlDragLoginUserVo loginUser = getLoginUser();
        int hashCode6 = (hashCode5 * 59) + (loginUser == null ? 43 : loginUser.hashCode());
        String id = getId();
        int hashCode7 = (hashCode6 * 59) + (id == null ? 43 : id.hashCode());
        String createBy = getCreateBy();
        int hashCode8 = (hashCode7 * 59) + (createBy == null ? 43 : createBy.hashCode());
        Date createTime = getCreateTime();
        int hashCode9 = (hashCode8 * 59) + (createTime == null ? 43 : createTime.hashCode());
        String ip = getIp();
        int hashCode10 = (hashCode9 * 59) + (ip == null ? 43 : ip.hashCode());
        String requestParam = getRequestParam();
        int hashCode11 = (hashCode10 * 59) + (requestParam == null ? 43 : requestParam.hashCode());
        String requestType = getRequestType();
        int hashCode12 = (hashCode11 * 59) + (requestType == null ? 43 : requestType.hashCode());
        String requestUrl = getRequestUrl();
        int hashCode13 = (hashCode12 * 59) + (requestUrl == null ? 43 : requestUrl.hashCode());
        String method = getMethod();
        int hashCode14 = (hashCode13 * 59) + (method == null ? 43 : method.hashCode());
        String username = getUsername();
        int hashCode15 = (hashCode14 * 59) + (username == null ? 43 : username.hashCode());
        String userid = getUserid();
        return (hashCode15 * 59) + (userid == null ? 43 : userid.hashCode());
    }

    public String toString() {
        return "DragLogDTO(logContent=" + getLogContent() + ", logType=" + getLogType() + ", operateType=" + getOperateType() + ", loginUser=" + getLoginUser() + ", id=" + getId() + ", createBy=" + getCreateBy() + ", createTime=" + getCreateTime() + ", costTime=" + getCostTime() + ", ip=" + getIp() + ", requestParam=" + getRequestParam() + ", requestType=" + getRequestType() + ", requestUrl=" + getRequestUrl() + ", method=" + getMethod() + ", username=" + getUsername() + ", userid=" + getUserid() + ", tenantId=" + getTenantId() + ")";
    }

    public String getLogContent() {
        return this.logContent;
    }

    public Integer getLogType() {
        return this.logType;
    }

    public Integer getOperateType() {
        return this.operateType;
    }

    public OnlDragLoginUserVo getLoginUser() {
        return this.loginUser;
    }

    public String getId() {
        return this.f400id;
    }

    public String getCreateBy() {
        return this.createBy;
    }

    public Date getCreateTime() {
        return this.createTime;
    }

    public Long getCostTime() {
        return this.costTime;
    }

    public String getIp() {
        return this.f401ip;
    }

    public String getRequestParam() {
        return this.requestParam;
    }

    public String getRequestType() {
        return this.requestType;
    }

    public String getRequestUrl() {
        return this.requestUrl;
    }

    public String getMethod() {
        return this.method;
    }

    public String getUsername() {
        return this.username;
    }

    public String getUserid() {
        return this.userid;
    }

    public Integer getTenantId() {
        return this.tenantId;
    }

    public DragLogDTO() {
    }

    public DragLogDTO(String logContent, Integer logType, Integer operatetype) {
        this.logContent = logContent;
        this.logType = logType;
        this.operateType = operatetype;
    }

    public DragLogDTO(String logContent, Integer logType, Integer operatetype, OnlDragLoginUserVo loginUser) {
        this.logContent = logContent;
        this.logType = logType;
        this.operateType = operatetype;
        this.loginUser = loginUser;
    }
}
