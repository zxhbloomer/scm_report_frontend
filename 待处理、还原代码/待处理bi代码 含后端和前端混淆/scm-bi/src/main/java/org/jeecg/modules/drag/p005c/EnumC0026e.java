package org.jeecg.modules.drag.p005c;

import org.jeecg.modules.drag.p003a.SymbolConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.util.OkConvertUtils;

/* compiled from: FormulaTypeEnum.java */
/* renamed from: org.jeecg.modules.drag.c.e */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/c/e.class */
public enum EnumC0026e {
    SUM("1", OnlDragConstant.SUM),
    MAX(OnlDragConstant.NUMBER_2, OnlDragConstant.MAX),
    MIN("3", OnlDragConstant.MIN),
    AVG("4", OnlDragConstant.AVG),
    COUNT("5", OnlDragConstant.COUNT);


    /* renamed from: f */
    private String f286f;

    /* renamed from: g */
    private String f287g;

    EnumC0026e(String str, String str2) {
        this.f286f = str;
        this.f287g = str2;
    }

    /* renamed from: b */
    public static String m148b(String str) {
        if (OkConvertUtils.isNotEmptyObject((Object) str)) {
            for (EnumC0026e enumC0026e : values()) {
                if (enumC0026e.getValue().equals(str)) {
                    return enumC0026e.getValue() + SymbolConstant.f199k;
                }
            }
            return OnlDragConstant.f114v;
        }
        return OnlDragConstant.f114v;
    }

    public String getType() {
        return this.f286f;
    }

    public void setType(String type) {
        this.f286f = type;
    }

    public String getValue() {
        return this.f287g;
    }

    public void setValue(String value) {
        this.f287g = value;
    }

    /* renamed from: c */
    public static EnumC0026e m149c(String str) {
        if (OkConvertUtils.isEmptyObject((Object) str)) {
            return null;
        }
        for (EnumC0026e enumC0026e : values()) {
            if (enumC0026e.getType().equals(str)) {
                return enumC0026e;
            }
        }
        return null;
    }

    /* renamed from: d */
    public static String m150d(String str) {
        if (OkConvertUtils.isEmptyObject((Object) str)) {
            return null;
        }
        for (EnumC0026e enumC0026e : values()) {
            if (enumC0026e.getType().equals(str)) {
                return enumC0026e.getValue();
            }
        }
        return null;
    }
}
