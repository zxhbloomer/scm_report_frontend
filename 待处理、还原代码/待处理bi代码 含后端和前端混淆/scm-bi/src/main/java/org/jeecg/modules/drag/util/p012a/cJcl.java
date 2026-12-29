package org.jeecg.modules.drag.util.p012a;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import net.sf.jsqlparser.JSQLParserException;
import net.sf.jsqlparser.expression.Alias;
import net.sf.jsqlparser.expression.CaseExpression;
import net.sf.jsqlparser.expression.DateValue;
import net.sf.jsqlparser.expression.DoubleValue;
import net.sf.jsqlparser.expression.Expression;
import net.sf.jsqlparser.expression.Function;
import net.sf.jsqlparser.expression.LongValue;
import net.sf.jsqlparser.expression.StringValue;
import net.sf.jsqlparser.expression.TimeKeyExpression;
import net.sf.jsqlparser.parser.CCJSqlParser;
import net.sf.jsqlparser.parser.CCJSqlParserUtil;
import net.sf.jsqlparser.parser.SimpleNode;
import net.sf.jsqlparser.schema.Column;
import net.sf.jsqlparser.statement.select.AllTableColumns;
import net.sf.jsqlparser.statement.select.PlainSelect;
import net.sf.jsqlparser.statement.select.Select;
import net.sf.jsqlparser.statement.select.SelectBody;
import net.sf.jsqlparser.statement.select.SelectExpressionItem;
import net.sf.jsqlparser.statement.select.SelectItem;
import net.sf.jsqlparser.statement.select.SetOperationList;
import org.jeecg.modules.drag.util.CommonUtil;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.jeecg.modules.drag.util.SqlInjectionUtil;

public class cJcl {
    public cJcl() {
    }

    public static List<Map<String, Object>> a(String var0) {
        Select var1 = null;

        try {
            var1 = (Select)CCJSqlParserUtil.parse(var0, (var0x) -> {
                CCJSqlParser var10000 = (CCJSqlParser)var0x.withSquareBracketQuotation(true);
            });
        } catch (JSQLParserException var9) {
            var9.printStackTrace();
        }

        SelectBody var3 = var1.getSelectBody();
        ArrayList var4 = new ArrayList();
        PlainSelect var2;
        if (var3 instanceof SetOperationList) {
            SetOperationList var5 = (SetOperationList)var3;
            List var6 = var5.getSelects();

            for(int var7 = 0; var7 < var6.size(); ++var7) {
                var2 = (PlainSelect)var6.get(var7);
                List var8 = a(var2);
                a(var4, var8);
            }
        }

        if (var3 instanceof PlainSelect) {
            var2 = (PlainSelect)var3;
            List var10 = a(var2);
            a(var4, var10);
        }

        return var4;
    }

    public static void a(List<Map<String, Object>> var0, List<String> var1) {
        HashMap var2 = new HashMap(5);
        Iterator var3 = var1.iterator();

        while(var3.hasNext()) {
            String var4 = (String)var3.next();
            if (!"*".equals(var4)) {
                var2.put(var4, var4);
            }
        }

        if (var2 != null && var2.size() > 0) {
            var0.add(var2);
        }

    }

    public static List<String> a(PlainSelect var0) {
        List var1 = var0.getSelectItems();
        ArrayList var2 = new ArrayList();
        if (var1 != null) {
            Iterator var3 = var1.iterator();

            while(true) {
                while(var3.hasNext()) {
                    SelectItem var4 = (SelectItem)var3.next();
                    if (var4 instanceof SelectExpressionItem) {
                        SelectExpressionItem var11 = (SelectExpressionItem)var4;
                        String var6 = "";
                        Alias var7 = var11.getAlias();
                        Expression var8 = var11.getExpression();
                        if (var8 instanceof CaseExpression) {
                            var6 = var7.getName();
                        } else if (!(var8 instanceof LongValue) && !(var8 instanceof StringValue) && !(var8 instanceof DateValue) && !(var8 instanceof DoubleValue)) {
                            if (var8 instanceof TimeKeyExpression) {
                                var6 = var7.getName();
                            } else if (var7 != null) {
                                var6 = var7.getName();
                            } else {
                                SimpleNode var9 = var8.getASTNode();
                                Object var10 = var9.jjtGetValue();
                                if (var10 instanceof Column) {
                                    var6 = ((Column)var10).getColumnName();
                                } else if (var10 instanceof Function) {
                                    var6 = var10.toString();
                                } else {
                                    var6 = String.valueOf(var10);
                                    var6 = var6.replace("'", "");
                                    var6 = var6.replace("\"", "");
                                    var6 = var6.replace("`", "");
                                }
                            }
                        } else {
                            var6 = Objects.nonNull(var7.getName()) ? var7.getName() : var8.getASTNode().jjtGetValue().toString();
                        }

                        var6 = var6.replace("'", "");
                        var6 = var6.replace("\"", "");
                        var6 = var6.replace("`", "");
                        var2.add(var6);
                    } else if (var4 instanceof AllTableColumns) {
                        AllTableColumns var5 = (AllTableColumns)var4;
                        var2.add(var5.toString());
                    } else {
                        var2.add(var4.toString());
                    }
                }

                return var2;
            }
        } else {
            return var2;
        }
    }

    public static Map<String, Object> a(Map<String, Object> var0, List<String> var1, Boolean var2) {
        Map.Entry var4;
        String var5;
        if (var0 != null) {
            for(Iterator var3 = var0.entrySet().iterator(); var3.hasNext(); var0.put(var5, var4.getValue())) {
                var4 = (Map.Entry)var3.next();
                var5 = (String)var4.getKey();
                Object var6 = var4.getValue();
                if (OkConvertUtils.isNotEmptyObject(var6)) {
                    String var7 = var6.toString();
                    if (CommonUtil.m251d(var7)) {
                        JSONArray var8 = (JSONArray)JSON.parse(var7);

                        for(int var9 = 0; var9 < var8.size(); ++var9) {
                            JSONObject var10 = var8.getJSONObject(var9);
                            String var11 = var10.getString("fieldName");
                            if (!var2 && b(var5)) {
                                SqlInjectionUtil.m526b(var11, var1);
                            }

                            SqlInjectionUtil.m520e(var11);
                        }
                    } else {
                        if (!var2 && b(var5)) {
                            SqlInjectionUtil.m526b(var7, var1);
                        }

                        SqlInjectionUtil.m520e(var7);
                    }
                }
            }
        }

        return var0;
    }

    public static boolean b(String var0) {
        String[] var1 = new String[]{"valueFields", "nameField", "timeField", "typeField", "assistType", "assistValue"};
        return Arrays.asList(var1).contains(var0);
    }
}
