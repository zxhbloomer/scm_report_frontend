package org.jeecg.modules.jmreport.desreport.render.p021b;

import com.alibaba.fastjson2.JSONObject;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: EachData.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.render.b.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/b/b.class */
public class EachData {

    /* renamed from: a */
    private String fieldName;

    /* renamed from: b */
    private JSONObject obj;

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    public void setObj(JSONObject obj) {
        this.obj = obj;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof EachData)) {
            return false;
        }
        EachData eachData = (EachData) o;
        if (!eachData.m780a(this)) {
            return false;
        }
        String fieldName = getFieldName();
        String fieldName2 = eachData.getFieldName();
        if (fieldName == null) {
            if (fieldName2 != null) {
                return false;
            }
        } else if (!fieldName.equals(fieldName2)) {
            return false;
        }
        JSONObject obj = getObj();
        JSONObject obj2 = eachData.getObj();
        return obj == null ? obj2 == null : obj.equals(obj2);
    }

    /* renamed from: a */
    protected boolean m780a(Object obj) {
        return obj instanceof EachData;
    }

    public int hashCode() {
        String fieldName = getFieldName();
        int hashCode = (1 * 59) + (fieldName == null ? 43 : fieldName.hashCode());
        JSONObject obj = getObj();
        return (hashCode * 59) + (obj == null ? 43 : obj.hashCode());
    }

    public String toString() {
        return "EachData(fieldName=" + getFieldName() + ", obj=" + getObj() + JmConst.RIGHT_BRACKET;
    }

    public String getFieldName() {
        return this.fieldName;
    }

    public JSONObject getObj() {
        return this.obj;
    }
}
