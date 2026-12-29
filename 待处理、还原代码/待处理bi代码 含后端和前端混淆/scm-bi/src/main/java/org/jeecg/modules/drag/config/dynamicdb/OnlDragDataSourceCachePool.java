package org.jeecg.modules.drag.config.dynamicdb;

import java.util.HashMap;
import java.util.Map;
import javax.sql.DataSource;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: OnlDragDataSourceCachePool.java */
/* renamed from: org.jeecg.modules.drag.config.dynamicdb.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/dynamicdb/a.class */
public class OnlDragDataSourceCachePool {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(OnlDragDataSourceCachePool.class);

    /* renamed from: b */
    private static Map<String, DataSource> dataSourceCache = new HashMap();

    /* renamed from: a */
    public static DataSource getDataSourceById(String str) {
        return dataSourceCache.get(str);
    }

    /* renamed from: a */
    public static void addDataSource(String str, DataSource dataSource) {
        dataSourceCache.put(str, dataSource);
    }

    /* renamed from: b */
    public static void removeDataSource(String str) {
        dataSourceCache.remove(str);
    }
}
