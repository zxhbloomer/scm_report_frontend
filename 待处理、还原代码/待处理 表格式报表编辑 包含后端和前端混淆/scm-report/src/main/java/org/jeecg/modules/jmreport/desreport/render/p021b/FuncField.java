package org.jeecg.modules.jmreport.desreport.render.p021b;

import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: FuncField.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.render.b.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/b/c.class */
public class FuncField {

    /* renamed from: a */
    private String fieldName;

    /* renamed from: b */
    private String funcName;

    /* renamed from: c */
    private Integer decimalPlaces;

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    public void setFuncName(String funcName) {
        this.funcName = funcName;
    }

    public void setDecimalPlaces(Integer decimalPlaces) {
        this.decimalPlaces = decimalPlaces;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof FuncField)) {
            return false;
        }
        FuncField funcField = (FuncField) o;
        if (!funcField.m781a(this)) {
            return false;
        }
        Integer decimalPlaces = getDecimalPlaces();
        Integer decimalPlaces2 = funcField.getDecimalPlaces();
        if (decimalPlaces == null) {
            if (decimalPlaces2 != null) {
                return false;
            }
        } else if (!decimalPlaces.equals(decimalPlaces2)) {
            return false;
        }
        String fieldName = getFieldName();
        String fieldName2 = funcField.getFieldName();
        if (fieldName == null) {
            if (fieldName2 != null) {
                return false;
            }
        } else if (!fieldName.equals(fieldName2)) {
            return false;
        }
        String funcName = getFuncName();
        String funcName2 = funcField.getFuncName();
        return funcName == null ? funcName2 == null : funcName.equals(funcName2);
    }

    /* renamed from: a */
    protected boolean m781a(Object obj) {
        return obj instanceof FuncField;
    }

    public int hashCode() {
        Integer decimalPlaces = getDecimalPlaces();
        int hashCode = (1 * 59) + (decimalPlaces == null ? 43 : decimalPlaces.hashCode());
        String fieldName = getFieldName();
        int hashCode2 = (hashCode * 59) + (fieldName == null ? 43 : fieldName.hashCode());
        String funcName = getFuncName();
        return (hashCode2 * 59) + (funcName == null ? 43 : funcName.hashCode());
    }

    public String toString() {
        return "FuncField(fieldName=" + getFieldName() + ", funcName=" + getFuncName() + ", decimalPlaces=" + getDecimalPlaces() + JmConst.RIGHT_BRACKET;
    }

    public String getFieldName() {
        return this.fieldName;
    }

    public String getFuncName() {
        return this.funcName;
    }

    public Integer getDecimalPlaces() {
        return this.decimalPlaces;
    }
}
