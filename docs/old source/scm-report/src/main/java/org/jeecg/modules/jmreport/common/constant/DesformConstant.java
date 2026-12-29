package org.jeecg.modules.jmreport.common.constant;

import java.util.regex.Pattern;

/* compiled from: DesformConstant.java */
/* renamed from: org.jeecg.modules.jmreport.common.constant.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/constant/b.class */
public interface DesformConstant {

    /* renamed from: a */
    public static final String DESFORM_API_V2_DATA = "/desform/api/v2/data/${desformId}/queryById?id=${id}&token=${token}";

    /* renamed from: b */
    public static final String DESFORM_API_DATA = "/desform/api/data/${desformCode}/queryById?id=${id}&token=${token}";

    /* renamed from: c */
    public static final String DESFORM_API_FIELDS = "/desform/api/fields/";

    /* renamed from: d */
    public static final String DESFORM_QUERY_BY_ID_OR_CODE_ID = "/desform/queryByIdOrCode?id=";

    /* renamed from: e */
    public static final String DESFORM_QUERY_BY_ID_OR_CODE_DESFORM_CODE = "/desform/queryByIdOrCode?desformCode=";

    /* renamed from: f */
    public static final String DESFORM_QUERY_BY_CODE_DESFORM_CODE = "/desform/queryByCode?desformCode=";

    /* renamed from: g */
    public static final String DESFORM_EDIT = "/desform/edit";

    /* renamed from: i */
    public static final String DESFORM_CODE = "desformCode";

    /* renamed from: j */
    public static final String SUB_TABLE = "?subTable=";

    /* renamed from: k */
    public static final String SUCCESS = "success";

    /* renamed from: l */
    public static final String RESULT = "result";

    /* renamed from: m */
    public static final String ID = "id";

    /* renamed from: n */
    public static final String CODE = "code";

    /* renamed from: o */
    public static final String DESFORM_NAME = "desformName";

    /* renamed from: p */
    public static final String DESFORM_DESIGN_JSON = "desformDesignJson";

    /* renamed from: q */
    public static final String CONFIG = "config";

    /* renamed from: r */
    public static final String UPDATE_COUNT = "updateCount";

    /* renamed from: s */
    public static final String ALLOW_JM_REPORT = "allowJmReport";

    /* renamed from: t */
    public static final String JM_REPORT_URL = "jmReportURL";

    /* renamed from: u */
    public static final String DESFORM_API_V2_DATA2 = "/desform/api/v2/data/${mainId}/${subCode}/queryById?id=${id}";

    /* renamed from: v */
    public static final String FIELDS = "fields";

    /* renamed from: w */
    public static final String CHILDREN = "children";

    /* renamed from: x */
    public static final String NAME = "name";

    /* renamed from: y */
    public static final String MODEL = "model";

    /* renamed from: z */
    public static final String OPTIONS = "options";

    /* renamed from: A */
    public static final String SOURCE_CODE = "sourceCode";

    /* renamed from: B */
    public static final String TYPE = "type";

    /* renamed from: C */
    public static final String SHOW_MODE = "showMode";

    /* renamed from: D */
    public static final String SUB_TABLE_DESIGN = "sub-table-design";

    /* renamed from: E */
    public static final String LINK_RECORD = "link-record";

    /* renamed from: F */
    public static final String MANY = "many";

    /* renamed from: P */
    public static final String GEN = "gen_";

    /* renamed from: R */
    public static final String HAND_SIGN = "hand-sign";

    /* renamed from: S */
    public static final String IMGUPLOAD = "imgupload";

    /* renamed from: h */
    public static final int[] INTS_ONE_THREE = {0, 3};

    /* renamed from: G */
    public static final Integer INT_120 = 120;

    /* renamed from: H */
    public static final Integer INT_57 = 57;

    /* renamed from: I */
    public static final Integer INT_40 = 40;

    /* renamed from: J */
    public static final Integer INT_0 = 0;

    /* renamed from: K */
    public static final Integer INT_1 = 1;

    /* renamed from: L */
    public static final Integer INT_2 = 2;

    /* renamed from: M */
    public static final Integer INT_3 = 3;

    /* renamed from: N */
    public static final Integer INT_4 = 4;

    /* renamed from: O */
    public static final Integer INT_5 = 5;

    /* renamed from: Q */
    public static final Pattern PATTERN_COMPLIE = Pattern.compile("/desform/api/data/[^/]+/queryById");
}
