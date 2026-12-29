package org.jeecg.modules.drag.p005c;

import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.util.OkConvertUtils;

/* compiled from: DateFormatEnum.java */
/* renamed from: org.jeecg.modules.drag.c.b */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/c/b.class */
public enum EnumC0023b {
    YEAR("1", OnlDragConstant.f161aq),
    MONTH(OnlDragConstant.NUMBER_2, OnlDragConstant.f162ar),
    DAY("3", OnlDragConstant.f163as),
    HOUR("4", "%Y-%m-%d %H"),
    MINUTE("5", "%Y-%m-%d %H:%M");


    /* renamed from: f */
    private String f259f;

    /* renamed from: g */
    private String f260g;

    EnumC0023b(String str, String str2) {
        this.f259f = str;
        this.f260g = str2;
    }

    public String getType() {
        return this.f259f;
    }

    public void setType(String type) {
        this.f259f = type;
    }

    public String getValue() {
        return this.f260g;
    }

    public void setValue(String value) {
        this.f260g = value;
    }

    /* renamed from: b */
    public static EnumC0023b m139b(String str) {
        if (OkConvertUtils.isEmptyObject((Object) str)) {
            return null;
        }
        for (EnumC0023b enumC0023b : values()) {
            if (enumC0023b.getType().equals(str)) {
                return enumC0023b;
            }
        }
        return null;
    }

    /* renamed from: c */
    public static String m140c(String str) {
        if (OkConvertUtils.isEmptyObject((Object) str)) {
            return null;
        }
        for (EnumC0023b enumC0023b : values()) {
            if (enumC0023b.getType().equals(str)) {
                return enumC0023b.getValue();
            }
        }
        return null;
    }
}
