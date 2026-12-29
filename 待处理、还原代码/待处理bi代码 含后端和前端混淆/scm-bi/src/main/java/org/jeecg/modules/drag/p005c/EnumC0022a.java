package org.jeecg.modules.drag.p005c;

import org.jeecg.modules.drag.p003a.ConditionTypeConstant;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.jeecg.modules.drag.util.p012a.OnlDragQueryUtils;

/* compiled from: ConditionTypeEnum.java */
/* renamed from: org.jeecg.modules.drag.c.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/c/a.class */
public enum EnumC0022a {
    common_eq(OnlDragQueryUtils.f346l, "$eq"),
    common_ne(OnlDragQueryUtils.f347m, "$ne"),
    common_gt(OnlDragQueryUtils.f349o, "$gt"),
    common_lt(OnlDragQueryUtils.f351q, "$lt"),
    common_gte(OnlDragQueryUtils.f348n, "$gte"),
    common_lte(OnlDragQueryUtils.f350p, "$lte"),
    common_exists_false("IS NULL", "$exists_false"),
    common_exists_true("IS NOT NULL", "$exists_true"),
    common_between("BETWEEN", "between"),
    common_nbetween("NOT BETWEEN", "nbetween"),
    common_in("IN", "$in"),
    common_nin("NOT IN", "$nin"),
    text_like("LIKE", ConditionTypeConstant.LIKE),
    text_like_begin("LIKE", "like_begin"),
    text_like_end("LIKE", "like_end"),
    select_in("IN", "$in"),
    select_nin("NOT IN", "$nin");


    /* renamed from: r */
    private String f251r;

    /* renamed from: s */
    private String f252s;

    EnumC0022a(String str, String str2) {
        this.f251r = str;
        this.f252s = str2;
    }

    public String getValue() {
        return this.f251r;
    }

    public void setValue(String value) {
        this.f251r = value;
    }

    public String getExpression() {
        return this.f252s;
    }

    public void setExpression(String expression) {
        this.f252s = expression;
    }

    /* renamed from: b */
    public static String m135b(String str) {
        if (OkConvertUtils.isEmptyObject((Object) str)) {
            return null;
        }
        for (EnumC0022a enumC0022a : values()) {
            if (enumC0022a.name().equals(str)) {
                return enumC0022a.getValue();
            }
        }
        return null;
    }

    /* renamed from: c */
    public static String m136c(String str) {
        if (OkConvertUtils.isEmptyObject((Object) str)) {
            return null;
        }
        for (EnumC0022a enumC0022a : values()) {
            if (enumC0022a.name().equals(str)) {
                return enumC0022a.getExpression();
            }
        }
        return null;
    }
}
