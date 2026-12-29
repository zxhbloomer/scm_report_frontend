package org.jeecg.modules.jmreport.dyndb.query;

import java.io.Serializable;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/query/QueryCondition.class */
public class QueryCondition implements Serializable {

    /* renamed from: a */
    private static final long f758a = 4740166316629191651L;

    /* renamed from: b */
    private String f759b;

    /* renamed from: c */
    private String f760c;

    /* renamed from: d */
    private String f761d;

    /* renamed from: e */
    private String f762e;

    public String getField() {
        return this.f759b;
    }

    public void setField(String field) {
        this.f759b = field;
    }

    public String getType() {
        return this.f760c;
    }

    public void setType(String type) {
        this.f760c = type;
    }

    public String getRule() {
        return this.f761d;
    }

    public void setRule(String rule) {
        this.f761d = rule;
    }

    public String getVal() {
        return this.f762e;
    }

    public void setVal(String val) {
        this.f762e = val;
    }

    public String toString() {
        StringBuffer stringBuffer = new StringBuffer();
        if (this.f759b == null || JmConst.STRING_EMPTY.equals(this.f759b)) {
            return JmConst.STRING_EMPTY;
        }
        stringBuffer.append(this.f759b).append(" ").append(this.f761d).append(" ").append(this.f760c).append(" ").append(this.f762e);
        return stringBuffer.toString();
    }
}
