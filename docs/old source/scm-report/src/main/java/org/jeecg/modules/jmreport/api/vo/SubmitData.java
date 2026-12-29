package org.jeecg.modules.jmreport.api.vo;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: SubmitData.java */
/* renamed from: org.jeecg.modules.jmreport.api.a.d */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/api/a/d.class */
public class SubmitData {

    /* renamed from: a */
    Map<String, Object> singleData;

    /* renamed from: b */
    List<List<Map<String, Object>>> listData;

    /* renamed from: c */
    Map<String, List<String>> delIds;

    public void setSingleData(Map<String, Object> singleData) {
        this.singleData = singleData;
    }

    public void setListData(List<List<Map<String, Object>>> listData) {
        this.listData = listData;
    }

    public void setDelIds(Map<String, List<String>> delIds) {
        this.delIds = delIds;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof SubmitData)) {
            return false;
        }
        SubmitData submitData = (SubmitData) o;
        if (!submitData.m4a(this)) {
            return false;
        }
        Map<String, Object> singleData = getSingleData();
        Map<String, Object> singleData2 = submitData.getSingleData();
        if (singleData == null) {
            if (singleData2 != null) {
                return false;
            }
        } else if (!singleData.equals(singleData2)) {
            return false;
        }
        List<List<Map<String, Object>>> listData = getListData();
        List<List<Map<String, Object>>> listData2 = submitData.getListData();
        if (listData == null) {
            if (listData2 != null) {
                return false;
            }
        } else if (!listData.equals(listData2)) {
            return false;
        }
        Map<String, List<String>> delIds = getDelIds();
        Map<String, List<String>> delIds2 = submitData.getDelIds();
        return delIds == null ? delIds2 == null : delIds.equals(delIds2);
    }

    /* renamed from: a */
    protected boolean m4a(Object obj) {
        return obj instanceof SubmitData;
    }

    public int hashCode() {
        Map<String, Object> singleData = getSingleData();
        int hashCode = (1 * 59) + (singleData == null ? 43 : singleData.hashCode());
        List<List<Map<String, Object>>> listData = getListData();
        int hashCode2 = (hashCode * 59) + (listData == null ? 43 : listData.hashCode());
        Map<String, List<String>> delIds = getDelIds();
        return (hashCode2 * 59) + (delIds == null ? 43 : delIds.hashCode());
    }

    public String toString() {
        return "SubmitData(singleData=" + getSingleData() + ", listData=" + getListData() + ", delIds=" + getDelIds() + JmConst.RIGHT_BRACKET;
    }

    public SubmitData() {
        this.singleData = new HashMap();
        this.listData = new ArrayList();
        this.delIds = new HashMap();
    }

    public SubmitData(Map<String, Object> map, List<List<Map<String, Object>>> list, Map<String, List<String>> map2) {
        this.singleData = new HashMap();
        this.listData = new ArrayList();
        this.delIds = new HashMap();
        this.listData = list;
        this.singleData = map;
        this.delIds = map2;
    }

    public Map<String, Object> getSingleData() {
        return this.singleData;
    }

    public List<List<Map<String, Object>>> getListData() {
        return this.listData;
    }

    public Map<String, List<String>> getDelIds() {
        return this.delIds;
    }

    /* renamed from: a */
    public void m3a(List<Map<String, Object>> list) {
        if (null == this.listData) {
            this.listData = new ArrayList();
        }
        this.listData.add(list);
    }
}
