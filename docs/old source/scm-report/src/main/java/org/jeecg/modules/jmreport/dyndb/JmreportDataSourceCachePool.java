package org.jeecg.modules.jmreport.dyndb;

import java.util.HashMap;
import java.util.Map;
import javax.sql.DataSource;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService;
import org.jeecg.modules.jmreport.dyndb.p024vo.JmreportDynamicDataSourceVo;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/JmreportDataSourceCachePool.class */
public class JmreportDataSourceCachePool {

    /* renamed from: a */
    private static final Logger f746a = LoggerFactory.getLogger(JmreportDataSourceCachePool.class);

    /* renamed from: b */
    private static Map<String, DataSource> f747b = new HashMap(5);

    /* renamed from: c */
    private static Map<String, JmreportDynamicDataSourceVo> f748c = new HashMap(5);

    public static JmreportDynamicDataSourceVo getCacheDynamicDataSourceModel(String dbKey) throws Exception {
        JmreportDynamicDataSourceVo jmreportDynamicDataSourceVo = f748c.get(dbKey);
        if (OkConvertUtils.isNotEmpty(jmreportDynamicDataSourceVo)) {
            return jmreportDynamicDataSourceVo;
        }
        JmreportDynamicDataSourceVo byDbKey = ((IJmReportDbSourceService) JimuSpringContextUtils.getBean(IJmReportDbSourceService.class)).getByDbKey(dbKey);
        if (byDbKey != null) {
            f748c.put(dbKey, byDbKey);
        }
        return byDbKey;
    }

    /* renamed from: a */
    public static DataSource m1336a(String str) {
        return f747b.get(str);
    }

    /* renamed from: a */
    public static void m1337a(String str, DataSource dataSource) {
        f747b.put(str, dataSource);
    }

    /* renamed from: b */
    public static void m1338b(String str) {
        f747b.remove(str);
        f748c.remove(str);
    }
}
