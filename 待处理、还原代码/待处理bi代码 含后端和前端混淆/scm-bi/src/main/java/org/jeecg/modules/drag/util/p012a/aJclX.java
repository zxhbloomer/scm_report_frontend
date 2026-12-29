
package org.jeecg.modules.drag.util.p012a;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.entity.OnlDragDatasetParam;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.springframework.util.CollectionUtils;

public class aJclX {
    public static final String a = "show table status";
    public static final String b = "select relname as name,cast(obj_description(relfilenode,'pg_class') as varchar) as comments from pg_class c  where  relkind = 'r' and relname not like 'pg_%' and relname not like 'sql_%' order by relname";
    public static final String c = "select table_name name,comments comments from user_tab_comments";
    public static final String d = "SELECT DISTINCT CAST(d.name AS varchar(500)) name,CAST(f.value AS varchar(500)) comments FROM syscolumns a\nLEFT JOIN systypes b ON a.xusertype= b.xusertype\nINNER JOIN sysobjects d ON a.id= d.id\nAND d.xtype= 'U'\nAND d.name<> 'dtproperties'\nLEFT JOIN syscomments e ON a.cdefault= e.id\nLEFT JOIN sys.extended_properties g ON a.id= G.major_id\nAND a.colid= g.minor_id\nLEFT JOIN sys.extended_properties f ON d.id= f.major_id\nAND f.minor_id= 0 ;";
    public static final String e = "SELECT DISTINCT TABLE_NAME name,REMARKS comments FROM V_SYS_TABLES WHERE TABLE_SCHEM NOT IN('INFO_SCHEM','PUBLIC','STAGENT')";
    public static final String f = "SELECT DISTINCT tablename name,tablename comments FROM SYS_TABLES WHERE schemaname NOT IN('SYS_CATALOG','information_schema','SYSLOGICAL','pg_catalog','sysmac','sys')";
    public static final String g = "SELECT TABLE_NAME name,TABLE_NAME comments FROM INFORMATION_SCHEMA.SYSTEM_TABLES WHERE TABLE_SCHEM NOT IN ('SYSTEM_LOBS','INFORMATION_SCHEMA')";
    public static final String h = "SELECT NAME name,REMARKS comments FROM SYSIBM.SYSTABLES WHERE TYPE='T' AND CREATOR NOT IN('SYSIBM','SYSTOOLS')";
    public static final String i = "SELECT TABLE_NAME name,REMARKS comments FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA !='INFORMATION_SCHEMA';";
    public static final String j = "SELECT  distinct  name as name,name as comments FROM sqlite_master where type='table' order by name";
    public static final String k = "select distinct  t.tablename as name,t.tablename as comments \nfrom sys.systables t, sys.sysschemas s\nwhere t.schemaid = s.schemaid\n  and t.tabletype = 'T'\norder by t.tablename";

    public aJclX() {
    }

    public static boolean a(String var0) {
        return a(var0, "mysql") || a(var0, "mariadb") || a(var0, "clickhouse") || a(var0, "polardb");
    }

    public static boolean b(String var0) {
        return a(var0, "oracle9i") || a(var0, "oracle") || a(var0, "dm") || a(var0, "edb");
    }

    public static boolean c(String var0) {
        return a(var0, "sqlserver") || a(var0, "sqlserver2012");
    }

    public static boolean d(String var0) {
        return a(var0, "postgresql") || a(var0, "zenith");
    }

    public static boolean a(String var0, String var1) {
        return var0.toLowerCase().contains(var1);
    }

    public static String e(String var0) {
        return String.format("SELECT COUNT(1) total FROM ( %s ) temp_count", var0);
    }

    public static int h(String var0) {
        int var1 = var0.toLowerCase().indexOf("select");
        int var2 = var0.toLowerCase().indexOf("select distinct");
        return var1 + (var2 == var1 ? 15 : 6);
    }

    public static String f(String var0) {
        if (OkConvertUtils.isNotEmptyObject(var0)) {
            if (a(var0)) {
                return "show table status";
            }

            if (b(var0)) {
                return "select table_name name,comments comments from user_tab_comments";
            }

            if (d(var0)) {
                return "select relname as name,cast(obj_description(relfilenode,'pg_class') as varchar) as comments from pg_class c  where  relkind = 'r' and relname not like 'pg_%' and relname not like 'sql_%' order by relname";
            }

            if (c(var0)) {
                return "SELECT DISTINCT CAST(d.name AS varchar(500)) name,CAST(f.value AS varchar(500)) comments FROM syscolumns a\nLEFT JOIN systypes b ON a.xusertype= b.xusertype\nINNER JOIN sysobjects d ON a.id= d.id\nAND d.xtype= 'U'\nAND d.name<> 'dtproperties'\nLEFT JOIN syscomments e ON a.cdefault= e.id\nLEFT JOIN sys.extended_properties g ON a.id= G.major_id\nAND a.colid= g.minor_id\nLEFT JOIN sys.extended_properties f ON d.id= f.major_id\nAND f.minor_id= 0 ;";
            }

            if (a(var0, "oscar")) {
                return "SELECT DISTINCT TABLE_NAME name,REMARKS comments FROM V_SYS_TABLES WHERE TABLE_SCHEM NOT IN('INFO_SCHEM','PUBLIC','STAGENT')";
            }

            if (a(var0, "kingbase")) {
                return "SELECT DISTINCT tablename name,tablename comments FROM SYS_TABLES WHERE schemaname NOT IN('SYS_CATALOG','information_schema','SYSLOGICAL','pg_catalog','sysmac','sys')";
            }

            if (a(var0, "hsqldb")) {
                return "SELECT TABLE_NAME name,TABLE_NAME comments FROM INFORMATION_SCHEMA.SYSTEM_TABLES WHERE TABLE_SCHEM NOT IN ('SYSTEM_LOBS','INFORMATION_SCHEMA')";
            }

            if (a(var0, "db2")) {
                return "SELECT NAME name,REMARKS comments FROM SYSIBM.SYSTABLES WHERE TYPE='T' AND CREATOR NOT IN('SYSIBM','SYSTOOLS')";
            }

            if (a(var0, "h2")) {
                return "SELECT TABLE_NAME name,REMARKS comments FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA !='INFORMATION_SCHEMA';";
            }

            if (a(var0, "sqlite")) {
                return "SELECT  distinct  name as name,name as comments FROM sqlite_master where type='table' order by name";
            }

            if (a(var0, "derby")) {
                return "select distinct  t.tablename as name,t.tablename as comments \nfrom sys.systables t, sys.sysschemas s\nwhere t.schemaid = s.schemaid\n  and t.tabletype = 'T'\norder by t.tablename";
            }
        }

        return null;
    }

    public static String g(String var0) {
        if (a(var0, "mysql")) {
            if (var0.indexOf("allowLoadLocalInfile") > 0) {
                var0 = var0.replaceAll("(?i)allowLoadLocalInfile=true", "allowLoadLocalInfile=false");
            } else {
                var0 = var0 + "&allowLoadLocalInfile=false";
            }
        }

        return var0;
    }

    public static String a(Map<String, Object> var0, List<OnlDragDatasetParam> var1, StringBuffer var2) {
        String var3 = "";
        if (!CollectionUtils.isEmpty(var0)) {
            var0.forEach((var3x, var4) -> {
                boolean var5 = var1.stream().anyMatch((var1x) -> {
                    return var1x.getParamName() != null && var1x.getParamName().contains(var3x);
                });
                if (!var5 && !var3x.equals("pageNo") && !var3x.equals("pageSize") && OkConvertUtils.isNotEmptyObject(var3x)) {
                    var2.append(var3);
                    String var6 = OnlDragQueryUtils.m297a(var3x, "", var4);
                    var2.append(var6);
                    var2.append(" AND ");
                }

            });
        }

        return var2.indexOf("AND") != -1 ? var2.substring(0, var2.lastIndexOf("AND")) : var2.toString();
    }

    public static JSONObject a(JSONObject var0, JSONObject var1) {
        JSONObject var2 = new JSONObject();
        String var3 = var1.getString("compName");
        Boolean var4 = var1.getBoolean("group");
        Boolean var5 = var1.getBoolean("onlyValue");
        String var6 = var1.getString("compId");
        Boolean var7 = Arrays.asList(OnlDragConstant.f170az).contains(var3);
        Boolean var8 = var1.getBoolean("isAggregation");
        var2.put("isAggregation", var8);
        String var9 = var0.getString("formType");
        var2.put("formType", var9);
        var2.put("compId", var6);
        JSONArray var13;
        JSONArray var14;
        if ("JPivotTable".equals(var3)) {
            Integer var10 = var1.getInteger("pageNo");
            Integer var11 = var1.getInteger("pageSize");
            Boolean var12 = var1.getBoolean("izPage");
            var13 = var0.getJSONArray("typeFields");
            var14 = var0.getJSONArray("nameFields");
            JSONArray var15 = var0.getJSONArray("valueFields");
            var2.put("type", var13);
            var2.put("name", var14);
            var2.put("value", var15);
            var2.put("izPage", var12);
            var2.put("pageNo", var10);
            var2.put("pageSize", var11);
        } else {
            JSONArray var16 = var4 ? var0.getJSONArray("typeFields") : new JSONArray();
            JSONArray var17 = !var5 ? var0.getJSONArray("nameFields") : new JSONArray();
            JSONArray var18 = var0.getJSONArray("valueFields");
            var13 = var7 ? var0.getJSONArray("assistValue") : new JSONArray();
            var14 = var7 ? var0.getJSONArray("assistType") : new JSONArray();
            var2.put("type", var16);
            var2.put("name", var17);
            var2.put("value", var18);
            var2.put("assistValue", var13);
            var2.put("assistType", var14);
        }

        return var2;
    }
}
