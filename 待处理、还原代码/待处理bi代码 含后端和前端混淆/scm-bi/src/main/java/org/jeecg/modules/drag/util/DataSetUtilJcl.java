package org.jeecg.modules.drag.util;

import cn.hutool.core.collection.CollectionUtil;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.sql.SQLSyntaxErrorException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.drag.exception.OnlDragException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.UncategorizedSQLException;

public class DataSetUtilJcl {
    private static final Logger d = LoggerFactory.getLogger(DataSetUtilJcl.class);
    public static final String a = " where ";
    public static final String b = " and ";
    public static final String c = " or ";

    public DataSetUtilJcl() {
    }

    public static String a(String var0, Map<String, Object> var1, JSONArray var2) {
        if (var0 != null && !"".equals(var0)) {
            if (var0.endsWith(";")) {
                var0 = var0.substring(0, var0.length() - 1);
            }

            var0 = a(var0, var1);
            var0 = a(var0, "\\$");
            SqlInjectionUtil.m516b(var0);
            return var0;
        } else {
            throw new OnlDragException("sql为空");
        }
    }

    public static String a(String var0, String var1) {
        var0 = var0.replaceAll("(?i) where ", " where ");
        var0 = var0.replaceAll("(?i) and ", " and ");
        var0 = var0.replaceAll("(?i) or ", " or ");
        String var2 = "(,\\s*|\\s*(\\w|\\.)+\\s*[^, ]+ *\\S*)" + var1 + "\\{\\w+\\}\\S*";
        Pattern var3 = Pattern.compile(var2);
        Matcher var4 = var3.matcher(var0);
        String var5 = " 1=1";

        while(var4.find()) {
            String var6 = var4.group();
            d.debug("${}匹配带参SQL片段 ==>" + var6);
            if (var6.indexOf(" where ") != -1) {
                String var7 = var6.substring(0, var6.indexOf(" where "));
                var0 = var0.replace(var6, var7 + " where" + var5);
            } else if (var6.indexOf(" and ") != -1) {
                var6 = var6.substring(var6.indexOf("and"));
                if (var6.indexOf("(") > -1) {
                    var6 = var6.substring(var6.indexOf("(") + 1);
                    var0 = var0.replace(var6, var5 + " ");
                } else {
                    var0 = var0.replace(var6, "and" + var5);
                }
            } else if (var6.indexOf(" or ") != -1) {
                var6 = var6.substring(var6.indexOf("or"));
                if (var6.indexOf("(") > -1) {
                    var6 = var6.substring(var6.indexOf("(") + 1);
                    var0 = var0.replace(var6, var5 + " ");
                } else {
                    var0 = var0.replace(var6, "or" + var5);
                }
            } else if (var6.startsWith(",")) {
                var0 = var0.replace(var6, " ,1 ");
            } else if (!var0.contains("case")) {
                var0 = var0.replace(var6, " 1=1 ");
            }
        }

        var0 = var0.replaceAll("(?i)\\(\\s*1=1\\s*(AND|OR)", "(");
        var0 = var0.replaceAll("(?i)(AND|OR)\\s*1=1", "");
        return var0;
    }

    public static String a(String var0, Map<String, Object> var1) {
        if (CollectionUtil.isNotEmpty(var1)) {
            Set var2 = a(var0);
            if (CollectionUtil.isNotEmpty(var2)) {
                Iterator var3 = var2.iterator();

                while(var3.hasNext()) {
                    String var4 = (String)var3.next();
                    if (var1.get(var4) != null) {
                        String var5 = var1.get(var4).toString();
                        var0 = var0.replace("#{" + var4 + "}", var5);
                    }
                }
            }
        } else {
            var0 = a(var0, "\\#");
        }

        return var0;
    }

    public static Set<String> a(String var0) {
        if (OkConvertUtils.isEmptyObject(var0)) {
            return Collections.emptySet();
        } else {
            HashSet var1 = new HashSet();
            String var2 = "\\#\\{\\w+\\}";
            Pattern var3 = Pattern.compile(var2);
            Matcher var4 = var3.matcher(var0);

            while(var4.find()) {
                String var5 = var4.group();
                if (var5.contains("{") && var5.contains("}")) {
                    var1.add(var5.substring(var5.indexOf("{") + 1, var5.indexOf("}")));
                }
            }

            return var1;
        }
    }

    public static List<String> b(String var0) {
        if (OkConvertUtils.isEmptyObject(var0)) {
            return Collections.emptyList();
        } else {
            ArrayList var1 = new ArrayList();
            String var2 = "\\$\\{\\w+\\}";
            Pattern var3 = Pattern.compile(var2);
            Matcher var4 = var3.matcher(var0);

            while(var4.find()) {
                String var5 = var4.group();
                var1.add(var5.substring(var5.indexOf("{") + 1, var5.indexOf("}")));
            }

            return var1;
        }
    }

    public static JSONObject c(String var0) {
        JSONObject var1 = new JSONObject();
        if (var0 != null && var0.indexOf("?") > -1) {
            String var2 = var0.substring(var0.indexOf("?") + 1);
            String[] var3 = var2.split("&");
            String[] var4 = var3;
            int var5 = var3.length;

            for(int var6 = 0; var6 < var5; ++var6) {
                String var7 = var4[var6];
                String[] var8 = var7.split("=");
                String var9 = "";
                if (var8.length == 2) {
                    var9 = var8[1];
                }

                var1.put(var8[0], var9);
            }
        }

        return var1;
    }

    public static String a(JSONArray var0, String var1) {
        try {
            if (CollectionUtil.isNotEmpty(var0) && var1.contains("$")) {
                for(int var2 = 0; var2 < var0.size(); ++var2) {
                    JSONObject var3 = var0.getJSONObject(var2);
                    if (OkConvertUtils.isNotEmptyObject(var3)) {
                        Object var4 = var3.get("paramName");
                        Object var5 = var3.get("paramValue");
                        if (OkConvertUtils.isNotEmptyObject(var4) && OkConvertUtils.isNotEmptyObject(var5)) {
                            var1 = var1.replace("${" + var4 + "}", String.valueOf(var5));
                            var1 = var1.replace("'${" + var4 + "}'", String.valueOf(var5));
                        }
                    }
                }
            }

            return var1;
        } catch (Exception var6) {
            throw new OnlDragException(var6);
        }
    }

    public static String b(String var0, String var1) {
        d.debug("get url = " + var0);
        HttpHeaders var2 = new HttpHeaders();
        if (var1 != null) {
            var2.add("token", var1);
            var2.add("X-Access-Token", var1);
        }

        ResponseEntity var3 = null;

        try {
            var3 = RestTemplateUtils.m473a(var0, var2, String.class, new Object[0]);
        } catch (Exception var5) {
            d.error(" GET 请求url= " + var0 + " , 异常 ERROR= " + var5.getMessage());
            return null;
        }

        return (String)var3.getBody();
    }

    public static String a(String var0, String var1, Map<String, Object> var2) {
        d.debug("post url = " + var0);
        HttpHeaders var3 = new HttpHeaders();
        if (var1 != null) {
            var3.add("token", var1);
            var3.add("X-Access-Token", var1);
        }

        if (var2 == null) {
            var2 = new HashMap(5);
        }

        ResponseEntity var4 = null;

        try {
            var4 = RestTemplateUtils.m481a(var0, var3, var2, String.class, new Object[0]);
        } catch (Exception var6) {
            d.error(" POST 请求url= " + var0 + " , 异常 ERROR: " + var6.getMessage());
            return null;
        }

        return (String)var4.getBody();
    }

    public static String a(String var0, String var1, JSONObject var2) {
        HashMap var3 = new HashMap(5);
        if (var2 != null && OkConvertUtils.isNotEmptyObject(var2)) {
            Iterator var4 = var2.entrySet().iterator();

            while(var4.hasNext()) {
                Map.Entry var5 = (Map.Entry)var4.next();
                var3.put(var5.getKey(), var5.getValue());
            }
        }

        return a(var0, (String)var1, (Map)var3);
    }

    public static List<Map<String, Object>> a(List<Map<String, Object>> var0) {
        ArrayList var1 = new ArrayList();
        if (CollectionUtil.isNotEmpty(var0) && var0 != null && !var0.isEmpty()) {
            LinkedHashMap var2 = (LinkedHashMap)var0.get(0);
            Integer var3 = 1;
            Iterator var4 = var2.entrySet().iterator();

            while(var4.hasNext()) {
                Map.Entry var5 = (Map.Entry)var4.next();
                String var6 = (String)var5.getKey();
                LinkedHashMap var7 = new LinkedHashMap();
                var7.put("id", "row" + UUID.randomUUID().toString());
                var7.put("fieldName", var6);
                var7.put("fieldTxt", var6);
                var7.put("fieldType", "String");
                var7.put("izShow", true);
                Integer var8 = var3;
                var3 = var3 + 1;
                var7.put("orderNum", var8);
                var1.add(var7);
            }
        }

        return var1;
    }

    public static void a(Throwable var0, Exception var1) {
        if (var0 instanceof SQLSyntaxErrorException) {
            throw new OnlDragException(var1.getMessage());
        } else if (!(var1 instanceof UncategorizedSQLException) && !var1.getMessage().contains("bad SQL grammar")) {
            throw new OnlDragException(var1.getMessage());
        } else {
            throw new OnlDragException("SQL语法错误！请查看后台日志");
        }
    }

    public static String handleApiUrl(String url, Map<String, Object> systemParam, String apiBasePath) {
        try {
            HttpServletRequest var3 = OnlDragSpringContextUtils.getHttpServletRequest();
            String var4 = CommonUtil.m235a(var3);
            String var5 = "\\{\\{\\s*domainURL\\s*\\}\\}";
            url = a(url, var5, var4);
            String var6 = "#\\{\\s*sys_base_path\\s*\\}";
            url = a(url, var6, var4);
            String var7 = "#\\{\\s*api_base_path\\s*\\}";
            if (OkConvertUtils.isNotEmptyObject(apiBasePath)) {
                url = a(url, var7, apiBasePath);
            }

            url = a(url, systemParam);
        } catch (Exception var8) {
            d.warn(" 处理api请求地址,替换系统变量url= " + url + " , 异常 ERROR: " + var8.getMessage());
        }

        return url;
    }

    private static String a(String var0, String var1, String var2) {
        Pattern var3 = Pattern.compile(var1);
        Matcher var4 = var3.matcher(var0);
        if (var4.find()) {
            var0 = var0.replaceAll(var1, var2);
        }

        return var0;
    }

    public static String a(HttpServletRequest var0) {
        String var1 = var0.getScheme();
        String var2 = var0.getServerName();
        int var3 = var0.getServerPort();
        String var4 = var0.getContextPath();
        return var1 + "://" + var2 + ":" + var3 + var4;
    }

    public static String d(String var0) {
        if (var0.indexOf("http") == -1) {
            HttpServletRequest var1 = OnlDragSpringContextUtils.getHttpServletRequest();
            String var2 = CommonUtil.m235a(var1);
            var0 = var2 + var0;
        }

        return var0;
    }

    public static String b(String var0, Map<String, Object> var1) {
        StringBuilder var2 = new StringBuilder(var0);
        if (var1 != null && var1.size() > 0) {
            Iterator var3 = var1.keySet().iterator();

            while(var3.hasNext()) {
                String var4 = (String)var3.next();
                boolean var5 = var2.indexOf("?") != -1;
                boolean var6 = var5 ? var2.substring(var2.indexOf("?")).indexOf(var4) == -1 : true;
                if (var6) {
                    var2.append((var5 ? "&" : "?") + var4 + "=${" + var4 + "}");
                }
            }
        }

        return var2.toString();
    }

    public static String e(String var0) {
        if (var0.endsWith(";")) {
            var0 = var0.substring(0, var0.length() - 1);
        }

        return var0;
    }

    public static String c(String var0, Map<String, Object> var1) {
        if (var0 == null) {
            return var0;
        } else {
            var0 = var0.trim();
            if (var0.startsWith("#") && var1 != null) {
                String var2 = var0.substring(2, var0.length() - 1);
                if (var1.get(var2) != null) {
                    return var1.get(var2).toString();
                }
            }

            return var0;
        }
    }
}
