package org.jeecg.modules.drag.util;

import cn.hutool.core.util.ReUtil;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.jeecg.modules.drag.exception.OnlDragSqlInjectionException;
import org.jeecg.modules.jmreport.common.expetion.JimuSqlInjectionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class kJcl {
    private static final Logger b = LoggerFactory.getLogger(kJcl.class);
    private static final String c = "and |exec |peformance_schema|information_schema|extractvalue|updatexml|geohash|gtid_subset|gtid_subtract|insert |select |delete |update |drop |count |chr |mid |master |truncate |char |declare |;|or |+|--";
    private static String d = "exec |peformance_schema|information_schema|extractvalue|updatexml|geohash|gtid_subset|gtid_subtract|insert |alter |delete |grant |update |drop |master |truncate |declare |--";
    private static String e = "exec |peformance_schema|information_schema|extractvalue|updatexml|geohash|gtid_subset|gtid_subtract|insert |select |delete |update |drop |count |chr |mid |master |truncate |char |declare |;|+|--";
    private static List<String> f = new ArrayList();
    private static final String[] g;
    private static final Pattern h;
    private static final String i = "--";
    private static final String j = "请注意，存在SQL注入关键词---> {}";
    private static final String k = "请注意，值可能存在SQL注入风险!--->";
    private static final String l = "请注意，值可能存在SQL注入风险!---> {}";
    private static Pattern m;
    static final Pattern a;

    public kJcl() {
    }

    public static void a(String... var0) {
        a((String[])var0, (String)null);
    }

    public static void a(String var0, String var1) {
        if (var0 != null && !"".equals(var0)) {
            c(var0);
            var0 = var0.toLowerCase().trim();
            String[] var2 = "and |exec |peformance_schema|information_schema|extractvalue|updatexml|geohash|gtid_subset|gtid_subtract|insert |select |delete |update |drop |count |chr |mid |master |truncate |char |declare |;|or |+|--".split("\\|");

            for(int var3 = 0; var3 < var2.length; ++var3) {
                if (var0.indexOf(var2[var3]) > -1) {
                    b.error("请注意，存在SQL注入关键词---> {}", var2[var3]);
                    b.error("请注意，值可能存在SQL注入风险!---> {}", var0);
                    throw new JimuSqlInjectionException("请注意，值可能存在SQL注入风险!--->" + var0);
                }
            }

            int var4;
            String[] var8;
            if (var1 != null) {
                var8 = var1.split("\\|");

                for(var4 = 0; var4 < var8.length; ++var4) {
                    if (var0.indexOf(var8[var4]) > -1) {
                        b.error("请注意，存在SQL注入关键词---> {}", var8[var4]);
                        b.error("请注意，值可能存在SQL注入风险!---> {}", var0);
                        throw new JimuSqlInjectionException("请注意，值可能存在SQL注入风险!--->" + var0);
                    }
                }
            }

            var8 = g;
            var4 = var8.length;

            for(int var5 = 0; var5 < var4; ++var5) {
                String var6 = var8[var5];
                String var7 = ".*" + var6 + ".*";
                if (Pattern.matches(var7, var0)) {
                    b.error("请注意，存在SQL注入关键词---> {}", var6);
                    b.error("请注意，值可能存在SQL注入风险!---> {}", var0);
                    throw new JimuSqlInjectionException("请注意，值可能存在SQL注入风险!--->" + var0);
                }
            }

        }
    }

    private static boolean b(String var0, String var1) {
        if (var0.startsWith(var1.trim())) {
            return true;
        } else if (var0.contains(var1)) {
            String var2 = " " + var1;
            if (f.contains(var1)) {
                var2 = var1;
            }

            if (var0.contains(var2)) {
                return true;
            } else {
                String var3 = "\\s+\\S+" + var1;
                List var4 = (List)ReUtil.findAll(var3, var0, 0, new ArrayList());
                Iterator var5 = var4.iterator();

                String var6;
                do {
                    if (!var5.hasNext()) {
                        return false;
                    }

                    var6 = (String)var5.next();
                } while(!var6.contains("%") && !var6.contains("+") && !var6.contains("#") && !var6.contains("/") && !var6.contains(")"));

                return true;
            }
        } else {
            return false;
        }
    }

    public static void a(String[] var0, String var1) {
        String[] var2 = var0;
        int var3 = var0.length;

        for(int var4 = 0; var4 < var3; ++var4) {
            String var5 = var2[var4];
            if (OkConvertUtils.isEmptyObject(var5)) {
                return;
            }

            a(var5, var1);
        }

    }

    public static void a(String var0) {
        String[] var1 = e.split("\\|");
        if (var0 != null && !"".equals(var0)) {
            c(var0);
            var0 = var0.toLowerCase().trim();

            for(int var2 = 0; var2 < var1.length; ++var2) {
                if (b(var0, var1[var2])) {
                    b.error("请注意，存在SQL注入关键词---> {}", var1[var2]);
                    b.error("请注意，值可能存在SQL注入风险!---> {}", var0);
                    throw new JimuSqlInjectionException("请注意，值可能存在SQL注入风险!--->" + var0);
                }
            }

            String[] var7 = g;
            int var3 = var7.length;

            for(int var4 = 0; var4 < var3; ++var4) {
                String var5 = var7[var4];
                String var6 = ".*" + var5 + ".*";
                if (Pattern.matches(var6, var0)) {
                    b.error("请注意，存在SQL注入关键词---> {}", var5);
                    b.error("请注意，值可能存在SQL注入风险!---> {}", var0);
                    throw new JimuSqlInjectionException("请注意，值可能存在SQL注入风险!--->" + var0);
                }
            }

        }
    }

    public static void b(String var0) {
        String[] var1 = d.split("\\|");
        if (var0 != null && !"".equals(var0)) {
            c(var0);
            var0 = var0.toLowerCase().trim();

            for(int var2 = 0; var2 < var1.length; ++var2) {
                if (b(var0, var1[var2])) {
                    b.error("请注意，存在SQL注入关键词---> {}", var1[var2]);
                    b.error("请注意，值可能存在SQL注入风险!---> {}", var0);
                    throw new JimuSqlInjectionException("请注意，值可能存在SQL注入风险!--->" + var0);
                }
            }

            String[] var7 = g;
            int var3 = var7.length;

            for(int var4 = 0; var4 < var3; ++var4) {
                String var5 = var7[var4];
                String var6 = ".*" + var5 + ".*";
                if (Pattern.matches(var6, var0)) {
                    b.error("请注意，存在SQL注入关键词---> {}", var5);
                    b.error("请注意，值可能存在SQL注入风险!---> {}", var0);
                    throw new JimuSqlInjectionException("请注意，值可能存在SQL注入风险!--->" + var0);
                }
            }

        }
    }

    public static void c(String var0) {
        if (var0.contains("--")) {
            String var3 = "请注意，SQL中不允许含注释，有安全风险！";
            b.error(var3);
            throw new RuntimeException(var3);
        } else {
            Matcher var1 = h.matcher(var0);
            if (var1.find()) {
                String var2 = "请注意，值可能存在SQL注入风险---> \\*.*\\";
                b.error(var2);
                throw new JimuSqlInjectionException(var2);
            }
        }
    }

    public static String d(String var0) {
        if (OkConvertUtils.isEmptyObject(var0)) {
            return var0;
        } else {
            var0 = var0.trim();
            boolean var1 = m.matcher(var0).matches();
            if (!var1) {
                String var2 = "表名不合法，存在SQL注入风险!--->" + var0;
                b.error(var2);
                throw new JimuSqlInjectionException(var2);
            } else {
                a(var0);
                return var0;
            }
        }
    }

    public static String a(String var0, List<Map<String, String>> var1) {
        List var2 = a(var1);
        boolean var3 = var2.contains(var0);
        if (!var3) {
            String var4 = "非online查询表单，表名：" + var0;
            b.error(var4);
            throw new OnlDragSqlInjectionException(var4);
        } else {
            return var0;
        }
    }

    public static String e(String var0) {
        if (OkConvertUtils.isEmptyObject(var0)) {
            return var0;
        } else {
            var0 = var0.trim();
            if (var0.contains(",")) {
                return b(var0.split(","));
            } else {
                boolean var1 = a.matcher(var0).matches();
                if (!var1) {
                    String var2 = "字段不合法，存在SQL注入风险!--->" + var0;
                    b.error(var2);
                    throw new JimuSqlInjectionException(var2);
                } else {
                    a(var0);
                    return var0;
                }
            }
        }
    }

    public static String b(String... var0) {
        String[] var1 = var0;
        int var2 = var0.length;

        for(int var3 = 0; var3 < var2; ++var3) {
            String var4 = var1[var3];
            e(var4);
        }

        return String.join(",", var0);
    }

    public static String f(String var0) {
        String var1 = e(OkConvertUtils.camelToSnakeCase(var0));
        return var1;
    }

    public static List c(String... var0) {
        ArrayList var1 = new ArrayList();
        String[] var2 = var0;
        int var3 = var0.length;

        for(int var4 = 0; var4 < var3; ++var4) {
            String var5 = var2[var4];
            var1.add(f(var5));
        }

        return var1;
    }

    public static String g(String var0) {
        if (var0 == null) {
            return null;
        } else {
            var0 = var0.trim();
            return "ASC".equalsIgnoreCase(var0) ? "ASC" : "DESC";
        }
    }

    public static List<String> a(List<Map<String, String>> var0) {
        if (OkConvertUtils.isEmptyObject(var0)) {
            return new ArrayList();
        } else {
            List var1 = (List)var0.stream().map((var0x) -> {
                return (String)var0x.get("table_name");
            }).filter((var0x) -> {
                return OkConvertUtils.isNotEmptyObject(var0x);
            }).collect(Collectors.toList());
            return var1;
        }
    }

    public static void b(String var0, List<String> var1) {
        if (OkConvertUtils.isNotEmptyObject(var0)) {
            var0 = var0.trim();
            var1.add("record_count");
            boolean var2 = var1.contains(var0);
            if (!var2) {
                String var3 = "字段" + var0 + "不合法，存在SQL注入风险!";
                throw new OnlDragSqlInjectionException(var3);
            }
        }

    }

    static {
        f.add(";");
        f.add("+");
        f.add("--");
        g = new String[]{"chr\\s*\\(", "mid\\s*\\(", " char\\s*\\(", "sleep\\s*\\(", "user\\s*\\(", "show\\s+tables", "user[\\s]*\\([\\s]*\\)", "show\\s+databases", "sleep\\(\\d*\\)", "sleep\\(.*\\)"};
        h = Pattern.compile("/\\*[\\s\\S]*\\*/");
        m = Pattern.compile("^[a-zA-Z][a-zA-Z0-9_\\$]{0,63}$");
        a = Pattern.compile("^[a-zA-Z0-9_]+$");
    }
}
