package org.jeecg.modules.jmreport.desreport.p011b.p014b;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.pdf.PdfPCell;
import java.awt.Color;
import java.util.Arrays;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;

/* compiled from: OpenPdfStyle.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.b.b.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/b/b/b.class */
public class OpenPdfStyle {

    /* renamed from: m */
    private float ratio;

    /* renamed from: n */
    private String format;

    /* renamed from: a */
//    public static final double f388a = 0.52d;

    /* renamed from: b */
    private String bgColor = JmConst.STRING_EMPTY;

    /* renamed from: c */
    private String align = JmConst.LEFT;

    /* renamed from: d */
    private String valign = JmConst.MIDDLE;

    /* renamed from: h */
    private String textColor = "#0a0a0a";

    /* renamed from: e */
    private boolean textWrap = false;

    /* renamed from: f */
    private boolean strike = false;

    /* renamed from: g */
    private boolean underline = false;

    /* renamed from: i */
    private int fontSize = 10;

    /* renamed from: j */
    private boolean fontBold = false;

    /* renamed from: k */
    private boolean fontItalic = false;

    /* renamed from: l */
    private JSONObject border = null;

    public void setBgcolor(String bgcolor) {
        this.bgColor = bgcolor;
    }

    public void setAlign(String align) {
        this.align = align;
    }

    public void setValign(String valign) {
        this.valign = valign;
    }

    public void setTextwrap(boolean textwrap) {
        this.textWrap = textwrap;
    }

    public void setStrike(boolean strike) {
        this.strike = strike;
    }

    public void setUnderline(boolean underline) {
        this.underline = underline;
    }

    public void setColor(String color) {
        this.textColor = color;
    }

    public void setFontSize(int fontSize) {
        this.fontSize = fontSize;
    }

    public void setFontBold(boolean fontBold) {
        this.fontBold = fontBold;
    }

    public void setFontItalic(boolean fontItalic) {
        this.fontItalic = fontItalic;
    }

    public void setBorder(JSONObject border) {
        this.border = border;
    }

    public void setRatio(float ratio) {
        this.ratio = ratio;
    }

    public void setFormat(String format) {
        this.format = format;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof OpenPdfStyle)) {
            return false;
        }
        OpenPdfStyle openPdfStyle = (OpenPdfStyle) o;
        if (!openPdfStyle.m525a(this) || m520b() != openPdfStyle.m520b() || m521c() != openPdfStyle.m521c() || m522d() != openPdfStyle.m522d() || getFontSize() != openPdfStyle.getFontSize() || m523e() != openPdfStyle.m523e() || m524f() != openPdfStyle.m524f() || Float.compare(getRatio(), openPdfStyle.getRatio()) != 0) {
            return false;
        }
        String bgcolor = getBgcolor();
        String bgcolor2 = openPdfStyle.getBgcolor();
        if (bgcolor == null) {
            if (bgcolor2 != null) {
                return false;
            }
        } else if (!bgcolor.equals(bgcolor2)) {
            return false;
        }
        String align = getAlign();
        String align2 = openPdfStyle.getAlign();
        if (align == null) {
            if (align2 != null) {
                return false;
            }
        } else if (!align.equals(align2)) {
            return false;
        }
        String valign = getValign();
        String valign2 = openPdfStyle.getValign();
        if (valign == null) {
            if (valign2 != null) {
                return false;
            }
        } else if (!valign.equals(valign2)) {
            return false;
        }
        String color = getColor();
        String color2 = openPdfStyle.getColor();
        if (color == null) {
            if (color2 != null) {
                return false;
            }
        } else if (!color.equals(color2)) {
            return false;
        }
        JSONObject border = getBorder();
        JSONObject border2 = openPdfStyle.getBorder();
        if (border == null) {
            if (border2 != null) {
                return false;
            }
        } else if (!border.equals(border2)) {
            return false;
        }
        String format = getFormat();
        String format2 = openPdfStyle.getFormat();
        return format == null ? format2 == null : format.equals(format2);
    }

    /* renamed from: a */
    protected boolean m525a(Object obj) {
        return obj instanceof OpenPdfStyle;
    }

    public int hashCode() {
        int fontSize = (((((((((((((1 * 59) + (m520b() ? 79 : 97)) * 59) + (m521c() ? 79 : 97)) * 59) + (m522d() ? 79 : 97)) * 59) + getFontSize()) * 59) + (m523e() ? 79 : 97)) * 59) + (m524f() ? 79 : 97)) * 59) + Float.floatToIntBits(getRatio());
        String bgcolor = getBgcolor();
        int hashCode = (fontSize * 59) + (bgcolor == null ? 43 : bgcolor.hashCode());
        String align = getAlign();
        int hashCode2 = (hashCode * 59) + (align == null ? 43 : align.hashCode());
        String valign = getValign();
        int hashCode3 = (hashCode2 * 59) + (valign == null ? 43 : valign.hashCode());
        String color = getColor();
        int hashCode4 = (hashCode3 * 59) + (color == null ? 43 : color.hashCode());
        JSONObject border = getBorder();
        int hashCode5 = (hashCode4 * 59) + (border == null ? 43 : border.hashCode());
        String format = getFormat();
        return (hashCode5 * 59) + (format == null ? 43 : format.hashCode());
    }

    public String toString() {
        return "OpenPdfStyle(bgcolor=" + getBgcolor() + ", align=" + getAlign() + ", valign=" + getValign() + ", textwrap=" + m520b() + ", strike=" + m521c() + ", underline=" + m522d() + ", color=" + getColor() + ", fontSize=" + getFontSize() + ", fontBold=" + m523e() + ", fontItalic=" + m524f() + ", border=" + getBorder() + ", ratio=" + getRatio() + ", format=" + getFormat() + JmConst.RIGHT_BRACKET;
    }

    public String getBgcolor() {
        return this.bgColor;
    }

    public String getAlign() {
        return this.align;
    }

    public String getValign() {
        return this.valign;
    }

    /* renamed from: b */
    public boolean m520b() {
        return this.textWrap;
    }

    /* renamed from: c */
    public boolean m521c() {
        return this.strike;
    }

    /* renamed from: d */
    public boolean m522d() {
        return this.underline;
    }

    public String getColor() {
        return this.textColor;
    }

    public int getFontSize() {
        return this.fontSize;
    }

    /* renamed from: e */
    public boolean m523e() {
        return this.fontBold;
    }

    /* renamed from: f */
    public boolean m524f() {
        return this.fontItalic;
    }

    public JSONObject getBorder() {
        return this.border;
    }

    public float getRatio() {
        return this.ratio;
    }

    public String getFormat() {
        return this.format;
    }

    public OpenPdfStyle(float f, JSONObject jSONObject) {
        this.ratio = f;
        if (jSONObject != null) {
            m514a(jSONObject);
        }
    }

    /* renamed from: a */
    private void m514a(JSONObject jSONObject) {
        if (jSONObject.containsKey(JmConst.COLOR)) {
            this.textColor = jSONObject.getString(JmConst.COLOR);
        }
        if (jSONObject.containsKey(JmConst.BORDER)) {
            this.border = jSONObject.getJSONObject(JmConst.BORDER);
        }
        if (jSONObject.containsKey(JmConst.FONT)) {
            JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.FONT);
            if (jSONObject2.containsKey(JmConst.SIZE)) {
                this.fontSize = jSONObject2.getInteger(JmConst.SIZE).intValue();
            }
            if (jSONObject2.containsKey(JmConst.ITALIC)) {
                this.fontItalic = jSONObject2.getBoolean(JmConst.ITALIC).booleanValue();
            }
            if (jSONObject2.containsKey(JmConst.BOLD)) {
                this.fontBold = jSONObject2.getBoolean(JmConst.BOLD).booleanValue();
            }
        }
        if (jSONObject.containsKey(JmConst.BG_COLOR)) {
            this.bgColor = jSONObject.getString(JmConst.BG_COLOR);
        }
        if (jSONObject.containsKey(JmConst.UNDERLINE)) {
            this.underline = jSONObject.getBoolean(JmConst.UNDERLINE).booleanValue();
        }
        if (jSONObject.containsKey(JmConst.STRIKE)) {
            this.strike = jSONObject.getBoolean(JmConst.STRIKE).booleanValue();
        }
        if (jSONObject.containsKey(JmConst.ALIGN)) {
            this.align = jSONObject.getString(JmConst.ALIGN);
        }
        if (jSONObject.containsKey(JmConst.VALIGN)) {
            this.valign = jSONObject.getString(JmConst.VALIGN);
        }
        if (jSONObject.containsKey(JmConst.JSON_FORMAT)) {
            this.format = jSONObject.getString(JmConst.JSON_FORMAT);
        }
        if (jSONObject.containsKey("textwrap")) {
            this.textWrap = jSONObject.getBoolean("textwrap").booleanValue();
        }
    }

    /* renamed from: a */
    public float[] m515a(PdfPCell pdfPCell) {
        float[] fArr = {0.0f, 0.0f};
        if (JmConst.TOP.equals(this.valign)) {
            pdfPCell.setPaddingTop(5.0f);
            pdfPCell.setVerticalAlignment(4);
        } else if (JmConst.MIDDLE.equals(this.valign)) {
            pdfPCell.setVerticalAlignment(5);
        } else if (JmConst.BOTTOM.equals(this.valign)) {
            pdfPCell.setPaddingBottom(5.0f);
            pdfPCell.setVerticalAlignment(6);
        }
        if (JmConst.LEFT.equals(this.align)) {
            pdfPCell.setPaddingLeft(5.0f);
            pdfPCell.setHorizontalAlignment(0);
        } else if (JmConst.CENTER.equals(this.align)) {
            pdfPCell.setHorizontalAlignment(1);
        } else if ("right".equals(this.align)) {
            pdfPCell.setPaddingRight(5.0f);
            pdfPCell.setHorizontalAlignment(2);
        }
        if (this.border != null) {
            float f = 0.0f;
            float f2 = 0.0f;
            if (this.border.containsKey(JmConst.BOTTOM)) {
                pdfPCell.setBorderColorBottom(m516a(this.border.getJSONArray(JmConst.BOTTOM)));
                pdfPCell.setBorderWidthBottom(0.1f);
                f2 = (float) (0.0f + 0.5d);
            }
            if (this.border.containsKey(JmConst.TOP)) {
                pdfPCell.setBorderColorTop(m516a(this.border.getJSONArray(JmConst.BOTTOM)));
                pdfPCell.setBorderWidthTop(0.1f);
                f2 = (float) (f2 + 0.5d);
            }
            if (this.border.containsKey(JmConst.LEFT)) {
                pdfPCell.setBorderColorLeft(m516a(this.border.getJSONArray(JmConst.BOTTOM)));
                pdfPCell.setBorderWidthLeft(0.1f);
                f = (float) (0.0f + 0.5d);
            }
            if (this.border.containsKey("right")) {
                pdfPCell.setBorderColorRight(m516a(this.border.getJSONArray(JmConst.BOTTOM)));
                pdfPCell.setBorderWidthRight(0.1f);
                f = (float) (f + 0.5d);
            }
            fArr[0] = f;
            fArr[1] = f2;
        }
        return fArr;
    }

    /* renamed from: a */
    private Color m516a(JSONArray jSONArray) {
        if (OkConvertUtils.isNotEmpty(jSONArray)) {
            return m519a(jSONArray.getString(1));
        }
        return null;
    }

    /* renamed from: a */
    public Font m517a(PdfPCell pdfPCell, int i) {
        this.bgColor = this.bgColor == null ? JmConst.STRING_EMPTY : this.bgColor.trim();
        if (!Arrays.asList(JmConst.BG_WHITE).contains(this.bgColor)) {
            pdfPCell.setBackgroundColor(m519a(this.bgColor));
        }
        int i2 = (int) (i * 0.52d);
        Font font = FontFactory.getFont(JmConst.FONT_SONG, "Identity-H", true);
        if (i2 < this.fontSize && i2 > 0) {
            font.setSize(i2);
        } else {
            font.setSize(this.fontSize);
        }
        int i3 = 0;
        if (this.fontItalic) {
            i3 = 0 + 2;
        }
        if (this.fontBold) {
            i3++;
        }
        if (this.underline) {
            i3 += 4;
        }
        if (this.strike) {
            i3 += 8;
        }
        font.setStyle(i3);
        font.setColor(m519a(this.textColor));
        return font;
    }

    /* renamed from: a */
    public boolean m518a() {
        return this.border != null;
    }

    /* renamed from: a */
    public Color m519a(String str) {
        if (OkConvertUtils.isNotEmpty(str)) {
            String m1194k = JmReportUtil.getColorValue(str);
            if (OkConvertUtils.isNotEmpty(m1194k)) {
                String[] split = m1194k.split(JmConst.COMMA);
                return new Color(Integer.parseInt(split[0]), Integer.parseInt(split[1]), Integer.parseInt(split[2]));
            }
            return null;
        }
        return null;
    }
}
