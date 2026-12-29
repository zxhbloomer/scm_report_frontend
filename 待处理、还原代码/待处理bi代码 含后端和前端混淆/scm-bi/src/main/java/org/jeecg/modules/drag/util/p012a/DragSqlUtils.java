package org.jeecg.modules.drag.util.p012a;

import com.alibaba.fastjson2.JSONObject;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.drag.entity.OnlDragDatasetParam;
import org.jeecg.modules.drag.p004b.JeecgPackLoaderUtils;

/* compiled from: DragSqlUtils.java */
/* renamed from: org.jeecg.modules.drag.util.a.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/a/a.class */
public class DragSqlUtils {

    /* renamed from: a */
    public static final String f323a = "show table status";

    /* renamed from: b */
    public static final String f324b = "select relname as name,cast(obj_description(relfilenode,'pg_class') as varchar) as comments from pg_class c  where  relkind = 'r' and relname not like 'pg_%' and relname not like 'sql_%' order by relname";

    /* renamed from: c */
    public static final String f325c = "select table_name name,comments comments from user_tab_comments";

    /* renamed from: d */
    public static final String f326d = "SELECT DISTINCT CAST(d.name AS varchar(500)) name,CAST(f.value AS varchar(500)) comments FROM syscolumns a\nLEFT JOIN systypes b ON a.xusertype= b.xusertype\nINNER JOIN sysobjects d ON a.id= d.id\nAND d.xtype= 'U'\nAND d.name<> 'dtproperties'\nLEFT JOIN syscomments e ON a.cdefault= e.id\nLEFT JOIN sys.extended_properties g ON a.id= G.major_id\nAND a.colid= g.minor_id\nLEFT JOIN sys.extended_properties f ON d.id= f.major_id\nAND f.minor_id= 0 ;";

    /* renamed from: e */
    public static final String f327e = "SELECT DISTINCT TABLE_NAME name,REMARKS comments FROM V_SYS_TABLES WHERE TABLE_SCHEM NOT IN('INFO_SCHEM','PUBLIC','STAGENT')";

    /* renamed from: f */
    public static final String f328f = "SELECT DISTINCT tablename name,tablename comments FROM SYS_TABLES WHERE schemaname NOT IN('SYS_CATALOG','information_schema','SYSLOGICAL','pg_catalog','sysmac','sys')";

    /* renamed from: g */
    public static final String f329g = "SELECT TABLE_NAME name,TABLE_NAME comments FROM INFORMATION_SCHEMA.SYSTEM_TABLES WHERE TABLE_SCHEM NOT IN ('SYSTEM_LOBS','INFORMATION_SCHEMA')";

    /* renamed from: h */
    public static final String f330h = "SELECT NAME name,REMARKS comments FROM SYSIBM.SYSTABLES WHERE TYPE='T' AND CREATOR NOT IN('SYSIBM','SYSTOOLS')";

    /* renamed from: i */
    public static final String f331i = "SELECT TABLE_NAME name,REMARKS comments FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA !='INFORMATION_SCHEMA';";

    /* renamed from: j */
    public static final String f332j = "SELECT  distinct  name as name,name as comments FROM sqlite_master where type='table' order by name";

    /* renamed from: k */
    public static final String f333k = "select distinct  t.tablename as name,t.tablename as comments \nfrom sys.systables t, sys.sysschemas s\nwhere t.schemaid = s.schemaid\n  and t.tabletype = 'T'\norder by t.tablename";

    /* renamed from: a */
    public static boolean m283a(String str) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "a", Boolean.TYPE, null, str);
        Object m37a = aJclX.a(str);
        return null == m37a ? false : ((Boolean) m37a).booleanValue();
    }

    /* renamed from: b */
    public static boolean m284b(String str) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "b", Boolean.TYPE, null, str);
        Object m37a = aJclX.b(str);
        return null == m37a ? false : ((Boolean) m37a).booleanValue();
    }

    /* renamed from: c */
    public static boolean m285c(String str) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "c", Boolean.TYPE, null, str);
        Object m37a = aJclX.c(str);
        return null == m37a ? false : ((Boolean) m37a).booleanValue();
    }

    /* renamed from: d */
    public static boolean m286d(String str) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "d", Boolean.TYPE, null, str);
        Object m37a = aJclX.d(str);
        return null == m37a ? false : ((Boolean) m37a).booleanValue();
    }

    /* renamed from: a */
    public static boolean m287a(String str, String str2) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "a", Boolean.TYPE, null, str, str2);
        Object m37a = aJclX.a(str, str2);
        return null == m37a ? false : ((Boolean) m37a).booleanValue();
    }

    /* renamed from: e */
    public static String m288e(String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "e", String.class, null, str);
        return aJclX.e(str);
    }

    /* renamed from: h */
    private static int m289h(String str) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "h", Integer.TYPE, null, str);
        Object m37a = aJclX.h(str);
        return null == m37a ? 0 : ((Integer) m37a).intValue();
    }

    /* renamed from: f */
    public static String m290f(String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "f", String.class, null, str);
        return aJclX.f(str);
    }

    /* renamed from: g */
    public static String m291g(String str) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "g", String.class, null, str);
        return aJclX.g(str);
    }

    /* renamed from: a */
    public static String m292a(Map<String, Object> map, List<OnlDragDatasetParam> list, StringBuffer stringBuffer) {
//        return (String) JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "a", String.class, null, map, list, stringBuffer);
        return aJclX.a(map, list, stringBuffer);
    }

    /* renamed from: a */
    public static JSONObject m293a(JSONObject jSONObject, JSONObject jSONObject2) {
//        return (JSONObject) JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "a", JSONObject.class, null, jSONObject, jSONObject2);
        return aJclX.a(jSONObject, jSONObject2);
    }

//    /* renamed from: a */
//    private static /* synthetic */ boolean m295a(String str, OnlDragDatasetParam onlDragDatasetParam) {
//        Object m37a = JeecgPackLoaderUtils.invokeMethod("MmEzNjhiMmY0YzBiNzk3YTQ2MGNjMzY2YTM3YzlhODg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuYUpjbA==", "a", Boolean.TYPE, null, str, onlDragDatasetParam);
//        return null == m37a ? false : ((Boolean) m37a).booleanValue();
//    }
}
