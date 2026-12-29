package org.jeecg.modules.jmreport.dyndb.util;

import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;

/* compiled from: JmreportSqlUtils.java */
/* renamed from: org.jeecg.modules.jmreport.dyndb.util.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/util/b.class */
public class JmreportSqlUtils {

    /* renamed from: a */
    public static final String f808a = "show table status";

    /* renamed from: b */
    public static final String f809b = "select relname as name,cast(obj_description(relfilenode,'pg_class') as varchar) as comments from pg_class c  where  relkind = 'r' and relname not like 'pg_%' and relname not like 'sql_%' order by relname";

    /* renamed from: c */
    public static final String f810c = "select table_name name,comments comments from user_tab_comments";

    /* renamed from: d */
    public static final String f811d = "SELECT DISTINCT CAST(d.name AS varchar(500)) name,CAST(f.value AS varchar(500)) comments FROM syscolumns a\nLEFT JOIN systypes b ON a.xusertype= b.xusertype\nINNER JOIN sysobjects d ON a.id= d.id\nAND d.xtype= 'U'\nAND d.name<> 'dtproperties'\nLEFT JOIN syscomments e ON a.cdefault= e.id\nLEFT JOIN sys.extended_properties g ON a.id= G.major_id\nAND a.colid= g.minor_id\nLEFT JOIN sys.extended_properties f ON d.id= f.major_id\nAND f.minor_id= 0 ;";

    /* renamed from: e */
    public static final String f812e = "SELECT DISTINCT TABLE_NAME name,REMARKS comments FROM V_SYS_TABLES WHERE TABLE_SCHEM NOT IN('INFO_SCHEM','PUBLIC','STAGENT')";

    /* renamed from: f */
    public static final String f813f = "SELECT DISTINCT tablename name,tablename comments FROM SYS_TABLES WHERE schemaname NOT IN('SYS_CATALOG','information_schema','SYSLOGICAL','pg_catalog','sysmac','sys')";

    /* renamed from: g */
    public static final String f814g = "SELECT TABLE_NAME name,TABLE_NAME comments FROM INFORMATION_SCHEMA.SYSTEM_TABLES WHERE TABLE_SCHEM NOT IN ('SYSTEM_LOBS','INFORMATION_SCHEMA')";

    /* renamed from: h */
    public static final String f815h = "SELECT NAME name,REMARKS comments FROM SYSIBM.SYSTABLES WHERE TYPE='T' AND CREATOR NOT IN('SYSIBM','SYSTOOLS')";

    /* renamed from: i */
    public static final String f816i = "SELECT TABLE_NAME name,REMARKS comments FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA !='INFORMATION_SCHEMA';";

    /* renamed from: j */
    public static final String f817j = "SELECT  distinct  name as name,name as comments FROM sqlite_master where type='table' order by name";

    /* renamed from: k */
    public static final String f818k = "select distinct  t.tablename as name,t.tablename as comments \nfrom sys.systables t, sys.sysschemas s\nwhere t.schemaid = s.schemaid\n  and t.tabletype = 'T'\norder by t.tablename";

    /* renamed from: l */
    private static final String f819l = "select column_name,data_type,column_comment,numeric_precision,numeric_scale,character_maximum_length,is_nullable nullable from information_schema.columns where table_name = :tableName and table_schema = :schema order by ORDINAL_POSITION";

    /* renamed from: m */
    private static final String f820m = "select colstable.column_name column_name, colstable.data_type data_type, commentstable.comments column_comment, colstable.Data_Precision column_precision, colstable.Data_Scale column_scale,colstable.Char_Length,colstable.nullable from user_tab_cols colstable  inner join user_col_comments commentstable  on colstable.column_name = commentstable.column_name  where colstable.table_name = commentstable.table_name  and colstable.table_name = :tableName";

    /* renamed from: n */
    private static final String f821n = "select icm.column_name as column_name,icm.udt_name as data_type,fieldtxt.descript as column_comment, icm.numeric_precision_radix as numeric_precision ,icm.numeric_scale as numeric_scale ,icm.character_maximum_length as character_maximum_length,icm.is_nullable as nullable  from information_schema.columns icm, (SELECT A.attnum,( SELECT description FROM pg_catalog.pg_description WHERE objoid = A.attrelid AND objsubid = A.attnum ) AS descript,A.attname \tFROM pg_catalog.pg_attribute A WHERE A.attrelid = ( SELECT oid FROM pg_class WHERE relname = :tableName ) AND A.attnum > 0 AND NOT A.attisdropped  ORDER BY\tA.attnum ) fieldtxt where icm.table_name=:tableName and fieldtxt.attname = icm.column_name";

    /* renamed from: o */
    private static final String f822o = "select distinct cast(a.name as varchar(50)) column_name,  cast(b.name as varchar(50)) data_type,  cast(e.value as NVARCHAR(200)) comment,  cast(ColumnProperty(a.object_id,a.Name,'Precision') as int) num_precision,  cast(ColumnProperty(a.object_id,a.Name,'Scale') as int) num_scale,  a.max_length,  (case when a.is_nullable=1 then 'y' else 'n' end) nullable,column_id   from sys.columns a left join sys.types b on a.user_type_id=b.user_type_id left join (select top 1 * from sys.objects where type = 'U' and name =:tableName  order by name) c on a.object_id=c.object_id left join sys.extended_properties e on e.major_id=c.object_id and e.minor_id=a.column_id and e.class=1 where c.name=:tableName order by a.column_id";

    /* renamed from: p */
    private static final String f823p = "SHOW TABLES";

    /* renamed from: a */
    public static boolean m1403a(String str) {
        return m1407a(str, "mysql") || m1407a(str, "mariadb") || m1407a(str, "polardb");
    }

    /* renamed from: b */
    public static boolean m1404b(String str) {
        return m1407a(str, "oracle9i") || m1407a(str, "oracle") || m1407a(str, "dm") || m1407a(str, "edb");
    }

    /* renamed from: c */
    public static boolean m1405c(String str) {
        return m1407a(str, "sqlserver") || m1407a(str, "sqlserver2012");
    }

    /* renamed from: d */
    public static boolean m1406d(String str) {
        return m1407a(str, "postgresql") || m1407a(str, "zenith");
    }

    /* renamed from: a */
    public static boolean m1407a(String str, String str2) {
        if (str.toLowerCase().contains(str2)) {
            return true;
        }
        return false;
    }

    /* renamed from: e */
    public static String m1408e(String str) {
        return String.format("SELECT COUNT(1) total FROM ( %s ) temp_count", str);
    }

    /* renamed from: i */
    private static int m1409i(String str) {
        int indexOf = str.toLowerCase().indexOf(JmConst.SQL_SELECT);
        return indexOf + (str.toLowerCase().indexOf("select distinct") == indexOf ? 15 : 6);
    }

    /* renamed from: f */
    public static String m1410f(String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            if (m1403a(str)) {
                return f808a;
            }
            if (m1404b(str)) {
                return f810c;
            }
            if (m1406d(str)) {
                return f809b;
            }
            if (m1405c(str)) {
                return f811d;
            }
            if (m1407a(str, "oscar")) {
                return f812e;
            }
            if (m1407a(str, "kingbase")) {
                return f813f;
            }
            if (m1407a(str, "hsqldb")) {
                return f814g;
            }
            if (m1407a(str, "db2")) {
                return f815h;
            }
            if (m1407a(str, "h2")) {
                return f816i;
            }
            if (m1407a(str, "sqlite")) {
                return f817j;
            }
            if (m1407a(str, "derby")) {
                return f818k;
            }
            if (m1407a(str, "clickhouse") || m1407a(str, "taos")) {
                return f823p;
            }
            return null;
        }
        return null;
    }

    /* renamed from: g */
    public static String m1411g(String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            if (m1403a(str)) {
                return f819l;
            }
            if (m1404b(str)) {
                return f820m;
            }
            if (m1406d(str) || m1407a(str, "oscar") || m1407a(str, "kingbase")) {
                return f821n;
            }
            if (m1405c(str)) {
                return f822o;
            }
            return null;
        }
        return null;
    }

    public static String[] getAllSql() {
        return new String[]{f808a, f810c, f809b, f811d, f812e, f813f, f814g, f815h, f816i, f817j, f818k, f819l, f820m, f821n, f822o};
    }

    /* renamed from: h */
    public static String m1412h(String str) {
        if (m1407a(str, "mysql")) {
            if (str.indexOf(JmConst.ALLOWLOADLOCALINFILE) > 0) {
                str = str.replaceAll("(?i)allowLoadLocalInfile=true", "allowLoadLocalInfile=false");
            } else {
                str = str + "&allowLoadLocalInfile=false";
            }
        }
        return str;
    }
}
