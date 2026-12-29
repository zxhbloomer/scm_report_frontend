package org.jeecg.modules.jmreport.automate.model;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/model/JimuReportAutoExportVO.class */
public class JimuReportAutoExportVO implements Serializable {
    private static final long serialVersionUID = -8862850351955821972L;
    String exportLogId;
    String exportType;
    List<String> reportIds;
    List<C0013a> reportParams;
    String receiverEmail;
    private String exportFrom;
    private String fromId;
    private String fromName;
    String batchNo;
    String domain;
    String token;
    String fileSyncPath;
    String fileSyncedPath;

    public void setExportLogId(String exportLogId) {
        this.exportLogId = exportLogId;
    }

    public void setExportType(String exportType) {
        this.exportType = exportType;
    }

    public void setReportIds(List<String> reportIds) {
        this.reportIds = reportIds;
    }

    public void setReportParams(List<C0013a> reportParams) {
        this.reportParams = reportParams;
    }

    public void setReceiverEmail(String receiverEmail) {
        this.receiverEmail = receiverEmail;
    }

    public void setExportFrom(String exportFrom) {
        this.exportFrom = exportFrom;
    }

    public void setFromId(String fromId) {
        this.fromId = fromId;
    }

    public void setFromName(String fromName) {
        this.fromName = fromName;
    }

    public void setBatchNo(String batchNo) {
        this.batchNo = batchNo;
    }

    public void setDomain(String domain) {
        this.domain = domain;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public void setFileSyncPath(String fileSyncPath) {
        this.fileSyncPath = fileSyncPath;
    }

    public void setFileSyncedPath(String fileSyncedPath) {
        this.fileSyncedPath = fileSyncedPath;
    }

    public String toString() {
        return "JimuReportAutoExportVO(exportLogId=" + getExportLogId() + ", exportType=" + getExportType() + ", reportIds=" + getReportIds() + ", reportParams=" + getReportParams() + ", receiverEmail=" + getReceiverEmail() + ", exportFrom=" + getExportFrom() + ", fromId=" + getFromId() + ", fromName=" + getFromName() + ", batchNo=" + getBatchNo() + ", domain=" + getDomain() + ", token=" + getToken() + ", fileSyncPath=" + getFileSyncPath() + ", fileSyncedPath=" + getFileSyncedPath() + JmConst.RIGHT_BRACKET;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof JimuReportAutoExportVO)) {
            return false;
        }
        JimuReportAutoExportVO jimuReportAutoExportVO = (JimuReportAutoExportVO) o;
        if (!jimuReportAutoExportVO.canEqual(this)) {
            return false;
        }
        String exportLogId = getExportLogId();
        String exportLogId2 = jimuReportAutoExportVO.getExportLogId();
        if (exportLogId == null) {
            if (exportLogId2 != null) {
                return false;
            }
        } else if (!exportLogId.equals(exportLogId2)) {
            return false;
        }
        String exportType = getExportType();
        String exportType2 = jimuReportAutoExportVO.getExportType();
        if (exportType == null) {
            if (exportType2 != null) {
                return false;
            }
        } else if (!exportType.equals(exportType2)) {
            return false;
        }
        List<String> reportIds = getReportIds();
        List<String> reportIds2 = jimuReportAutoExportVO.getReportIds();
        if (reportIds == null) {
            if (reportIds2 != null) {
                return false;
            }
        } else if (!reportIds.equals(reportIds2)) {
            return false;
        }
        List<C0013a> reportParams = getReportParams();
        List<C0013a> reportParams2 = jimuReportAutoExportVO.getReportParams();
        if (reportParams == null) {
            if (reportParams2 != null) {
                return false;
            }
        } else if (!reportParams.equals(reportParams2)) {
            return false;
        }
        String receiverEmail = getReceiverEmail();
        String receiverEmail2 = jimuReportAutoExportVO.getReceiverEmail();
        if (receiverEmail == null) {
            if (receiverEmail2 != null) {
                return false;
            }
        } else if (!receiverEmail.equals(receiverEmail2)) {
            return false;
        }
        String exportFrom = getExportFrom();
        String exportFrom2 = jimuReportAutoExportVO.getExportFrom();
        if (exportFrom == null) {
            if (exportFrom2 != null) {
                return false;
            }
        } else if (!exportFrom.equals(exportFrom2)) {
            return false;
        }
        String fromId = getFromId();
        String fromId2 = jimuReportAutoExportVO.getFromId();
        if (fromId == null) {
            if (fromId2 != null) {
                return false;
            }
        } else if (!fromId.equals(fromId2)) {
            return false;
        }
        String fromName = getFromName();
        String fromName2 = jimuReportAutoExportVO.getFromName();
        if (fromName == null) {
            if (fromName2 != null) {
                return false;
            }
        } else if (!fromName.equals(fromName2)) {
            return false;
        }
        String batchNo = getBatchNo();
        String batchNo2 = jimuReportAutoExportVO.getBatchNo();
        if (batchNo == null) {
            if (batchNo2 != null) {
                return false;
            }
        } else if (!batchNo.equals(batchNo2)) {
            return false;
        }
        String domain = getDomain();
        String domain2 = jimuReportAutoExportVO.getDomain();
        if (domain == null) {
            if (domain2 != null) {
                return false;
            }
        } else if (!domain.equals(domain2)) {
            return false;
        }
        String token = getToken();
        String token2 = jimuReportAutoExportVO.getToken();
        if (token == null) {
            if (token2 != null) {
                return false;
            }
        } else if (!token.equals(token2)) {
            return false;
        }
        String fileSyncPath = getFileSyncPath();
        String fileSyncPath2 = jimuReportAutoExportVO.getFileSyncPath();
        if (fileSyncPath == null) {
            if (fileSyncPath2 != null) {
                return false;
            }
        } else if (!fileSyncPath.equals(fileSyncPath2)) {
            return false;
        }
        String fileSyncedPath = getFileSyncedPath();
        String fileSyncedPath2 = jimuReportAutoExportVO.getFileSyncedPath();
        return fileSyncedPath == null ? fileSyncedPath2 == null : fileSyncedPath.equals(fileSyncedPath2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof JimuReportAutoExportVO;
    }

    public int hashCode() {
        String exportLogId = getExportLogId();
        int hashCode = (1 * 59) + (exportLogId == null ? 43 : exportLogId.hashCode());
        String exportType = getExportType();
        int hashCode2 = (hashCode * 59) + (exportType == null ? 43 : exportType.hashCode());
        List<String> reportIds = getReportIds();
        int hashCode3 = (hashCode2 * 59) + (reportIds == null ? 43 : reportIds.hashCode());
        List<C0013a> reportParams = getReportParams();
        int hashCode4 = (hashCode3 * 59) + (reportParams == null ? 43 : reportParams.hashCode());
        String receiverEmail = getReceiverEmail();
        int hashCode5 = (hashCode4 * 59) + (receiverEmail == null ? 43 : receiverEmail.hashCode());
        String exportFrom = getExportFrom();
        int hashCode6 = (hashCode5 * 59) + (exportFrom == null ? 43 : exportFrom.hashCode());
        String fromId = getFromId();
        int hashCode7 = (hashCode6 * 59) + (fromId == null ? 43 : fromId.hashCode());
        String fromName = getFromName();
        int hashCode8 = (hashCode7 * 59) + (fromName == null ? 43 : fromName.hashCode());
        String batchNo = getBatchNo();
        int hashCode9 = (hashCode8 * 59) + (batchNo == null ? 43 : batchNo.hashCode());
        String domain = getDomain();
        int hashCode10 = (hashCode9 * 59) + (domain == null ? 43 : domain.hashCode());
        String token = getToken();
        int hashCode11 = (hashCode10 * 59) + (token == null ? 43 : token.hashCode());
        String fileSyncPath = getFileSyncPath();
        int hashCode12 = (hashCode11 * 59) + (fileSyncPath == null ? 43 : fileSyncPath.hashCode());
        String fileSyncedPath = getFileSyncedPath();
        return (hashCode12 * 59) + (fileSyncedPath == null ? 43 : fileSyncedPath.hashCode());
    }

    public String getExportLogId() {
        return this.exportLogId;
    }

    public String getExportType() {
        return this.exportType;
    }

    public List<String> getReportIds() {
        return this.reportIds;
    }

    public List<C0013a> getReportParams() {
        return this.reportParams;
    }

    public String getReceiverEmail() {
        return this.receiverEmail;
    }

    public String getExportFrom() {
        return this.exportFrom;
    }

    public String getFromId() {
        return this.fromId;
    }

    public String getFromName() {
        return this.fromName;
    }

    public String getBatchNo() {
        return this.batchNo;
    }

    public String getDomain() {
        return this.domain;
    }

    public String getToken() {
        return this.token;
    }

    public String getFileSyncPath() {
        return this.fileSyncPath;
    }

    public String getFileSyncedPath() {
        return this.fileSyncedPath;
    }

    public List<Map<String, Object>> getReportParams4Py() {
        if (OkConvertUtils.isEmpty(this.reportParams)) {
            return new ArrayList();
        }
        return (List) this.reportParams.stream().map(detail -> {
            HashMap hashMap = new HashMap();
            hashMap.put("id", detail.getId());
            hashMap.put("params", detail.getParams());
            hashMap.put("export_type", detail.getExportType());
            return hashMap;
        }).collect(Collectors.toList());
    }

    /* renamed from: org.jeecg.modules.jmreport.automate.model.JimuReportAutoExportVO$a */
    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/model/JimuReportAutoExportVO$a.class */
    public static class C0013a {

        /* renamed from: a */
        String f53a;

        /* renamed from: b */
        Map<String, String> f54b;

        /* renamed from: c */
        String f55c;

        public void setId(String id) {
            this.f53a = id;
        }

        public void setParams(Map<String, String> params) {
            this.f54b = params;
        }

        public void setExportType(String exportType) {
            this.f55c = exportType;
        }

        public boolean equals(Object o) {
            if (o == this) {
                return true;
            }
            if (!(o instanceof C0013a)) {
                return false;
            }
            C0013a c0013a = (C0013a) o;
            if (!c0013a.m54a(this)) {
                return false;
            }
            String id = getId();
            String id2 = c0013a.getId();
            if (id == null) {
                if (id2 != null) {
                    return false;
                }
            } else if (!id.equals(id2)) {
                return false;
            }
            Map<String, String> params = getParams();
            Map<String, String> params2 = c0013a.getParams();
            if (params == null) {
                if (params2 != null) {
                    return false;
                }
            } else if (!params.equals(params2)) {
                return false;
            }
            String exportType = getExportType();
            String exportType2 = c0013a.getExportType();
            return exportType == null ? exportType2 == null : exportType.equals(exportType2);
        }

        /* renamed from: a */
        protected boolean m54a(Object obj) {
            return obj instanceof C0013a;
        }

        public int hashCode() {
            String id = getId();
            int hashCode = (1 * 59) + (id == null ? 43 : id.hashCode());
            Map<String, String> params = getParams();
            int hashCode2 = (hashCode * 59) + (params == null ? 43 : params.hashCode());
            String exportType = getExportType();
            return (hashCode2 * 59) + (exportType == null ? 43 : exportType.hashCode());
        }

        public String toString() {
            return "JimuReportAutoExportVO.ExportReportDetail(id=" + getId() + ", params=" + getParams() + ", exportType=" + getExportType() + JmConst.RIGHT_BRACKET;
        }

        public String getId() {
            return this.f53a;
        }

        public Map<String, String> getParams() {
            return this.f54b;
        }

        public String getExportType() {
            return this.f55c;
        }
    }
}
