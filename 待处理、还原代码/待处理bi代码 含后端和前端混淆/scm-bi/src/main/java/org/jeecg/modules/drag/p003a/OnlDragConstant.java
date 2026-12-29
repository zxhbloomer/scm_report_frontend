package org.jeecg.modules.drag.p003a;

import java.text.SimpleDateFormat;
import java.util.regex.Pattern;

/* compiled from: OnlDragConstant.java */
/* renamed from: org.jeecg.modules.drag.a.d */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/a/d.class */
public interface OnlDragConstant {

    /* renamed from: a */
    public static final String DATA = "data";

    /* renamed from: b */
    public static final String PATH = "/drag/page/view/%s";

    /* renamed from: c */
    public static final String X_ACCESS_TOKEN = "X-Access-Token";

    /* renamed from: d */
    public static final String TOKEN = "token";

    /* renamed from: e */
    public static final String DOMAIN_URL = "domainURL";

    /* renamed from: f */
    public static final String SIGNATURE_SECRET = "signatureSecret";

    /* renamed from: g */
    public static final String DATA_SOURCE_SAFE = "dataSourceSafe";

    /* renamed from: h */
    public static final String JSON = "json";

    /* renamed from: i */
    public static final String API = "api";

    /* renamed from: j */
    public static final String SQL = "sql";

    /* renamed from: k */
    public static final String FILES = "FILES";

    /* renamed from: l */
    public static final String SINGLE_FILE = "singleFile";

    /* renamed from: m */
    public static final boolean BOOLEAN_TRUE = true;

    /* renamed from: n */
    public static final int f106n = 100;

    /* renamed from: o */
    public static final int f107o = 50000;

    /* renamed from: p */
    public static final int f108p = 5000;

    /* renamed from: q */
    public static final int f109q = 1000;

    /* renamed from: r */
    public static final int f110r = 1000;

    /* renamed from: s */
    public static final int f111s = 1;

    /* renamed from: t */
    public static final String f112t = ";";

    /* renamed from: u */
    public static final String f113u = "?";

    /* renamed from: v */
    public static final String f114v = "";

    /* renamed from: w */
    public static final String f115w = "/";

    /* renamed from: x */
    public static final String UNDEFINED = "undefined";

    /* renamed from: y */
    public static final String BAD_SQL_GRAMMAR = "bad SQL grammar";

    /* renamed from: z */
    public static final String TOKEN1 = "token";

    /* renamed from: A */
    public static final String f119A = "X-Access-Token";

    /* renamed from: B */
    public static final String f120B = "X-Tenant-Id";

    /* renamed from: C */
    public static final String TENANT_ID = "tenantId";

    /* renamed from: D */
    public static final String f122D = "'";

    /* renamed from: E */
    public static final String GET = "get";

    /* renamed from: F */
    public static final String f124F = "domainURL";

    /* renamed from: G */
    public static final String f125G = "sys_base_path";

    /* renamed from: H */
    public static final String f126H = "api_base_path";

    /* renamed from: I */
    public static final String f127I = "http";

    /* renamed from: J */
    public static final String f128J = ";";

    /* renamed from: K */
    public static final String f129K = "#";

    /* renamed from: L */
    public static final String f130L = "MAP:DATA:KEY";

    /* renamed from: M */
    public static final String URL = "https://geo.datav.aliyun.com/areas_v3/bound/geojson?code={}{}";

    /* renamed from: N */
    public static final String DRAG = "drag";

    /* renamed from: O */
    public static final String DRAG_ERROR_DBCONN_S = "drag:error:dbconn:%s";

    /* renamed from: P */
    public static final int f134P = 3;

    /* renamed from: Q */
    public static final String JIMU_REPORT = "@JimuReport";

    /* renamed from: R */
    public static final String f136R = "allowLoadLocalInfile";

    /* renamed from: S */
    public static final String f137S = "1";

    /* renamed from: T */
    public static final String f138T = "0";

    /* renamed from: U */
    public static final String f139U = "record_count";

    /* renamed from: V */
    public static final String f140V = "0";

    /* renamed from: W */
    public static final String SUM = "sum";

    /* renamed from: X */
    public static final String MAX = "max";

    /* renamed from: Y */
    public static final String MIN = "min";

    /* renamed from: Z */
    public static final String COUNT = "count";

    /* renamed from: aa */
    public static final String AVG = "avg";

    /* renamed from: ac */
    public static final String f147ac = "JBubble";

    /* renamed from: ae */
    public static final String f149ae = "online";

    /* renamed from: af */
    public static final String DESIGN = "design";

    /* renamed from: ag */
    public static final String f151ag = "DESC";

    /* renamed from: ah */
    public static final String f152ah = "ASC";

    /* renamed from: ai */
    public static final String f153ai = "$";

    /* renamed from: aj */
    public static final String f154aj = "calcVal";

    /* renamed from: ak */
    public static final String f155ak = "formula";

    /* renamed from: am */
    public static final String NUMBER_2 = "2";

    /* renamed from: an */
    public static final String f158an = "del_flag";

    /* renamed from: ap */
    public static final String f160ap = "create_time";

    /* renamed from: aq */
    public static final String f161aq = "%Y";

    /* renamed from: ar */
    public static final String f162ar = "%Y-%m";

    /* renamed from: as */
    public static final String f163as = "%Y-%m-%d";

    /* renamed from: at */
    public static final String f164at = "%Y-%m-%d %h";

    /* renamed from: au */
    public static final String f165au = "%Y-%m-%d %h:%i";

    /* renamed from: av */
    public static final String f166av = "_dictVal";

    /* renamed from: aw */
    public static final String f167aw = "default";

    /* renamed from: ax */
    public static final String f168ax = "bigScreen";

    /* renamed from: ay */
    public static final String f169ay = "副本";

    /* renamed from: aA */
    public static final String f171aA = "drag:cache:page";

    /* renamed from: aB */
    public static final String f172aB = "lowAppId";

    /* renamed from: aC */
    public static final String f173aC = "tenant_id";

    /* renamed from: aD */
    public static final String f174aD = "X-Low-App-ID";

    /* renamed from: aE */
    public static final String f175aE = "heartcheck";

    /* renamed from: aF */
    public static final String f176aF = "CONVERT";

    /* renamed from: aG */
    public static final String f177aG = "left";

    /* renamed from: aH */
    public static final String f178aH = "inner";

    /* renamed from: aI */
    public static final String f179aI = "all";

    /* renamed from: al */
    public static final String[] f156al = {"area-linkage", "pca"};

    /* renamed from: ao */
    public static final Integer f159ao = 0;

    /* renamed from: ad */
    public static final String f148ad = "JPivotTable";

    /* renamed from: ab */
    public static final String f146ab = "DoubleLineBar";

    /* renamed from: az */
    public static final String[] f170az = {f148ad, f146ab};

    /* renamed from: aJ */
    public static final String[] f180aJ = {"radio", "select"};

    /* renamed from: aK */
    public static final Pattern f181aK = Pattern.compile("\\$(.*?)\\$");

    /* renamed from: aL */
    public static final SimpleDateFormat f182aL = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

    /* renamed from: aM */
    public static final ThreadLocal<SimpleDateFormat> f183aM = new ThreadLocal<SimpleDateFormat>() { // from class: org.jeecg.modules.drag.a.d.1
        void AnonymousClass1() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy-MM-dd");
        }
    };

    /* renamed from: aN */
    public static final ThreadLocal<SimpleDateFormat> f184aN = new ThreadLocal<SimpleDateFormat>() { // from class: org.jeecg.modules.drag.a.d.2
        void AnonymousClass2() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        }
    };

    /* compiled from: OnlDragConstant.java */
    /* renamed from: org.jeecg.modules.drag.a.d$1 */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/a/d$1.class */
    static class AnonymousClass1 extends ThreadLocal<SimpleDateFormat> {
        AnonymousClass1() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy-MM-dd");
        }
    }

    /* compiled from: OnlDragConstant.java */
    /* renamed from: org.jeecg.modules.drag.a.d$2 */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/a/d$2.class */
    static class AnonymousClass2 extends ThreadLocal<SimpleDateFormat> {
        AnonymousClass2() {
        }

        @Override // java.lang.ThreadLocal
        /* renamed from: a */
        public SimpleDateFormat initialValue() {
            return new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        }
    }
}
