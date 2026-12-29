package org.jeecg.modules.jmreport.desreport.express;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.math.BigDecimal;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.util.PatternConst;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: ExpressHandler.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.express.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/a.class */
public class ExpressHandler {

    /* renamed from: b */
    private static final Logger log = LoggerFactory.getLogger(ExpressHandler.class);

    /* renamed from: a */
    public static final String CELL_REFERENCE_PATTERN = "([A-Z]+)([0-9]+)";

    /* renamed from: c */
    private JSONObject rows;

    /* renamed from: d */
    private JSONArray styles;

    /* renamed from: e */
    private Map<String, Script> scriptMap;

    /* renamed from: f */
    private Map<String, Object> cache;

    /* renamed from: g */
    private Map<String, Integer> counter;

    /* renamed from: h */
    private Set<String> funcRow;

    /* renamed from: i */
    private List<String> errorCellList;

    public void setRows(JSONObject rows) {
        this.rows = rows;
    }

    public void setStyles(JSONArray styles) {
        this.styles = styles;
    }

    public void setScriptMap(Map<String, Script> scriptMap) {
        this.scriptMap = scriptMap;
    }

    public void setCache(Map<String, Object> cache) {
        this.cache = cache;
    }

    public void setCounter(Map<String, Integer> counter) {
        this.counter = counter;
    }

    public void setFuncRow(Set<String> funcRow) {
        this.funcRow = funcRow;
    }

    public void setErrorCellList(List<String> errorCellList) {
        this.errorCellList = errorCellList;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof ExpressHandler)) {
            return false;
        }
        ExpressHandler expressHandler = (ExpressHandler) o;
        if (!expressHandler.m621a(this)) {
            return false;
        }
        JSONObject rows = getRows();
        JSONObject rows2 = expressHandler.getRows();
        if (rows == null) {
            if (rows2 != null) {
                return false;
            }
        } else if (!rows.equals(rows2)) {
            return false;
        }
        JSONArray styles = getStyles();
        JSONArray styles2 = expressHandler.getStyles();
        if (styles == null) {
            if (styles2 != null) {
                return false;
            }
        } else if (!styles.equals(styles2)) {
            return false;
        }
        Map<String, Script> scriptMap = getScriptMap();
        Map<String, Script> scriptMap2 = expressHandler.getScriptMap();
        if (scriptMap == null) {
            if (scriptMap2 != null) {
                return false;
            }
        } else if (!scriptMap.equals(scriptMap2)) {
            return false;
        }
        Map<String, Object> cache = getCache();
        Map<String, Object> cache2 = expressHandler.getCache();
        if (cache == null) {
            if (cache2 != null) {
                return false;
            }
        } else if (!cache.equals(cache2)) {
            return false;
        }
        Map<String, Integer> counter = getCounter();
        Map<String, Integer> counter2 = expressHandler.getCounter();
        if (counter == null) {
            if (counter2 != null) {
                return false;
            }
        } else if (!counter.equals(counter2)) {
            return false;
        }
        Set<String> funcRow = getFuncRow();
        Set<String> funcRow2 = expressHandler.getFuncRow();
        if (funcRow == null) {
            if (funcRow2 != null) {
                return false;
            }
        } else if (!funcRow.equals(funcRow2)) {
            return false;
        }
        List<String> errorCellList = getErrorCellList();
        List<String> errorCellList2 = expressHandler.getErrorCellList();
        return errorCellList == null ? errorCellList2 == null : errorCellList.equals(errorCellList2);
    }

    /* renamed from: a */
    protected boolean m621a(Object obj) {
        return obj instanceof ExpressHandler;
    }

    public int hashCode() {
        JSONObject rows = getRows();
        int hashCode = (1 * 59) + (rows == null ? 43 : rows.hashCode());
        JSONArray styles = getStyles();
        int hashCode2 = (hashCode * 59) + (styles == null ? 43 : styles.hashCode());
        Map<String, Script> scriptMap = getScriptMap();
        int hashCode3 = (hashCode2 * 59) + (scriptMap == null ? 43 : scriptMap.hashCode());
        Map<String, Object> cache = getCache();
        int hashCode4 = (hashCode3 * 59) + (cache == null ? 43 : cache.hashCode());
        Map<String, Integer> counter = getCounter();
        int hashCode5 = (hashCode4 * 59) + (counter == null ? 43 : counter.hashCode());
        Set<String> funcRow = getFuncRow();
        int hashCode6 = (hashCode5 * 59) + (funcRow == null ? 43 : funcRow.hashCode());
        List<String> errorCellList = getErrorCellList();
        return (hashCode6 * 59) + (errorCellList == null ? 43 : errorCellList.hashCode());
    }

    public String toString() {
        return "ExpressHandler(rows=" + getRows() + ", styles=" + getStyles() + ", scriptMap=" + getScriptMap() + ", cache=" + getCache() + ", counter=" + getCounter() + ", funcRow=" + getFuncRow() + ", errorCellList=" + getErrorCellList() + JmConst.RIGHT_BRACKET;
    }

    public JSONObject getRows() {
        return this.rows;
    }

    public JSONArray getStyles() {
        return this.styles;
    }

    public Map<String, Script> getScriptMap() {
        return this.scriptMap;
    }

    public Map<String, Object> getCache() {
        return this.cache;
    }

    public Map<String, Integer> getCounter() {
        return this.counter;
    }

    public Set<String> getFuncRow() {
        return this.funcRow;
    }

    public List<String> getErrorCellList() {
        return this.errorCellList;
    }

    public ExpressHandler() {
    }

    public ExpressHandler(JSONObject jSONObject) {
        this.rows = jSONObject.getJSONObject(JmConst.JSON_ROWS);
        this.styles = jSONObject.getJSONArray(JmConst.JSON_STYLES);
        this.scriptMap = new LinkedHashMap(5);
        this.cache = new HashMap(5);
        this.counter = new HashMap(5);
        this.funcRow = new HashSet();
        this.errorCellList = new ArrayList(5);
        initializeRows();
        initializeScriptMap();
        processScriptMap();
    }

    /* renamed from: c */
    private void initializeRows() {
        String string;
        String m605b;
        for (String str : this.rows.keySet()) {
            if (!"len".equals(str) && !JmConst.JSON_CELLS.equals(str) && !"height".equals(str) && !JmConst.IS_DRAG.equals(str) && Integer.valueOf(Integer.parseInt(str)).intValue() >= 0) {
                String string2 = this.rows.getString(str);
                if (string2.contains("=") || string2.contains(JmConst.JSON_CELL_SUBTOTAL_TEXT)) {
                    JSONObject jSONObject = this.rows.getJSONObject(str);
                    if (jSONObject.containsKey(JmConst.JSON_CELLS)) {
                        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
                        for (String str2 : jSONObject2.keySet()) {
                            JSONObject jSONObject3 = jSONObject2.getJSONObject(str2);
                            if (!OkConvertUtils.isEmpty(jSONObject3) && (string = jSONObject3.getString("text")) != null && !string.isEmpty()) {
                                String trim = string.trim();
                                Matcher matcher = Pattern.compile("^([^=]*)(=[A-Z_.a-z0-9]*\\(.*\\))(([*/+\\-][0-9]+)*)(.*)").matcher(trim);
                                if (matcher.find()) {
                                    String group = matcher.group(2);
                                    if (ExpressUtil.FUNCTION_LIST.contains(group.substring(group.startsWith("=") ? 1 : 0, group.indexOf("(")).toLowerCase())) {
                                        String group2 = matcher.group(1);
                                        String group3 = matcher.group(3);
                                        jSONObject3.put(JmConst.JSON_CELL_JOINT_EXP_TEMP_TXT, group2 + JmConst.JSON_CELL_JOINT_EMP_PLACEHOLDER + matcher.group(5));
                                        trim = group.trim() + group3.trim();
                                        jSONObject3.put("text", trim);
                                    }
                                }
                                if (trim.startsWith("=")) {
                                    if(str2.equals("8") && str.equals("8")) {
                                        System.out.println("8");
                                    }
                                    Script m595a = ExpressUtil.createScript(str, str2, trim);
                                    m595a.m629a(getDecimalPlaces(jSONObject3));
                                    Integer integer = jSONObject3.getInteger(JmConst.CELL_STYLE);
                                    if (integer != null) {
                                        m595a.m628a(this.styles.getJSONObject(integer.intValue()));
                                    }
                                    if (jSONObject3.containsKey("decimalPlaces")) {
                                        m595a.setDecimalPlaces(jSONObject3.getInteger("decimalPlaces"));
                                    }
                                    if (jSONObject3.getBooleanValue(JmConst.JSON_CELL_CALCFUNC)) {
                                        m595a.setCalcFunc(jSONObject3.getBooleanValue(JmConst.JSON_CELL_CALCFUNC));
                                    }
                                    this.scriptMap.put(str + CommonConstant.UNDERSCORE + str2, m595a);
                                } else {
                                    if (jSONObject3.containsKey(JmConst.CELL_STYLE) && (m605b = getCellText(jSONObject3)) != null) {
                                        jSONObject3.put("text", m605b);
                                    }
                                    if (OkConvertUtils.getString(jSONObject3.get(JmConst.JSON_CELL_SUBTOTAL_TEXT), "合计").equals(trim)) {
                                        this.funcRow.add(str);
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    /* renamed from: b */
    private String getCellText(JSONObject jSONObject) {
        Integer integer = jSONObject.getInteger(JmConst.CELL_STYLE);
        if (integer == null || this.styles == null || this.styles.size() <= integer.intValue()) {
            return null;
        }
        JSONObject jSONObject2 = this.styles.getJSONObject(integer.intValue());
        if (jSONObject2.containsKey(JmConst.JSON_FORMAT)) {
            String string = jSONObject2.getString(JmConst.JSON_FORMAT);
            if (JmConst.CELL_FORMAT_PERCENT.equals(string) || "number".equals(string) || JmConst.CELL_FORMAT_USD.equals(string) || JmConst.CELL_FORMAT_RMB.equals(string) || JmConst.CELL_FORMAT_EUR.equals(string)) {
                String string2 = jSONObject.getString("text");
                if (OkConvertUtils.isNotEmpty(string2) && ExpressUtil.isValidNumber(string2)) {
                    BigDecimal bigDecimal = new BigDecimal(string2);
                    if (jSONObject.containsKey("decimalPlaces")) {
                        Object obj = jSONObject.get("decimalPlaces");
                        if (OkConvertUtils.isNotEmpty(obj)) {
                            int parseInt = Integer.parseInt(obj.toString());
                            if (JmConst.CELL_FORMAT_PERCENT.equals(string)) {
                                parseInt += 2;
                            }
                            bigDecimal = bigDecimal.setScale(parseInt, 4);
                        }
                    }
                    return bigDecimal.toPlainString();
                }
                return null;
            }
            return null;
        }
        return null;
    }

    /* renamed from: a */
    public Integer getDecimalPlaces(JSONObject jSONObject) {
        Integer num = null;
        Integer integer = jSONObject.getInteger(JmConst.CELL_STYLE);
        if (integer != null) {
            JSONObject jSONObject2 = this.styles.getJSONObject(integer.intValue());
            if (jSONObject2.containsKey(JmConst.JSON_FORMAT) && "number".equals(jSONObject2.getString(JmConst.JSON_FORMAT)) && jSONObject.containsKey("decimalPlaces")) {
                num = jSONObject.getInteger("decimalPlaces");
            }
        }
        return num;
    }

    /* renamed from: a */
    public void initializeScriptMap() {
        Iterator<String> it = this.scriptMap.keySet().iterator();
        while (it.hasNext()) {
            processScriptRecursively(this.scriptMap, it.next());
        }
    }

    /* renamed from: b */
    public void processScriptMap() {
        Iterator<String> it = this.scriptMap.keySet().iterator();
        while (it.hasNext()) {
            Script script = this.scriptMap.get(it.next());
            updateCellContent(script.getRow(), script.getCol(), script);
        }
    }

    /* renamed from: a */
    private void processScriptRecursively(Map<String, Script> map, String str) {
        Script script = map.get(str);
        if (!script.m633d()) {
            Map<String, Object> env = script.getEnv();
            String rowNumKey = script.getRowNumKey();
            if (rowNumKey != null && !JmConst.STRING_EMPTY.equals(rowNumKey)) {
                Integer num = this.counter.get(rowNumKey);
                if (num == null) {
                    this.counter.put(rowNumKey, 1);
                    env.put("index", Integer.valueOf(isRowEmpty(str) ? 0 : 1));
                } else {
                    int intValue = Integer.valueOf(Integer.parseInt(num.toString())).intValue() + 1;
                    this.counter.put(rowNumKey, Integer.valueOf(intValue));
                    env.put("index", Integer.valueOf(intValue));
                }
            } else {
                List<String> arrayList = new ArrayList<>();
                for (String str2 : env.keySet()) {
                    String[] m613b = parseCellReference(str2);
                    String str3 = m613b[0];
                    String str4 = m613b[1];
                    JSONObject m614a = getCell(str3, str4);
                    if (m614a != null && this.funcRow.contains(str3) && !script.m636g()) {
                        arrayList.add(str2);
                    }
                    String str5 = str3 + CommonConstant.UNDERSCORE + str4;
                    Object obj = null;
                    if (this.cache.get(str5) == null) {
                        Script script2 = map.get(str5);
                        if (script2 == null) {
                            if (m614a != null && m614a.containsKey("text")) {
                                obj = !script.m634e() ? m614a.getString("text") : convertTextToBigDecimal(m614a);
                            }
                        } else {
                            if (!script2.m633d()) {
                                processScriptRecursively(map, str5);
                            }
                            obj = script2.getVal();
                        }
                    } else {
                        obj = this.cache.get(str5);
                    }
                    processCellValue(m614a, obj, str5, env, str2, arrayList, script);
                }
                env.put("ignore", arrayList);
            }
            ExpressUtil.executeScript(script);
            if (script.m635f()) {
                logExpressionError(script);
            }
        }
    }

    /* renamed from: a */
    private void logExpressionError(Script script) {
        String str = ExpressUtil.convertNumberToColumn(Integer.parseInt(script.getCol()) + 1) + (Integer.parseInt(script.getRow()) + 1);
        log.error("表达式处理出错，单元格：" + str);
        this.errorCellList.add(str);
    }

    /* renamed from: c */
    private Object convertTextToBigDecimal(JSONObject jSONObject) {
        Object obj = jSONObject.get("text");
        if (OkConvertUtils.isNotEmpty(obj)) {
            String obj2 = obj.toString();
            if (ExpressUtil.isValidNumber(obj2)) {
                obj = new BigDecimal(obj2);
            }
        }
        return obj;
    }

    /* renamed from: a */
    private boolean isRowEmpty(String str) {
        String string;
        JSONObject jSONObject = this.rows;
        String[] split = str.split(CommonConstant.UNDERSCORE);
        JSONObject jSONObject2 = ((JSONObject) jSONObject.get(split[0])).getJSONObject(JmConst.JSON_CELLS);
        for (String str2 : jSONObject2.keySet()) {
            if (split.length != 2 || !split[1].equals(str2)) {
                JSONObject jSONObject3 = jSONObject2.getJSONObject(str2);
                if (null != jSONObject3 && (string = jSONObject3.getString("text")) != null && !JmConst.STRING_EMPTY.equals(string)) {
                    return false;
                }
            }
        }
        return true;
    }

    /* renamed from: b */
    private String[] parseCellReference(String str) {
        Matcher matcher = Pattern.compile(CELL_REFERENCE_PATTERN).matcher(str);
        String[] strArr = new String[2];
        if (matcher.find()) {
            String group = matcher.group(1);
            String group2 = matcher.group(2);
            strArr[1] = String.valueOf(ExpressUtil.convertColumnToNumber(group) - 1);
            strArr[0] = String.valueOf(Integer.parseInt(group2) - 1);
        }
        return strArr;
    }

    /* renamed from: a */
    private JSONObject getCell(String str, String str2) {
        JSONObject jSONObject = this.rows.getJSONObject(str);
        if (jSONObject != null && jSONObject.containsKey(JmConst.JSON_CELLS)) {
            return jSONObject.getJSONObject(JmConst.JSON_CELLS).getJSONObject(str2);
        }
        return null;
    }

    /* renamed from: a */
    private void setCellStyle(JSONObject jSONObject, Script script) {
        JSONObject jSONObject2 = new JSONObject();
        Integer integer = jSONObject.getInteger(JmConst.CELL_STYLE);
        if (integer != null) {
            jSONObject2 = JSON.parseObject(this.styles.getJSONObject(integer.intValue()).toJSONString());
        }
        String color = script.getColor();
        if (color != null && !JmConst.STRING_EMPTY.equals(color)) {
            jSONObject2.put(JmConst.COLOR, color);
        }
        String background = script.getBackground();
        if (background != null && !JmConst.STRING_EMPTY.equals(background)) {
            jSONObject2.put(JmConst.BG_COLOR, background);
        }
        int m616d = getStyleIndex(jSONObject2);
        if (m616d < 0) {
            m616d = this.styles.size();
            this.styles.add(jSONObject2);
        }
        jSONObject.put(JmConst.CELL_STYLE, Integer.valueOf(m616d));
    }

    /* renamed from: d */
    private int getStyleIndex(JSONObject jSONObject) {
        int size = this.styles.size();
        if (size > 0) {
            String jSONString = jSONObject.toJSONString();
            for (int i = 0; i < size; i++) {
                if (jSONString.equals(this.styles.getJSONObject(i).toJSONString())) {
                    return i;
                }
            }
            return -1;
        }
        return -1;
    }

    /* renamed from: a */
    private void updateCellContent(String str, String str2, Script script) {
        JSONObject jSONObject;
        JSONObject jSONObject2;
        JSONObject jSONObject3 = this.rows.getJSONObject(str);
        if (jSONObject3 != null && jSONObject3.containsKey(JmConst.JSON_CELLS) && (jSONObject2 = (jSONObject = jSONObject3.getJSONObject(JmConst.JSON_CELLS)).getJSONObject(str2)) != null) {
            String styleLevel = script.getStyleLevel();
            if (styleLevel != null && !JmConst.STRING_EMPTY.equals(styleLevel)) {
                if (JmConst.JSON_ROW.equals(styleLevel)) {
                    Iterator it = jSONObject.keySet().iterator();
                    while (it.hasNext()) {
                        setCellStyle(jSONObject.getJSONObject((String) it.next()), script);
                    }
                } else {
                    setCellStyle(jSONObject2, script);
                }
            }
            String string = jSONObject2.getString("text");
            String content = script.getContent();
            if (jSONObject2.containsKey(JmConst.JSON_CELL_JOINT_EXP_TEMP_TXT) && OkConvertUtils.isNotEmpty(jSONObject2.get(JmConst.JSON_CELL_JOINT_EXP_TEMP_TXT))) {
                String string2 = jSONObject2.getString(JmConst.JSON_CELL_JOINT_EXP_TEMP_TXT);
                if (null == content) {
                    content = JmConst.STRING_EMPTY;
                }
                jSONObject2.put("text", string2.replace(JmConst.JSON_CELL_JOINT_EMP_PLACEHOLDER, content));
            } else {
                jSONObject2.put("text", content);
            }
            String m605b = getCellText(jSONObject2);
            if (m605b != null) {
                jSONObject2.put("text", m605b);
            }
            if (string.length() < 20) {
                jSONObject2.put("exp", string);
            }
        }
    }

    /* renamed from: b */
    private String formatDate(String str, String str2) {
        if (PatternConst.f668a.matcher(str).find()) {
            Calendar calendar = Calendar.getInstance();
            calendar.setTimeInMillis(Long.parseLong(str));
            return new SimpleDateFormat(str2).format(calendar.getTime());
        }
        return str;
    }

    /* renamed from: c */
    private String formatPercentage(String str) {
        DecimalFormat decimalFormat = new DecimalFormat("#0.00");
        BigDecimal bigDecimal = new BigDecimal(str);
        bigDecimal.multiply(new BigDecimal(100));
        return decimalFormat.format(bigDecimal) + "%";
    }

    /* renamed from: a */
    private void processCellValue(JSONObject jSONObject, Object obj, String str, Map<String, Object> map, String str2, List<String> list, Script script) {
        boolean z = false;
        Boolean bool = null;
        boolean z2 = false;
        if (null != jSONObject && null != jSONObject.get(JmConst.JSON_CELL_FILTER_NEGATIVE)) {
            z = jSONObject.getBooleanValue(JmConst.JSON_CELL_FILTER_NEGATIVE);
        }
        if (null != jSONObject && null != jSONObject.get(JmConst.JSON_CELL_FILTER_EMPTY_VALUE)) {
            bool = Boolean.valueOf(jSONObject.getBooleanValue(JmConst.JSON_CELL_FILTER_EMPTY_VALUE));
        }
        if (null != jSONObject && null != jSONObject.get(JmConst.JSON_CELL_NO_CALCULATE)) {
            z2 = jSONObject.getBooleanValue(JmConst.JSON_CELL_NO_CALCULATE);
        }
        if (obj != null && !JmConst.STRING_EMPTY.equals(obj.toString())) {
            if (z && ExpressUtil.isValidNumber(obj.toString())) {
                if (!PatternConst.f677j.matcher(obj.toString()).matches()) {
                    this.cache.put(str, obj);
                    map.put(str2, obj);
                }
            } else {
                if (jSONObject != null && jSONObject.containsKey(JmConst.CELL_STYLE) && 1 == jSONObject.getIntValue(JmConst.CELL_STYLE) && ExpressUtil.isValidNumber(obj.toString())) {
                    obj = Double.valueOf(Double.parseDouble(obj.toString()));
                }
                this.cache.put(str, obj);
                map.put(str2, obj);
            }
        } else {
            String text = script.getText();
            if (null != bool) {
                if (!bool.booleanValue()) {
                    if (OkConvertUtils.isNotEmpty(text) && text.toUpperCase().contains(JmConst.COUNTNZ)) {
                        this.cache.put(str, obj);
                        map.put(str2, JmConst.STRING_EMPTY);
                    } else {
                        this.cache.put(str, obj);
                        map.put(str2, 0);
                    }
                } else if (map.containsKey(str2)) {
                    list.add(str2);
                }
            } else if (OkConvertUtils.isNotEmpty(text) && text.toUpperCase().contains(JmConst.COUNTNZ)) {
                this.cache.put(str, obj);
                map.put(str2, JmConst.STRING_EMPTY);
            }
        }
        if (z2) {
            list.add(str2);
        }
    }
}
