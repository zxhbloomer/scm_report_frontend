package org.jeecg.modules.jmreport.desreport.util;

import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: QueryUtils.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.o */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/o.class */
public class QueryUtils {

    /* renamed from: r */
    private static final Logger log = LoggerFactory.getLogger(QueryUtils.class);

    /* renamed from: a */
    public static String EMPTY_STRING = JmConst.STRING_EMPTY;

    /* renamed from: b */
    public static final String SQL_SELECT = "SELECT ";

    /* renamed from: c */
    public static final String SQL_FROM = " FROM ";

    /* renamed from: d */
    public static final String SQL_AND = " AND ";

    /* renamed from: e */
    public static final String SQL_LIKE = " like ";

    /* renamed from: f */
    public static final String SQL_COUNT_STAR = " COUNT(*) ";

    /* renamed from: g */
    public static final String SQL_WHERE_TRUE = " where 1=1  ";

    /* renamed from: h */
    public static final String SQL_WHERE = " where  ";

    /* renamed from: i */
    public static final String SQL_ORDER_BY = " ORDER BY ";

    /* renamed from: j */
    public static final String SQL_ORDER_ASC = "asc";

    /* renamed from: k */
    public static final String SQL_ORDER_DESC = "desc";

    /* renamed from: l */
    public static final String SQL_EQUAL = "=";

    /* renamed from: m */
    public static final String SQL_NOT_EQUAL = "!=";

    /* renamed from: n */
    public static final String SQL_GREATER_EQUAL = ">=";

    /* renamed from: o */
    public static final String SQL_GREATER_THAN = ">";

    /* renamed from: p */
    public static final String SQL_LESS_EQUAL = "<=";

    /* renamed from: q */
    public static final String SQL_LESS_THAN = "<";

    /* renamed from: a */
    public static String toDateSql(String str) {
        return " to_date(" + str + ",'yyyy-MM-dd HH24:mi:ss')";
    }
}
