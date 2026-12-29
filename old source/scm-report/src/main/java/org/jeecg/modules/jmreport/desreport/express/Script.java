package org.jeecg.modules.jmreport.desreport.express;

import com.alibaba.fastjson2.JSONObject;
import java.util.HashMap;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: Script.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.express.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/b.class */
public class Script {

    /* renamed from: a */
    private String text;

    /* renamed from: b */
    private String expression;

    /* renamed from: c */
    private boolean isFile;

    /* renamed from: d */
    private Map<String, Object> env;

    /* renamed from: e */
    private Integer decimalPlaces;

    /* renamed from: f */
    private String format;

    /* renamed from: g */
    private boolean isNumberFormat;

    /* renamed from: h */
    private String content;

    /* renamed from: i */
    private Object val;

    /* renamed from: j */
    private String row;

    /* renamed from: k */
    private String col;

    /* renamed from: l */
    private boolean init;

    /* renamed from: m */
    private boolean resolve;

    /* renamed from: n */
    private String rowNumKey;

    /* renamed from: o */
    private String color;

    /* renamed from: p */
    private String background;

    /* renamed from: q */
    private String styleLevel;

    /* renamed from: r */
    private boolean argIsNumber;

    /* renamed from: s */
    private boolean error;

    /* renamed from: t */
    private boolean calcFunc;

    public void setText(String text) {
        this.text = text;
    }

    public void setExpression(String expression) {
        this.expression = expression;
    }

    public void setFile(boolean isFile) {
        this.isFile = isFile;
    }

    public void setEnv(Map<String, Object> env) {
        this.env = env;
    }

    public void setDecimalPlaces(Integer decimalPlaces) {
        this.decimalPlaces = decimalPlaces;
    }

    public void setFormat(String format) {
        this.format = format;
    }

    public void setNumberFormat(boolean isNumberFormat) {
        this.isNumberFormat = isNumberFormat;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public void setVal(Object val) {
        this.val = val;
    }

    public void setRow(String row) {
        this.row = row;
    }

    public void setCol(String col) {
        this.col = col;
    }

    public void setInit(boolean init) {
        this.init = init;
    }

    public void setResolve(boolean resolve) {
        this.resolve = resolve;
    }

    public void setRowNumKey(String rowNumKey) {
        this.rowNumKey = rowNumKey;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public void setBackground(String background) {
        this.background = background;
    }

    public void setStyleLevel(String styleLevel) {
        this.styleLevel = styleLevel;
    }

    public void setArgIsNumber(boolean argIsNumber) {
        this.argIsNumber = argIsNumber;
    }

    public void setError(boolean error) {
        this.error = error;
    }

    public void setCalcFunc(boolean calcFunc) {
        this.calcFunc = calcFunc;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof Script)) {
            return false;
        }
        Script script = (Script) o;
        if (!script.m637a(this) || m630a() != script.m630a() || m631b() != script.m631b() || m632c() != script.m632c() || m633d() != script.m633d() || m634e() != script.m634e() || m635f() != script.m635f() || m636g() != script.m636g()) {
            return false;
        }
        Integer decimalPlaces = getDecimalPlaces();
        Integer decimalPlaces2 = script.getDecimalPlaces();
        if (decimalPlaces == null) {
            if (decimalPlaces2 != null) {
                return false;
            }
        } else if (!decimalPlaces.equals(decimalPlaces2)) {
            return false;
        }
        String text = getText();
        String text2 = script.getText();
        if (text == null) {
            if (text2 != null) {
                return false;
            }
        } else if (!text.equals(text2)) {
            return false;
        }
        String expression = getExpression();
        String expression2 = script.getExpression();
        if (expression == null) {
            if (expression2 != null) {
                return false;
            }
        } else if (!expression.equals(expression2)) {
            return false;
        }
        Map<String, Object> env = getEnv();
        Map<String, Object> env2 = script.getEnv();
        if (env == null) {
            if (env2 != null) {
                return false;
            }
        } else if (!env.equals(env2)) {
            return false;
        }
        String format = getFormat();
        String format2 = script.getFormat();
        if (format == null) {
            if (format2 != null) {
                return false;
            }
        } else if (!format.equals(format2)) {
            return false;
        }
        String content = getContent();
        String content2 = script.getContent();
        if (content == null) {
            if (content2 != null) {
                return false;
            }
        } else if (!content.equals(content2)) {
            return false;
        }
        Object val = getVal();
        Object val2 = script.getVal();
        if (val == null) {
            if (val2 != null) {
                return false;
            }
        } else if (!val.equals(val2)) {
            return false;
        }
        String row = getRow();
        String row2 = script.getRow();
        if (row == null) {
            if (row2 != null) {
                return false;
            }
        } else if (!row.equals(row2)) {
            return false;
        }
        String col = getCol();
        String col2 = script.getCol();
        if (col == null) {
            if (col2 != null) {
                return false;
            }
        } else if (!col.equals(col2)) {
            return false;
        }
        String rowNumKey = getRowNumKey();
        String rowNumKey2 = script.getRowNumKey();
        if (rowNumKey == null) {
            if (rowNumKey2 != null) {
                return false;
            }
        } else if (!rowNumKey.equals(rowNumKey2)) {
            return false;
        }
        String color = getColor();
        String color2 = script.getColor();
        if (color == null) {
            if (color2 != null) {
                return false;
            }
        } else if (!color.equals(color2)) {
            return false;
        }
        String background = getBackground();
        String background2 = script.getBackground();
        if (background == null) {
            if (background2 != null) {
                return false;
            }
        } else if (!background.equals(background2)) {
            return false;
        }
        String styleLevel = getStyleLevel();
        String styleLevel2 = script.getStyleLevel();
        return styleLevel == null ? styleLevel2 == null : styleLevel.equals(styleLevel2);
    }

    /* renamed from: a */
    protected boolean m637a(Object obj) {
        return obj instanceof Script;
    }

    public int hashCode() {
        int i = (((((((((((((1 * 59) + (m630a() ? 79 : 97)) * 59) + (m631b() ? 79 : 97)) * 59) + (m632c() ? 79 : 97)) * 59) + (m633d() ? 79 : 97)) * 59) + (m634e() ? 79 : 97)) * 59) + (m635f() ? 79 : 97)) * 59) + (m636g() ? 79 : 97);
        Integer decimalPlaces = getDecimalPlaces();
        int hashCode = (i * 59) + (decimalPlaces == null ? 43 : decimalPlaces.hashCode());
        String text = getText();
        int hashCode2 = (hashCode * 59) + (text == null ? 43 : text.hashCode());
        String expression = getExpression();
        int hashCode3 = (hashCode2 * 59) + (expression == null ? 43 : expression.hashCode());
        Map<String, Object> env = getEnv();
        int hashCode4 = (hashCode3 * 59) + (env == null ? 43 : env.hashCode());
        String format = getFormat();
        int hashCode5 = (hashCode4 * 59) + (format == null ? 43 : format.hashCode());
        String content = getContent();
        int hashCode6 = (hashCode5 * 59) + (content == null ? 43 : content.hashCode());
        Object val = getVal();
        int hashCode7 = (hashCode6 * 59) + (val == null ? 43 : val.hashCode());
        String row = getRow();
        int hashCode8 = (hashCode7 * 59) + (row == null ? 43 : row.hashCode());
        String col = getCol();
        int hashCode9 = (hashCode8 * 59) + (col == null ? 43 : col.hashCode());
        String rowNumKey = getRowNumKey();
        int hashCode10 = (hashCode9 * 59) + (rowNumKey == null ? 43 : rowNumKey.hashCode());
        String color = getColor();
        int hashCode11 = (hashCode10 * 59) + (color == null ? 43 : color.hashCode());
        String background = getBackground();
        int hashCode12 = (hashCode11 * 59) + (background == null ? 43 : background.hashCode());
        String styleLevel = getStyleLevel();
        return (hashCode12 * 59) + (styleLevel == null ? 43 : styleLevel.hashCode());
    }

    public String toString() {
        return "Script(text=" + getText() + ", expression=" + getExpression() + ", isFile=" + m630a() + ", env=" + getEnv() + ", decimalPlaces=" + getDecimalPlaces() + ", format=" + getFormat() + ", isNumberFormat=" + m631b() + ", content=" + getContent() + ", val=" + getVal() + ", row=" + getRow() + ", col=" + getCol() + ", init=" + m632c() + ", resolve=" + m633d() + ", rowNumKey=" + getRowNumKey() + ", color=" + getColor() + ", background=" + getBackground() + ", styleLevel=" + getStyleLevel() + ", argIsNumber=" + m634e() + ", error=" + m635f() + ", calcFunc=" + m636g() + JmConst.RIGHT_BRACKET;
    }

    public String getText() {
        return this.text;
    }

    public String getExpression() {
        return this.expression;
    }

    /* renamed from: a */
    public boolean m630a() {
        return this.isFile;
    }

    public Map<String, Object> getEnv() {
        return this.env;
    }

    public Integer getDecimalPlaces() {
        return this.decimalPlaces;
    }

    public String getFormat() {
        return this.format;
    }

    /* renamed from: b */
    public boolean m631b() {
        return this.isNumberFormat;
    }

    public String getContent() {
        return this.content;
    }

    public Object getVal() {
        return this.val;
    }

    public String getRow() {
        return this.row;
    }

    public String getCol() {
        return this.col;
    }

    /* renamed from: c */
    public boolean m632c() {
        return this.init;
    }

    /* renamed from: d */
    public boolean m633d() {
        return this.resolve;
    }

    public String getRowNumKey() {
        return this.rowNumKey;
    }

    public String getColor() {
        return this.color;
    }

    public String getBackground() {
        return this.background;
    }

    public String getStyleLevel() {
        return this.styleLevel;
    }

    /* renamed from: e */
    public boolean m634e() {
        return this.argIsNumber;
    }

    /* renamed from: f */
    public boolean m635f() {
        return this.error;
    }

    /* renamed from: g */
    public boolean m636g() {
        return this.calcFunc;
    }

    public Script() {
        this.error = false;
        this.calcFunc = false;
    }

    public Script(String str, String str2, String str3) {
        this.error = false;
        this.calcFunc = false;
        this.row = str;
        this.col = str2;
        this.text = str3;
        this.init = false;
        this.resolve = false;
        this.env = new HashMap(5);
        this.argIsNumber = false;
        this.error = false;
    }

    /* renamed from: a */
    public void m628a(JSONObject jSONObject) {
        if (jSONObject != null && jSONObject.containsKey(JmConst.JSON_FORMAT)) {
            this.format = jSONObject.getString(JmConst.JSON_FORMAT);
            this.isNumberFormat = "number".equals(this.format);
        }
    }

    /* renamed from: a */
    public void m629a(Integer num) {
        if (num != null) {
            this.env.put(ExpressUtil.DECIMAL_SCALE, num);
        }
    }
}
