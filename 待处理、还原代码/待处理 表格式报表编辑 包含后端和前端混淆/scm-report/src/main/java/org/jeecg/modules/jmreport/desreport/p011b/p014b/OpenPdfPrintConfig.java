package org.jeecg.modules.jmreport.desreport.p011b.p014b;

import com.alibaba.fastjson2.JSONObject;
import com.lowagie.text.Rectangle;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;

/* compiled from: OpenPdfPrintConfig.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.b.b.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/b/b/a.class */
public class OpenPdfPrintConfig {

    /* renamed from: a */
    private int height;

    /* renamed from: b */
    private int width;

    /* renamed from: c */
    private int marginX;

    /* renamed from: d */
    private int marginY;

    /* renamed from: e */
    private String paperType;

    /* renamed from: f */
    private boolean isBackend;

    /* renamed from: g */
    private boolean isPortrait;

    /* renamed from: h */
    private static final float MM_TO_PT = 2.8346f;

    /* renamed from: i */
    private Boolean paginationShow;

    /* renamed from: j */
    private String paginationLocation;

    /* renamed from: k */
    private Boolean watermarkShow;

    /* renamed from: l */
    private String watermarkText;

    /* renamed from: m */
    private String watermarkColor;

    /* renamed from: n */
    private Integer fontsize;

    /* renamed from: o */
    private Integer rotationAngle;

    public void setHeight(int height) {
        this.height = height;
    }

    public void setWidth(int width) {
        this.width = width;
    }

    public void setMarginX(int marginX) {
        this.marginX = marginX;
    }

    public void setMarginY(int marginY) {
        this.marginY = marginY;
    }

    public void setPaper(String paper) {
        this.paperType = paper;
    }

    public void setBackend(boolean isBackend) {
        this.isBackend = isBackend;
    }

    public void setPortrait(boolean isPortrait) {
        this.isPortrait = isPortrait;
    }

    public void setPaginationShow(Boolean paginationShow) {
        this.paginationShow = paginationShow;
    }

    public void setPaginationLocation(String paginationLocation) {
        this.paginationLocation = paginationLocation;
    }

    public void setWatermarkShow(Boolean watermarkShow) {
        this.watermarkShow = watermarkShow;
    }

    public void setWatermarkText(String watermarkText) {
        this.watermarkText = watermarkText;
    }

    public void setWatermarkColor(String watermarkColor) {
        this.watermarkColor = watermarkColor;
    }

    public void setFontsize(Integer fontsize) {
        this.fontsize = fontsize;
    }

    public void setRotationAngle(Integer rotationAngle) {
        this.rotationAngle = rotationAngle;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof OpenPdfPrintConfig)) {
            return false;
        }
        OpenPdfPrintConfig openPdfPrintConfig = (OpenPdfPrintConfig) o;
        if (!openPdfPrintConfig.m513a(this) || getHeight() != openPdfPrintConfig.getHeight() || getWidth() != openPdfPrintConfig.getWidth() || getMarginX() != openPdfPrintConfig.getMarginX() || getMarginY() != openPdfPrintConfig.getMarginY() || m511a() != openPdfPrintConfig.m511a() || m512b() != openPdfPrintConfig.m512b()) {
            return false;
        }
        Boolean paginationShow = getPaginationShow();
        Boolean paginationShow2 = openPdfPrintConfig.getPaginationShow();
        if (paginationShow == null) {
            if (paginationShow2 != null) {
                return false;
            }
        } else if (!paginationShow.equals(paginationShow2)) {
            return false;
        }
        Boolean watermarkShow = getWatermarkShow();
        Boolean watermarkShow2 = openPdfPrintConfig.getWatermarkShow();
        if (watermarkShow == null) {
            if (watermarkShow2 != null) {
                return false;
            }
        } else if (!watermarkShow.equals(watermarkShow2)) {
            return false;
        }
        Integer fontsize = getFontsize();
        Integer fontsize2 = openPdfPrintConfig.getFontsize();
        if (fontsize == null) {
            if (fontsize2 != null) {
                return false;
            }
        } else if (!fontsize.equals(fontsize2)) {
            return false;
        }
        Integer rotationAngle = getRotationAngle();
        Integer rotationAngle2 = openPdfPrintConfig.getRotationAngle();
        if (rotationAngle == null) {
            if (rotationAngle2 != null) {
                return false;
            }
        } else if (!rotationAngle.equals(rotationAngle2)) {
            return false;
        }
        String paper = getPaper();
        String paper2 = openPdfPrintConfig.getPaper();
        if (paper == null) {
            if (paper2 != null) {
                return false;
            }
        } else if (!paper.equals(paper2)) {
            return false;
        }
        String paginationLocation = getPaginationLocation();
        String paginationLocation2 = openPdfPrintConfig.getPaginationLocation();
        if (paginationLocation == null) {
            if (paginationLocation2 != null) {
                return false;
            }
        } else if (!paginationLocation.equals(paginationLocation2)) {
            return false;
        }
        String watermarkText = getWatermarkText();
        String watermarkText2 = openPdfPrintConfig.getWatermarkText();
        if (watermarkText == null) {
            if (watermarkText2 != null) {
                return false;
            }
        } else if (!watermarkText.equals(watermarkText2)) {
            return false;
        }
        String watermarkColor = getWatermarkColor();
        String watermarkColor2 = openPdfPrintConfig.getWatermarkColor();
        return watermarkColor == null ? watermarkColor2 == null : watermarkColor.equals(watermarkColor2);
    }

    /* renamed from: a */
    protected boolean m513a(Object obj) {
        return obj instanceof OpenPdfPrintConfig;
    }

    public int hashCode() {
        int height = (((((((((((1 * 59) + getHeight()) * 59) + getWidth()) * 59) + getMarginX()) * 59) + getMarginY()) * 59) + (m511a() ? 79 : 97)) * 59) + (m512b() ? 79 : 97);
        Boolean paginationShow = getPaginationShow();
        int hashCode = (height * 59) + (paginationShow == null ? 43 : paginationShow.hashCode());
        Boolean watermarkShow = getWatermarkShow();
        int hashCode2 = (hashCode * 59) + (watermarkShow == null ? 43 : watermarkShow.hashCode());
        Integer fontsize = getFontsize();
        int hashCode3 = (hashCode2 * 59) + (fontsize == null ? 43 : fontsize.hashCode());
        Integer rotationAngle = getRotationAngle();
        int hashCode4 = (hashCode3 * 59) + (rotationAngle == null ? 43 : rotationAngle.hashCode());
        String paper = getPaper();
        int hashCode5 = (hashCode4 * 59) + (paper == null ? 43 : paper.hashCode());
        String paginationLocation = getPaginationLocation();
        int hashCode6 = (hashCode5 * 59) + (paginationLocation == null ? 43 : paginationLocation.hashCode());
        String watermarkText = getWatermarkText();
        int hashCode7 = (hashCode6 * 59) + (watermarkText == null ? 43 : watermarkText.hashCode());
        String watermarkColor = getWatermarkColor();
        return (hashCode7 * 59) + (watermarkColor == null ? 43 : watermarkColor.hashCode());
    }

    public String toString() {
        return "OpenPdfPrintConfig(height=" + getHeight() + ", width=" + getWidth() + ", marginX=" + getMarginX() + ", marginY=" + getMarginY() + ", paper=" + getPaper() + ", isBackend=" + m511a() + ", isPortrait=" + m512b() + ", paginationShow=" + getPaginationShow() + ", paginationLocation=" + getPaginationLocation() + ", watermarkShow=" + getWatermarkShow() + ", watermarkText=" + getWatermarkText() + ", watermarkColor=" + getWatermarkColor() + ", fontsize=" + getFontsize() + ", rotationAngle=" + getRotationAngle() + JmConst.RIGHT_BRACKET;
    }

    public int getHeight() {
        return this.height;
    }

    public int getWidth() {
        return this.width;
    }

    public int getMarginX() {
        return this.marginX;
    }

    public int getMarginY() {
        return this.marginY;
    }

    public String getPaper() {
        return this.paperType;
    }

    /* renamed from: a */
    public boolean m511a() {
        return this.isBackend;
    }

    /* renamed from: b */
    public boolean m512b() {
        return this.isPortrait;
    }

    public Boolean getPaginationShow() {
        return this.paginationShow;
    }

    public String getPaginationLocation() {
        return this.paginationLocation;
    }

    public Boolean getWatermarkShow() {
        return this.watermarkShow;
    }

    public String getWatermarkText() {
        return this.watermarkText;
    }

    public String getWatermarkColor() {
        return this.watermarkColor;
    }

    public Integer getFontsize() {
        return this.fontsize;
    }

    public Integer getRotationAngle() {
        return this.rotationAngle;
    }

    public OpenPdfPrintConfig(JSONObject jSONObject) {
        this.paginationShow = false;
        this.paginationLocation = JmConst.MIDDLE;
        this.watermarkShow = false;
        this.watermarkText = "积木报表";
        this.watermarkColor = "#d5d5d5";
        this.fontsize = 28;
        this.rotationAngle = -45;
        this.width = Math.round(jSONObject.getInteger(JmConst.CELL_WIDTH).intValue() * MM_TO_PT);
        this.height = Math.round(jSONObject.getInteger("height").intValue() * MM_TO_PT);
        this.paperType = jSONObject.getString("paper");
        this.isBackend = jSONObject.getBoolean("isBackend").booleanValue();
        this.isPortrait = "portrait".equalsIgnoreCase(jSONObject.getString("layout"));
        if (jSONObject.containsKey("paginationShow")) {
            this.paginationShow = jSONObject.getBoolean("paginationShow");
        }
        if (jSONObject.containsKey("paginationLocation")) {
            this.paginationLocation = jSONObject.getString("paginationLocation");
        }
        if (this.isBackend) {
            this.marginX = 0;
            this.marginY = 0;
        } else {
            this.marginX = Math.round(OkConvertUtils.getInt(jSONObject.getInteger("marginX"), 0) * MM_TO_PT);
            this.marginY = Math.round(OkConvertUtils.getInt(jSONObject.getInteger("marginY"), 0) * MM_TO_PT);
        }
        if (jSONObject.containsKey(JmConst.JSON_PRINT_WATERMARK_SHOW)) {
            this.watermarkShow = jSONObject.getBoolean(JmConst.JSON_PRINT_WATERMARK_SHOW);
        }
        if (jSONObject.containsKey(JmConst.JSON_PRINT_WATERMARK_TEXT)) {
            this.watermarkText = jSONObject.getString(JmConst.JSON_PRINT_WATERMARK_TEXT);
        }
        if (jSONObject.containsKey(JmConst.JSON_PRINT_WATERMARK_COLOR)) {
            this.watermarkColor = jSONObject.getString(JmConst.JSON_PRINT_WATERMARK_COLOR);
        }
        if (jSONObject.containsKey(JmConst.JSON_PRINT_FONTSIZE)) {
            this.fontsize = jSONObject.getInteger(JmConst.JSON_PRINT_FONTSIZE);
        }
        if (jSONObject.containsKey(JmConst.JSON_PRINT_ROTATION_ANGLE)) {
            this.rotationAngle = jSONObject.getInteger(JmConst.JSON_PRINT_ROTATION_ANGLE);
        }
    }

    public OpenPdfPrintConfig() {
        this.paginationShow = false;
        this.paginationLocation = JmConst.MIDDLE;
        this.watermarkShow = false;
        this.watermarkText = "积木报表";
        this.watermarkColor = "#d5d5d5";
        this.fontsize = 28;
        this.rotationAngle = -45;
        this.width = 595;
        this.height = 842;
        this.marginX = Math.round(28.346f);
        this.marginY = Math.round(28.346f);
        this.paperType = "A4";
        this.isBackend = false;
        this.isPortrait = true;
    }

    public Rectangle getPdfPageSize() {
        Rectangle rectangle = new Rectangle(this.width, this.height);
        if (!this.isPortrait) {
            rectangle = rectangle.rotate();
        }
        return rectangle;
    }
}
