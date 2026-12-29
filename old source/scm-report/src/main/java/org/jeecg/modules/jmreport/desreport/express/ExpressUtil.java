package org.jeecg.modules.jmreport.desreport.express;

import com.alibaba.fastjson2.JSONObject;
import com.googlecode.aviator.AviatorEvaluator;
import com.googlecode.aviator.AviatorEvaluatorInstance;
import com.googlecode.aviator.Expression;
import com.googlecode.aviator.Feature;
import com.googlecode.aviator.Options;
import com.googlecode.aviator.exception.CompileExpressionErrorException;
import com.googlecode.aviator.exception.UnsupportedFeatureException;
import com.googlecode.aviator.lexer.token.OperatorType;
import com.googlecode.aviator.runtime.function.AbstractVariadicFunction;
import com.googlecode.aviator.runtime.function.FunctionUtils;
import com.googlecode.aviator.runtime.type.AviatorObject;
import com.googlecode.aviator.runtime.type.AviatorType;
import java.io.IOException;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.enhance.IJmExpressCustom;
import org.jeecg.modules.jmreport.desreport.express.function.base.Avg;
import org.jeecg.modules.jmreport.desreport.express.function.base.Case;
import org.jeecg.modules.jmreport.desreport.express.function.base.CountNoZero;
import org.jeecg.modules.jmreport.desreport.express.function.base.Max;
import org.jeecg.modules.jmreport.desreport.express.function.base.Min;
import org.jeecg.modules.jmreport.desreport.express.function.base.RowNum;
import org.jeecg.modules.jmreport.desreport.express.function.base.Sum;
import org.jeecg.modules.jmreport.desreport.express.function.date.Date2Str;
import org.jeecg.modules.jmreport.desreport.express.function.date.DateFormat;
import org.jeecg.modules.jmreport.desreport.express.function.date.DateStrFun;
import org.jeecg.modules.jmreport.desreport.express.function.date.DayFormat;
import org.jeecg.modules.jmreport.desreport.express.function.date.DayFormat2;
import org.jeecg.modules.jmreport.desreport.express.function.date.HourFormat;
import org.jeecg.modules.jmreport.desreport.express.function.date.HourFormat2;
import org.jeecg.modules.jmreport.desreport.express.function.date.MinuteFormat;
import org.jeecg.modules.jmreport.desreport.express.function.date.MinuteFormat2;
import org.jeecg.modules.jmreport.desreport.express.function.date.MonthFormat;
import org.jeecg.modules.jmreport.desreport.express.function.date.MonthFormat2;
import org.jeecg.modules.jmreport.desreport.express.function.date.NowStrFormat;
import org.jeecg.modules.jmreport.desreport.express.function.date.TimeFormat;
import org.jeecg.modules.jmreport.desreport.express.function.date.YearFormat;
import org.jeecg.modules.jmreport.desreport.express.function.judge.IsDateFormat;
import org.jeecg.modules.jmreport.desreport.express.function.judge.IsNumberFormat;
import org.jeecg.modules.jmreport.desreport.express.function.judge.IsTimeFormat;
import org.jeecg.modules.jmreport.desreport.express.function.math.AbsFormat;
import org.jeecg.modules.jmreport.desreport.express.function.math.AddOperation;
import org.jeecg.modules.jmreport.desreport.express.function.math.CeilFormat;
import org.jeecg.modules.jmreport.desreport.express.function.math.DivOperation;
import org.jeecg.modules.jmreport.desreport.express.function.math.FloorFormat;
import org.jeecg.modules.jmreport.desreport.express.function.math.MultOperation;
import org.jeecg.modules.jmreport.desreport.express.function.math.RoundFormat;
import org.jeecg.modules.jmreport.desreport.express.function.math.SubOperation;
import org.jeecg.modules.jmreport.desreport.express.function.math.TruncFormat;
import org.jeecg.modules.jmreport.desreport.express.function.math.VaildFormat;
import org.jeecg.modules.jmreport.desreport.express.function.string.CharFormat;
import org.jeecg.modules.jmreport.desreport.express.function.string.CnMoneyFormat;
import org.jeecg.modules.jmreport.desreport.express.function.string.ConcatFormat;
import org.jeecg.modules.jmreport.desreport.express.function.string.DateStr;
import org.jeecg.modules.jmreport.desreport.express.function.string.IntValFormat;
import org.jeecg.modules.jmreport.desreport.express.function.string.LowerFormat;
import org.jeecg.modules.jmreport.desreport.express.function.string.StrValFormat;
import org.jeecg.modules.jmreport.desreport.express.function.string.UpperFormat;
import org.jeecg.modules.jmreport.desreport.express.function.style.Color;
import org.jeecg.modules.jmreport.desreport.express.function.style.ColorRow;
import org.jeecg.modules.jmreport.desreport.express.p015a.p016a.BaseCalcSupport;
import org.jeecg.modules.jmreport.desreport.express.p015a.p016a.BracketsSupport;
import org.jeecg.modules.jmreport.desreport.express.p015a.p016a.CaseSupport;
import org.jeecg.modules.jmreport.desreport.express.p015a.p016a.CellArgumentSupport;
import org.jeecg.modules.jmreport.desreport.express.p015a.p016a.CellMoreArgumentSupport;
import org.jeecg.modules.jmreport.desreport.express.p015a.p016a.EasyExpressCalcSupport;
import org.jeecg.modules.jmreport.desreport.express.p015a.p016a.EasyExpressChangeColonSupport;
import org.jeecg.modules.jmreport.desreport.express.p015a.p016a.MathSupport;
import org.jeecg.modules.jmreport.desreport.express.p015a.p016a.RowNumberSupport;
import org.jeecg.modules.jmreport.desreport.util.PatternConst;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/ExpressUtil.class */
public class ExpressUtil {

    /* renamed from: a */
    public static final String FONT_COLOR = "fontColor";

    /* renamed from: b */
    public static final String COLOR_LEVEL = "colorLevel";

    /* renamed from: c */
    public static final String BACKGROUND_COLOR = "backgroundColor";

    /* renamed from: d */
    public static final String TEXT = "text";

    /* renamed from: e */
    public static final String DECIMAL_SCALE = "decimal_scale";

    /* renamed from: f */
    static List<String> FUNCTION_LIST;

    /* renamed from: i */
    private static final Logger log = LoggerFactory.getLogger(ExpressUtil.class);

    /* renamed from: j */
    private static final ThreadLocal<SimpleDateFormat> DATE_FORMAT_THREAD_LOCAL = new ThreadLocal<>();

    /* renamed from: k */
    private static final ThreadLocal<SimpleDateFormat> DATETIME_FORMAT_THREAD_LOCAL = new ThreadLocal<>();

    /* renamed from: g */
    public static Set<String> FUNCTION_SET = new HashSet();

    /* renamed from: h */
    static AviatorEvaluatorInstance EVALUATOR_INSTANCE = AviatorEvaluator.newInstance();

    static {
        EVALUATOR_INSTANCE.setOption(Options.TRACE_EVAL, false);
        EVALUATOR_INSTANCE.setOption(Options.ALWAYS_PARSE_FLOATING_POINT_NUMBER_INTO_DECIMAL, true);
        EVALUATOR_INSTANCE.disableFeature(Feature.NewInstance);
        Sum sum = new Sum();
        EVALUATOR_INSTANCE.addFunction(sum);
        EVALUATOR_INSTANCE.addFunction(sum.getName().toUpperCase(), sum);
        Avg avg = new Avg();
        EVALUATOR_INSTANCE.addFunction(avg);
        EVALUATOR_INSTANCE.addFunction(avg.getName().toUpperCase(), avg);
        Max max = new Max();
        EVALUATOR_INSTANCE.addFunction(max);
        EVALUATOR_INSTANCE.addFunction(max.getName().toUpperCase(), max);
        Min min = new Min();
        EVALUATOR_INSTANCE.addFunction(min);
        EVALUATOR_INSTANCE.addFunction(min.getName().toUpperCase(), min);
        RowNum rowNum = new RowNum();
        EVALUATOR_INSTANCE.addFunction(rowNum);
        EVALUATOR_INSTANCE.addFunction(rowNum.getName().toUpperCase(), rowNum);
        Case r0 = new Case();
        EVALUATOR_INSTANCE.addFunction(r0);
        EVALUATOR_INSTANCE.addFunction(r0.getName().toUpperCase(), r0);
        DateFormat dateFormat = new DateFormat();
        EVALUATOR_INSTANCE.addFunction(dateFormat);
        EVALUATOR_INSTANCE.addFunction(dateFormat.getName().toUpperCase(), dateFormat);
        DayFormat dayFormat = new DayFormat();
        EVALUATOR_INSTANCE.addFunction(dayFormat);
        EVALUATOR_INSTANCE.addFunction(dayFormat.getName().toUpperCase(), dayFormat);
        DayFormat2 dayFormat2 = new DayFormat2();
        EVALUATOR_INSTANCE.addFunction(dayFormat2);
        EVALUATOR_INSTANCE.addFunction(dayFormat2.getName().toUpperCase(), dayFormat2);
        HourFormat hourFormat = new HourFormat();
        EVALUATOR_INSTANCE.addFunction(hourFormat);
        EVALUATOR_INSTANCE.addFunction(hourFormat.getName().toUpperCase(), hourFormat);
        HourFormat2 hourFormat2 = new HourFormat2();
        EVALUATOR_INSTANCE.addFunction(hourFormat2);
        EVALUATOR_INSTANCE.addFunction(hourFormat2.getName().toUpperCase(), hourFormat2);
        MinuteFormat minuteFormat = new MinuteFormat();
        EVALUATOR_INSTANCE.addFunction(minuteFormat);
        EVALUATOR_INSTANCE.addFunction(minuteFormat.getName().toUpperCase(), minuteFormat);
        MinuteFormat2 minuteFormat2 = new MinuteFormat2();
        EVALUATOR_INSTANCE.addFunction(minuteFormat2);
        EVALUATOR_INSTANCE.addFunction(minuteFormat2.getName().toUpperCase(), minuteFormat2);
        MonthFormat monthFormat = new MonthFormat();
        EVALUATOR_INSTANCE.addFunction(monthFormat);
        EVALUATOR_INSTANCE.addFunction(monthFormat.getName().toUpperCase(), monthFormat);
        MonthFormat2 monthFormat2 = new MonthFormat2();
        EVALUATOR_INSTANCE.addFunction(monthFormat2);
        EVALUATOR_INSTANCE.addFunction(monthFormat2.getName().toUpperCase(), monthFormat2);
        TimeFormat timeFormat = new TimeFormat();
        EVALUATOR_INSTANCE.addFunction(timeFormat);
        EVALUATOR_INSTANCE.addFunction(timeFormat.getName().toUpperCase(), timeFormat);
        YearFormat yearFormat = new YearFormat();
        EVALUATOR_INSTANCE.addFunction(yearFormat);
        EVALUATOR_INSTANCE.addFunction(yearFormat.getName().toUpperCase(), yearFormat);
        RoundFormat roundFormat = new RoundFormat();
        EVALUATOR_INSTANCE.addFunction(roundFormat);
        EVALUATOR_INSTANCE.addFunction(roundFormat.getName().toUpperCase(), roundFormat);
        FloorFormat floorFormat = new FloorFormat();
        EVALUATOR_INSTANCE.addFunction(floorFormat);
        EVALUATOR_INSTANCE.addFunction(floorFormat.getName().toUpperCase(), floorFormat);
        AbsFormat absFormat = new AbsFormat();
        EVALUATOR_INSTANCE.addFunction(absFormat);
        EVALUATOR_INSTANCE.addFunction(absFormat.getName().toUpperCase(), absFormat);
        CeilFormat ceilFormat = new CeilFormat();
        EVALUATOR_INSTANCE.addFunction(ceilFormat);
        EVALUATOR_INSTANCE.addFunction(ceilFormat.getName().toUpperCase(), ceilFormat);
        CharFormat charFormat = new CharFormat();
        EVALUATOR_INSTANCE.addFunction(charFormat);
        EVALUATOR_INSTANCE.addFunction(charFormat.getName().toUpperCase(), charFormat);
        Color color = new Color();
        EVALUATOR_INSTANCE.addFunction(color);
        EVALUATOR_INSTANCE.addFunction(color.getName().toUpperCase(), color);
        ColorRow colorRow = new ColorRow();
        EVALUATOR_INSTANCE.addFunction(colorRow);
        EVALUATOR_INSTANCE.addFunction(colorRow.getName().toUpperCase(), colorRow);
        TruncFormat truncFormat = new TruncFormat();
        EVALUATOR_INSTANCE.addFunction(truncFormat);
        EVALUATOR_INSTANCE.addFunction(truncFormat.getName().toUpperCase(), truncFormat);
        ConcatFormat concatFormat = new ConcatFormat();
        EVALUATOR_INSTANCE.addFunction(concatFormat);
        EVALUATOR_INSTANCE.addFunction(concatFormat.getName().toUpperCase(), concatFormat);
        LowerFormat lowerFormat = new LowerFormat();
        EVALUATOR_INSTANCE.addFunction(lowerFormat);
        EVALUATOR_INSTANCE.addFunction(lowerFormat.getName().toUpperCase(), lowerFormat);
        UpperFormat upperFormat = new UpperFormat();
        EVALUATOR_INSTANCE.addFunction(upperFormat);
        EVALUATOR_INSTANCE.addFunction(upperFormat.getName().toUpperCase(), upperFormat);
        CnMoneyFormat cnMoneyFormat = new CnMoneyFormat();
        EVALUATOR_INSTANCE.addFunction(cnMoneyFormat);
        EVALUATOR_INSTANCE.addFunction(cnMoneyFormat.getName().toUpperCase(), cnMoneyFormat);
        NowStrFormat nowStrFormat = new NowStrFormat();
        EVALUATOR_INSTANCE.addFunction(new NowStrFormat());
        EVALUATOR_INSTANCE.addFunction(nowStrFormat.getName().toUpperCase(), nowStrFormat);
        IsTimeFormat isTimeFormat = new IsTimeFormat();
        EVALUATOR_INSTANCE.addFunction(new IsTimeFormat());
        EVALUATOR_INSTANCE.addFunction(isTimeFormat.getName().toUpperCase(), isTimeFormat);
        IsDateFormat isDateFormat = new IsDateFormat();
        EVALUATOR_INSTANCE.addFunction(new IsDateFormat());
        EVALUATOR_INSTANCE.addFunction(isDateFormat.getName().toUpperCase(), isDateFormat);
        IsNumberFormat isNumberFormat = new IsNumberFormat();
        EVALUATOR_INSTANCE.addFunction(new IsNumberFormat());
        EVALUATOR_INSTANCE.addFunction(isNumberFormat.getName().toUpperCase(), isNumberFormat);
        IntValFormat intValFormat = new IntValFormat();
        EVALUATOR_INSTANCE.addFunction(new IntValFormat());
        EVALUATOR_INSTANCE.addFunction(intValFormat.getName().toUpperCase(), intValFormat);
        StrValFormat strValFormat = new StrValFormat();
        EVALUATOR_INSTANCE.addFunction(new StrValFormat());
        EVALUATOR_INSTANCE.addFunction(strValFormat.getName().toUpperCase(), strValFormat);
        DateStrFun dateStrFun = new DateStrFun();
        EVALUATOR_INSTANCE.addFunction(dateStrFun);
        EVALUATOR_INSTANCE.addFunction(dateStrFun.getName().toLowerCase(), dateStrFun);
        EVALUATOR_INSTANCE.addFunction(dateStrFun.getName().toUpperCase(), dateStrFun);
        Date2Str date2Str = new Date2Str();
        EVALUATOR_INSTANCE.addFunction(date2Str);
        EVALUATOR_INSTANCE.addFunction(date2Str.getName().toLowerCase(), date2Str);
        EVALUATOR_INSTANCE.addFunction(date2Str.getName().toUpperCase(), date2Str);
        EVALUATOR_INSTANCE.addOpFunction(OperatorType.DIV, new DivOperation());
        EVALUATOR_INSTANCE.addOpFunction(OperatorType.ADD, new AddOperation());
        EVALUATOR_INSTANCE.addOpFunction(OperatorType.SUB, new SubOperation());
        EVALUATOR_INSTANCE.addOpFunction(OperatorType.MULT, new MultOperation());
        DateStr dateStr = new DateStr();
        EVALUATOR_INSTANCE.addFunction(dateStr);
        EVALUATOR_INSTANCE.addFunction(dateStr.getName().toUpperCase(), dateStr);
        VaildFormat vaildFormat = new VaildFormat();
        EVALUATOR_INSTANCE.addFunction(vaildFormat);
        EVALUATOR_INSTANCE.addFunction(vaildFormat.getName().toUpperCase(), vaildFormat);
        CountNoZero countNoZero = new CountNoZero();
        EVALUATOR_INSTANCE.addFunction(countNoZero);
        EVALUATOR_INSTANCE.addFunction(countNoZero.getName().toUpperCase(), countNoZero);
        try {
            IJmExpressCustom iJmExpressCustom = (IJmExpressCustom) JimuSpringContextUtils.getBean(IJmExpressCustom.class);
            if (iJmExpressCustom != null) {
                iJmExpressCustom.addFunction(EVALUATOR_INSTANCE);
            }
        } catch (Exception e) {
        }
        FUNCTION_LIST = (List) EVALUATOR_INSTANCE.getFuncMap().keySet().stream().filter((v0) -> {
            return Objects.nonNull(v0);
        }).filter(str -> {
            return str.matches("[\\w.]+");
        }).map((v0) -> {
            return v0.toString();
        }).collect(Collectors.toList());
        FUNCTION_SET.addAll(Arrays.asList(ExpConstant.COMMON_FUNCTIONS));
        EVALUATOR_INSTANCE.getFuncMap().forEach((str2, obj) -> {
            if (!OkConvertUtils.isEmpty(str2) && !OkConvertUtils.isEmpty(obj) && str2.matches("[\\w.]+") && AbstractVariadicFunction.class.isAssignableFrom(obj.getClass())) {
                FUNCTION_SET.add(str2.toLowerCase() + "(");
                FUNCTION_SET.add(str2.toUpperCase() + "(");
            }
        });
    }

    public static SimpleDateFormat getDateFormat() {
        SimpleDateFormat simpleDateFormat = DATE_FORMAT_THREAD_LOCAL.get();
        if (simpleDateFormat == null) {
            simpleDateFormat = new SimpleDateFormat(DateUtils.YYYY_MM_DD);
            DATE_FORMAT_THREAD_LOCAL.set(simpleDateFormat);
        }
        return simpleDateFormat;
    }

    public static SimpleDateFormat getDatetimeFormat() {
        SimpleDateFormat simpleDateFormat = DATETIME_FORMAT_THREAD_LOCAL.get();
        if (simpleDateFormat == null) {
            simpleDateFormat = new SimpleDateFormat(DateUtils.YYYY_MM_DD_HH_MM_SS);
            DATETIME_FORMAT_THREAD_LOCAL.set(simpleDateFormat);
        }
        return simpleDateFormat;
    }

    /* renamed from: a */
    public static String renderExpression(JSONObject jSONObject) {
        ExpressHandler expressHandler = new ExpressHandler(jSONObject);
        jSONObject.put(JmConst.JSON_ROWS, expressHandler.getRows());
        List<String> errorCellList = expressHandler.getErrorCellList();
        if (errorCellList != null && errorCellList.size() > 0) {
            return "表达式渲染错误的单元格：" + String.join(JmConst.COMMA, errorCellList);
        }
        return JmConst.STRING_EMPTY;
    }

    /* renamed from: a */
    public static void executeScript(Script script) {
        String expression = script.getExpression();
        Map<String, Object> env = script.getEnv();
        Expression expression2 = null;
        if (script.m630a()) {
            try {
                expression2 = EVALUATOR_INSTANCE.compileScript(expression, true);
            } catch (IOException e) {
                e.printStackTrace();
            }
        } else {
            expression = normalizeExpression(expression);
            try {
                expression2 = EVALUATOR_INSTANCE.compile(expression, true);
            } catch (RuntimeException e2) {
                if ("Method code too large!".equals(e2.getMessage())) {
                    log.warn("表达式解析失败，原因：方法代码不能超过65536字节，请采用分页计算");
                } else {
                    log.error("表达式解析失败:{}", e2.getMessage());
                }
                String message = OkConvertUtils.isNotEmpty(e2.getCause()) ? e2.getCause().getMessage() : null;
                if ((OkConvertUtils.isNotEmpty(message) && message.contains("Method code too large!")) || (expression.length() > 65536 && (e2 instanceof CompileExpressionErrorException))) {
                    executeLargeScript(script, expression);
                } else {
                    script.setError(true);
                }
            }
        }
        if (expression2 != null) {
            Object obj = null;
            try {
                obj = expression2.execute(env);
            } catch (Exception e3) {
                log.warn("执行表达式错误:: expression={}, env={}, error={}", new Object[]{expression, env.toString(), e3.getMessage()});
            }
            String str = JmConst.STRING_EMPTY;
            if (obj == null || JmConst.STRING_EMPTY.equals(obj.toString())) {
                script.setVal(JmConst.STRING_EMPTY);
            } else {
                if ("NAN".equals(obj.toString())) {
                    script.setError(true);
                }
                if (obj instanceof Map) {
                    Map map = (Map) obj;
                    obj = (String) map.get("text");
                    String str2 = (String) map.get(FONT_COLOR);
                    if (str2 != null && !JmConst.STRING_EMPTY.equals(str2)) {
                        script.setColor(str2);
                    }
                    String str3 = (String) map.get(BACKGROUND_COLOR);
                    if (str3 != null && !JmConst.STRING_EMPTY.equals(str3)) {
                        script.setBackground(str3);
                    }
                    script.setStyleLevel((String) map.get(COLOR_LEVEL));
                }
                if (script.m631b() && OkConvertUtils.isNotEmpty(obj) && isValidNumber(obj.toString())) {
                    Integer decimalPlaces = script.getDecimalPlaces();
                    if (decimalPlaces == null) {
                        decimalPlaces = 2;
                    }
                    BigDecimal bigDecimal = new BigDecimal(obj.toString());
                    if (decimalPlaces.intValue() == 0) {
                        BigDecimal scale = bigDecimal.setScale(decimalPlaces.intValue(), 4);
                        script.setVal(Long.valueOf(scale.longValue()));
                        str = scale.toString();
                    } else {
                        str = bigDecimal.setScale(decimalPlaces.intValue(), 4).toString();
                        script.setVal(str);
                    }
                } else {
                    script.setVal(obj);
                    str = convertToString(obj);
                }
            }
            script.setContent(str);
            script.setResolve(true);
        }
    }

    /* renamed from: a */
    public static void executeLargeScript(Script script, String str) {
        Map<String, Object> env = script.getEnv();
        try {
            String substring = str.substring(0, str.indexOf(40));
            String[] split = str.substring(str.indexOf(40) + 1, str.lastIndexOf(41)).split(JmConst.COMMA);
            ArrayList arrayList = new ArrayList(2);
            for (int i = 0; i < split.length; i += 2000) {
                Expression compile = EVALUATOR_INSTANCE.compile(substring + "(" + String.join(JmConst.COMMA_SPACE, (String[]) Arrays.copyOfRange(split, i, Math.min(i + 2000, split.length))) + JmConst.RIGHT_BRACKET, true);
                if (compile != null) {
                    arrayList.add(compile.execute(env));
                }
            }
            BigDecimal bigDecimal = BigDecimal.ZERO;
            Integer num = 2;
            int i2 = 0;
            while (true) {
                if (i2 >= arrayList.size()) {
                    break;
                }
                Object obj = arrayList.get(i2);
                if ("NAN".equals(obj.toString())) {
                    script.setError(true);
                    break;
                }
                if (obj instanceof Map) {
                    Map map = (Map) obj;
                    obj = (String) map.get("text");
                    String str2 = (String) map.get(FONT_COLOR);
                    if (str2 != null && !JmConst.STRING_EMPTY.equals(str2)) {
                        script.setColor(str2);
                    }
                    String str3 = (String) map.get(BACKGROUND_COLOR);
                    if (str3 != null && !JmConst.STRING_EMPTY.equals(str3)) {
                        script.setBackground(str3);
                    }
                    script.setStyleLevel((String) map.get(COLOR_LEVEL));
                }
                BigDecimal bigDecimal2 = new BigDecimal(obj.toString());
                if (script.m631b()) {
                    num = Integer.valueOf(OkConvertUtils.getInt(script.getDecimalPlaces(), 2));
                    if (num.intValue() == 0) {
                        bigDecimal2 = bigDecimal2.setScale(num.intValue(), 4);
                    } else {
                        bigDecimal2 = bigDecimal2.setScale(num.intValue(), 4);
                    }
                }
                bigDecimal = bigDecimal2.add(bigDecimal);
                i2++;
            }
            if (num.intValue() == 0) {
                script.setVal(Long.valueOf(bigDecimal.longValue()));
            } else {
                script.setVal(bigDecimal);
            }
            if (script.m631b()) {
                script.setContent(bigDecimal.toString());
            } else {
                script.setContent(convertToString(bigDecimal));
            }
            script.setResolve(true);
        } catch (RuntimeException e) {
            log.error(e.getMessage(), e);
            script.setError(true);
        }
    }

    /* renamed from: a */
    private static String convertToString(Object obj) {
        if (obj == null) {
            return JmConst.STRING_EMPTY;
        }
        return obj.toString();
    }

    /* renamed from: a */
    public static List<String> getIgnoreList(Map<String, Object> map) {
        Object obj = map.get("ignore");
        if (obj != null) {
            return (List) obj;
        }
        return null;
    }

    /* renamed from: b */
    public static Integer getDecimalScale(Map<String, Object> map) {
        Object obj = map.get(DECIMAL_SCALE);
        if (obj != null) {
            return Integer.valueOf(Integer.parseInt(obj.toString()));
        }
        return null;
    }

    public static String getArgString(AviatorObject arg, Map<String, Object> env) {
        String obj;
        AviatorType aviatorType = arg.getAviatorType();
        if (AviatorType.JavaType == aviatorType) {
            Object javaObject = FunctionUtils.getJavaObject(arg, env);
            if (null == javaObject) {
                return JmConst.STRING_EMPTY;
            }
            obj = javaObject.toString();
        } else if (AviatorType.String == aviatorType) {
            obj = FunctionUtils.getStringValue(arg, env);
        } else if (AviatorType.Nil == aviatorType) {
            obj = JmConst.STRING_EMPTY;
        } else {
            obj = FunctionUtils.getNumberValue(arg, env).toString();
        }
        return obj;
    }

    /* renamed from: a */
    public static boolean isValidNumber(String str) {
        if (!PatternConst.f670c.matcher(str).matches()) {
            return false;
        }
        return true;
    }

    /* renamed from: b */
    public static boolean isValidDate(String str) {
        if (PatternConst.f671d.matcher(str).matches()) {
            return true;
        }
        return false;
    }

    /* renamed from: a */
    public static Script createScript(String str, String str2, String str3) {
        Script script = new Script(str, str2, str3);
        BracketsSupport bracketsSupport = new BracketsSupport();
        BaseCalcSupport baseCalcSupport = new BaseCalcSupport();
        EasyExpressCalcSupport easyExpressCalcSupport = new EasyExpressCalcSupport();
        RowNumberSupport rowNumberSupport = new RowNumberSupport();
        CellArgumentSupport cellArgumentSupport = new CellArgumentSupport();
        MathSupport mathSupport = new MathSupport();
        CaseSupport caseSupport = new CaseSupport();
        CellMoreArgumentSupport cellMoreArgumentSupport = new CellMoreArgumentSupport();
        EasyExpressChangeColonSupport easyExpressChangeColonSupport = new EasyExpressChangeColonSupport();
        bracketsSupport.setNextSupport(baseCalcSupport);
        baseCalcSupport.setNextSupport(easyExpressChangeColonSupport);
        easyExpressChangeColonSupport.setNextSupport(easyExpressCalcSupport);
        easyExpressCalcSupport.setNextSupport(rowNumberSupport);
        rowNumberSupport.setNextSupport(cellArgumentSupport);
        cellArgumentSupport.setNextSupport(mathSupport);
        mathSupport.setNextSupport(caseSupport);
        caseSupport.setNextSupport(cellMoreArgumentSupport);
        bracketsSupport.processScript(script);
        if (script.getExpression() == null && str3.startsWith("=")) {
            String str4 = str3;
            if (str3.contains("(")) {
                str4 = str3.substring(1, str3.indexOf("("));
            }
            script.setExpression(str3.replace(str4, str4.toLowerCase()).replaceFirst("=", JmConst.STRING_EMPTY));
        }
        return script;
    }

    /* renamed from: c */
    public static int convertColumnToNumber(String str) {
        int length = str.length();
        int i = 0;
        int i2 = 0;
        int i3 = length - 1;
        while (i2 < length) {
            i = (int) (i + ((str.charAt(i2) - '@') * Math.pow(26.0d, i3)));
            i2++;
            i3--;
        }
        return i;
    }

    /* renamed from: a */
    public static String convertNumberToColumn(int i) {
        String str = JmConst.STRING_EMPTY;
        if (i == 0) {
            return str;
        }
        int i2 = i / 26;
        int i3 = i % 26;
        if (i2 == 0) {
            str = String.valueOf((char) (i3 + 64));
        } else if (i2 > 0) {
            if (i3 == 0) {
                str = convertNumberToColumn((i - 26) / 26) + "Z";
            } else {
                str = String.valueOf((char) (i2 + 64)) + String.valueOf((char) (i3 + 64));
            }
        }
        return str;
    }

    /* renamed from: d */
    public static String normalizeExpression(String str) {
        Matcher matcher = Pattern.compile("^([a-zA-Z]+)\\((.*)\\)$").matcher(str);
        if (matcher.find()) {
            String group = matcher.group(1);
            String group2 = matcher.group(2);
            if (group2.length() > 0) {
                String[] split = group2.split(JmConst.COMMA);
                ArrayList arrayList = new ArrayList();
                for (String str2 : split) {
                    if (str2.trim().length() == 0) {
                        arrayList.add("nil");
                    } else {
                        arrayList.add(str2);
                    }
                }
                return group + "(" + String.join(JmConst.COMMA, arrayList) + JmConst.RIGHT_BRACKET;
            }
            return group + "()";
        }
        return str;
    }

    /* renamed from: e */
    public static String lowercaseFunctionName(String str) {
        Matcher matcher = Pattern.compile("^([a-zA-Z]+)(\\(.*\\))$").matcher(str);
        if (matcher.find()) {
            str = matcher.group(1).toLowerCase() + matcher.group(2);
        }
        return str;
    }

    /* renamed from: a */
    public static String processExpression(String str, Integer num, Map<String, Object> map) {
        if (str == null || JmConst.STRING_EMPTY.equals(str)) {
            return JmConst.STRING_EMPTY;
        }
        if (num != null && JmConst.QUERY_MODE_RANGE.equals(num)) {
            String[] split = str.split(JmConst.JSON_CELL_TXT_SORT_SUFFIX);
            String str2 = JmConst.STRING_EMPTY;
            String str3 = JmConst.STRING_EMPTY;
            if (split.length > 0) {
                str2 = evaluateExpression(split[0].trim(), map);
            }
            if (split.length > 1) {
                str3 = evaluateExpression(split[1].trim(), map);
            }
            return str2 + CommonConstant.PIPLE + str3;
        }
        return evaluateExpression(str, map);
    }

    /* renamed from: a */
    public static String evaluateExpression(String str, Map<String, Object> map) {
        if (str == null) {
            return str;
        }
        String trim = str.trim();
        if (trim.startsWith("=")) {
            String replace = trim.replace("=", JmConst.STRING_EMPTY);
            if (OkConvertUtils.isEmpty(replace)) {
                return trim;
            }
            try {
                return EVALUATOR_INSTANCE.compile(replace, true).execute(new HashMap(5)).toString();
            } catch (UnsupportedFeatureException e) {
                log.error("使用了不支持的表达式功能{}", e.getMessage(), e);
                return trim;
            }
        }
        if (trim.startsWith("#") && map != null) {
            String substring = trim.substring(2, trim.length() - 1);
            if (map.get(substring) != null) {
                return map.get(substring).toString();
            }
        }
        return trim;
    }
}
