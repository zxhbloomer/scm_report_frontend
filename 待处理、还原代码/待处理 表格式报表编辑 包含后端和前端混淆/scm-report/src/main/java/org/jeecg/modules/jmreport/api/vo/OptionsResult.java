package org.jeecg.modules.jmreport.api.vo;

import java.util.List;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: OptionsResult.java */
/* renamed from: org.jeecg.modules.jmreport.api.a.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/api/a/b.class */
public class OptionsResult<T> {

    /* renamed from: a */
    List<T> data;

    /* renamed from: b */
    Integer total;

    public void setData(List<T> data) {
        this.data = data;
    }

    public void setTotal(Integer total) {
        this.total = total;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof OptionsResult)) {
            return false;
        }
        OptionsResult optionsResult = (OptionsResult) o;
        if (!optionsResult.m1a(this)) {
            return false;
        }
        Integer total = getTotal();
        Integer total2 = optionsResult.getTotal();
        if (total == null) {
            if (total2 != null) {
                return false;
            }
        } else if (!total.equals(total2)) {
            return false;
        }
        List<T> data = getData();
        List<T> data2 = optionsResult.getData();
        return data == null ? data2 == null : data.equals(data2);
    }

    /* renamed from: a */
    protected boolean m1a(Object obj) {
        return obj instanceof OptionsResult;
    }

    public int hashCode() {
        Integer total = getTotal();
        int hashCode = (1 * 59) + (total == null ? 43 : total.hashCode());
        List<T> data = getData();
        return (hashCode * 59) + (data == null ? 43 : data.hashCode());
    }

    public String toString() {
        return "OptionsResult(data=" + getData() + ", total=" + getTotal() + JmConst.RIGHT_BRACKET;
    }

    public List<T> getData() {
        return this.data;
    }

    public Integer getTotal() {
        return this.total;
    }
}
