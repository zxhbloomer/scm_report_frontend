package org.jeecg.modules.jmreport.dyndb.query;

import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.util.QueryUtils;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/query/QueryRuleEnum.class */
public enum QueryRuleEnum {
    GT(QueryUtils.SQL_GREATER_THAN, "gt", "大于"),
    GE(QueryUtils.SQL_GREATER_EQUAL, "ge", "大于等于"),
    LT(QueryUtils.SQL_LESS_THAN, "lt", "小于"),
    LE(QueryUtils.SQL_LESS_EQUAL, "le", "小于等于"),
    EQ("=", "eq", "等于"),
    NE(QueryUtils.SQL_NOT_EQUAL, "ne", "不等于"),
    IN("IN", "in", "包含"),
    LIKE("LIKE", "like", "全模糊"),
    LEFT_LIKE("LEFT_LIKE", "left_like", "左模糊"),
    RIGHT_LIKE("RIGHT_LIKE", "right_like", "右模糊"),
    SQL_RULES("USE_SQL_RULES", "ext", "自定义SQL片段");


    /* renamed from: l */
    private String f774l;

    /* renamed from: m */
    private String f775m;

    /* renamed from: n */
    private String f776n;

    QueryRuleEnum(String value, String condition, String msg) {
        this.f774l = value;
        this.f775m = condition;
        this.f776n = msg;
    }

    public String getValue() {
        return this.f774l;
    }

    public void setValue(String value) {
        this.f774l = value;
    }

    public String getMsg() {
        return this.f776n;
    }

    public void setMsg(String msg) {
        this.f776n = msg;
    }

    public String getCondition() {
        return this.f775m;
    }

    public void setCondition(String condition) {
        this.f775m = condition;
    }

    /* renamed from: b */
    public static QueryRuleEnum m1369b(String str) {
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        for (QueryRuleEnum queryRuleEnum : values()) {
            if (queryRuleEnum.getValue().equals(str) || queryRuleEnum.getCondition().equals(str)) {
                return queryRuleEnum;
            }
        }
        return null;
    }
}
