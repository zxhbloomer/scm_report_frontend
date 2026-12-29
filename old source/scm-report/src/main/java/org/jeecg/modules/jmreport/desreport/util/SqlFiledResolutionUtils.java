package org.jeecg.modules.jmreport.desreport.util;

import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecgframework.minidao.util.MiniDaoUtil;

/* compiled from: SqlFiledResolutionUtils.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.s */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/s.class */
public class SqlFiledResolutionUtils {
    /* renamed from: a */
    public static List<Map<String, Object>> m1319a(String str) {
        return MiniDaoUtil.parseSqlFields(str);
    }

    /* renamed from: a */
    public static Boolean m1320a(String str, String str2) {
        if (!OkConvertUtils.isEmpty(str) && Pattern.compile("\\$\\{\\s*DaoFormat*.*\\(*\\$\\{" + str + "}*.*\\)}").matcher(str2).find()) {
            return true;
        }
        return false;
    }
}
