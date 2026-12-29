package org.jeecg.modules.jmreport.desreport.util;

import java.util.regex.Pattern;

/* compiled from: PatternConst.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.n */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/n.class */
public class PatternConst {

    /* renamed from: a */
    public static final Pattern f668a = Pattern.compile("^\\d+$");

    /* renamed from: b */
    public static final Pattern f669b = Pattern.compile("^[0-9]*$");

    /* renamed from: c */
    public static final Pattern f670c = Pattern.compile("^(\\-|\\+)?\\d+(\\.\\d+(E\\d+)?)?$");

    /* renamed from: d */
    public static final Pattern f671d = Pattern.compile("^(\\-|\\+)?\\d+(\\.\\d+)?%$");

    /* renamed from: e */
    public static final Pattern f672e = Pattern.compile("^[Hms\\:]+$");

    /* renamed from: f */
    public static final Pattern f673f = Pattern.compile("[+-]*\\d+\\.?\\d*[Ee]*[+-]*\\d+");

    /* renamed from: g */
    public static final Pattern f674g = Pattern.compile("^[-\\+]?[.\\d]*$");

    /* renamed from: h */
    public static final Pattern f675h = Pattern.compile("ORDER\\s+BY");

    /* renamed from: i */
    public static final Pattern f676i = Pattern.compile("^SELECT *\\s*\\*");

    /* renamed from: j */
    public static final Pattern f677j = Pattern.compile("^-[0-9]+(\\.[0-9]+)?$");

    /* renamed from: k */
    public static final Pattern f678k = Pattern.compile("^-?0(\\.0+)?$");

    /* renamed from: l */
    public static final Pattern f679l = Pattern.compile("=[a-zA-Z]+\\(.*\\)|=\\(.*\\)");

    /* renamed from: m */
    public static final Pattern f680m = Pattern.compile("(\\$\\{([^\\\\}]+)\\}|#\\{([^\\}]+)\\})");

    /* renamed from: n */
    public static final Pattern f681n = Pattern.compile("^(?:[A-Z]+\\d+|\\d+(?:\\.\\d+)?|[-+*/]+)([A-Z]+\\d+|\\d+(?:\\.\\d+)?|[-+*/]+)*$");

    /* renamed from: o */
    public static final Pattern f682o = Pattern.compile("dynamic\\((.*?)\\)");

    /* renamed from: p */
    public static final Pattern f683p = Pattern.compile("\\.(.*?)\\}");
}
