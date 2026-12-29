package org.jeecg.modules.jmreport.dyndb.query;

import org.jeecg.modules.jmreport.common.util.OkConvertUtils;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/query/MatchTypeEnum.class */
public enum MatchTypeEnum {
    AND("AND"),
    OR("OR");


    /* renamed from: c */
    private String f756c;

    MatchTypeEnum(String value) {
        this.f756c = value;
    }

    public String getValue() {
        return this.f756c;
    }

    /* renamed from: a */
    public static MatchTypeEnum m1365a(Object obj) {
        if (OkConvertUtils.isEmpty(obj)) {
            return null;
        }
        return m1366b(obj.toString());
    }

    /* renamed from: b */
    public static MatchTypeEnum m1366b(String str) {
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        for (MatchTypeEnum matchTypeEnum : values()) {
            if (matchTypeEnum.getValue().toLowerCase().equals(str.toLowerCase())) {
                return matchTypeEnum;
            }
        }
        return null;
    }
}
