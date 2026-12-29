package org.jeecg.modules.jmreport.desreport.p011b.p014b;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import com.lowagie.text.BadElementException;
import com.lowagie.text.Document;
import com.lowagie.text.DocumentException;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Image;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.Rectangle;
import com.lowagie.text.pdf.PdfContentByte;
import com.lowagie.text.pdf.PdfGState;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfReader;
import com.lowagie.text.pdf.PdfStamper;
import com.lowagie.text.pdf.PdfTemplate;
import com.lowagie.text.pdf.PdfWriter;
import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.io.DataOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.net.HttpURLConnection;
import java.net.MalformedURLException;
import java.net.URL;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import jakarta.servlet.ServletOutputStream;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.jmreport.common.constant.JmDesignerConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.ExcelUtil;
import org.jeecg.modules.jmreport.common.util.GoogleBarCodeUtils;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.oss.JmReportUploadConfig;
import org.jeecg.modules.jmreport.desreport.p011b.Background;
import org.jeecg.modules.jmreport.desreport.p011b.Layer;
import org.jeecg.modules.jmreport.desreport.p011b.Range;
import org.jeecg.modules.jmreport.desreport.util.HtmlToImgUtil;
import org.jeecg.modules.jmreport.desreport.util.HttpsUtils;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.jeecg.modules.jmreport.desreport.util.FunctionAnalysisUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.util.CollectionUtils;
import org.springframework.web.util.UriUtils;

/* compiled from: OpenPdfTableRender.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.b.b.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/b/b/c.class */
public class OpenPdfTableRender {

    /* renamed from: e */
    private static final Logger log = LoggerFactory.getLogger(OpenPdfTableRender.class);

    /* renamed from: f */
//    private static final int f390f = 4;

    /* renamed from: h */
    private String error;

    /* renamed from: i */
    private JSONObject rowConfig;

    /* renamed from: j */
    private JSONObject columnConfig;

    /* renamed from: k */
    private JSONArray styleConfig;

    /* renamed from: l */
    private JSONObject displayConfig;

    /* renamed from: m */
    private OpenPdfPrintConfig printConfig;

    /* renamed from: n */
    private List<Range> mergeRangeList;

    /* renamed from: o */
    private Range allRange;

    /* renamed from: p */
    private boolean clearEmpty;

    /* renamed from: r */
    private float tableWidth;

    /* renamed from: v */
    private int paperHeight;

    /* renamed from: w */
    private float dpi;

    /* renamed from: x */
    private float ratio;

    /* renamed from: y */
    private Background background;

    /* renamed from: z */
    private Map<String, Layer> layerMap;

    /* renamed from: A */
    private Map<String, String> layerDataMap;

    /* renamed from: E */
    private int lastTop;

    /* renamed from: a */
    Font defaultFont;

    /* renamed from: b */
    public static final String COMPLETE_BLANK_STATUS = "completeBlankStatus";

    /* renamed from: c */
    public static final String JIMU_VIRTUAL_ = "jimu_virtual_";

    /* renamed from: q */
    private List<Float> columnWidths = new ArrayList();

    /* renamed from: B */
    private Map<Integer, Float> columnLeftMap = new HashMap(5);

    /* renamed from: C */
    private Map<Integer, Float> cellBorderWidthMap = new HashMap(5);

    /* renamed from: D */
    private Map<String, JSONObject> mergedCellMap = new HashMap(5);

    /* renamed from: F */
    private int maxColumnIndex = -1;

    /* renamed from: H */
    private Map<String, String> virtualMap = new HashMap(5);

    /* renamed from: I */
    private List<String> virtualCellList = new ArrayList();

    /* renamed from: J */
    private Map<String, JSONObject> fixedPrintHeadMap = new LinkedHashMap();

    /* renamed from: K */
    private Map<String, JSONObject> fixedPrintTailMap = new LinkedHashMap();

    /* renamed from: L */
    private List<String> fixedPrintHeadVirtualList = new ArrayList();

    /* renamed from: M */
    private List<String> fixedPrintFooterVirtualList = new ArrayList();

    /* renamed from: N */
    private Boolean isBackgroundGenerated = false;

    /* renamed from: d */
    public Map<Integer, Object> splitRowMap = new HashMap();

    /* renamed from: s */
    private int rowHeights = 100;

    /* renamed from: t */
    private int tableHeight = 25;

    /* renamed from: G */
    private Map<String, Integer> virtualCellMap = new HashMap(5);

    /* renamed from: u */
    private Rectangle pageMargin = PageSize.A4;

    /* renamed from: g */
    private boolean success = true;

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public void setError(String error) {
        this.error = error;
    }

    public void setRows(JSONObject rows) {
        this.rowConfig = rows;
    }

    public void setCols(JSONObject cols) {
        this.columnConfig = cols;
    }

    public void setStyles(JSONArray styles) {
        this.styleConfig = styles;
    }

    public void setDisplayConfig(JSONObject displayConfig) {
        this.displayConfig = displayConfig;
    }

    public void setPrintConfig(OpenPdfPrintConfig printConfig) {
        this.printConfig = printConfig;
    }

    public void setMergesIndex(List<Range> mergesIndex) {
        this.mergeRangeList = mergesIndex;
    }

    public void setAllRange(Range allRange) {
        this.allRange = allRange;
    }

    public void setClearEmpty(boolean clearEmpty) {
        this.clearEmpty = clearEmpty;
    }

    public void setColumnsWidth(List<Float> columnsWidth) {
        this.columnWidths = columnsWidth;
    }

    public void setTableWidth(float tableWidth) {
        this.tableWidth = tableWidth;
    }

    public void setDefaultColWidth(int defaultColWidth) {
        this.rowHeights = defaultColWidth;
    }

    public void setDefaultRowHeight(int defaultRowHeight) {
        this.tableHeight = defaultRowHeight;
    }

    public void setPageSize(Rectangle pageSize) {
        this.pageMargin = pageSize;
    }

    public void setPaperHeight(int paperHeight) {
        this.paperHeight = paperHeight;
    }

    public void setDpi(float dpi) {
        this.dpi = dpi;
    }

    public void setRatio(float ratio) {
        this.ratio = ratio;
    }

    public void setBackground(Background background) {
        this.background = background;
    }

    public void setLayerMap(Map<String, Layer> layerMap) {
        this.layerMap = layerMap;
    }

    public void setLayerData(Map<String, String> layerData) {
        this.layerDataMap = layerData;
    }

    public void setColumnLeftMap(Map<Integer, Float> columnLeftMap) {
        this.columnLeftMap = columnLeftMap;
    }

    public void setCellBorderWidthMap(Map<Integer, Float> cellBorderWidthMap) {
        this.cellBorderWidthMap = cellBorderWidthMap;
    }

    public void setMergeCellMap(Map<String, JSONObject> mergeCellMap) {
        this.mergedCellMap = mergeCellMap;
    }

    public void setLastTop(int lastTop) {
        this.lastTop = lastTop;
    }

    public void setMaxColumnIndex(int maxColumnIndex) {
        this.maxColumnIndex = maxColumnIndex;
    }

    public void setVirtualCellMap(Map<String, Integer> virtualCellMap) {
        this.virtualCellMap = virtualCellMap;
    }

    public void setFont(Font font) {
        this.defaultFont = font;
    }

    public void setVirtualMap(Map<String, String> virtualMap) {
        this.virtualMap = virtualMap;
    }

    public void setVirtualList(List<String> virtualList) {
        this.virtualCellList = virtualList;
    }

    public void setFixedPrintHeadMap(Map<String, JSONObject> fixedPrintHeadMap) {
        this.fixedPrintHeadMap = fixedPrintHeadMap;
    }

    public void setFixedPrintTailMap(Map<String, JSONObject> fixedPrintTailMap) {
        this.fixedPrintTailMap = fixedPrintTailMap;
    }

    public void setFixedPrintHeadVirtual(List<String> fixedPrintHeadVirtual) {
        this.fixedPrintHeadVirtualList = fixedPrintHeadVirtual;
    }

    public void setFixedPrintFooterVirtual(List<String> fixedPrintFooterVirtual) {
        this.fixedPrintFooterVirtualList = fixedPrintFooterVirtual;
    }

    public void setIzBackGroundGenerate(Boolean izBackGroundGenerate) {
        this.isBackgroundGenerated = izBackGroundGenerate;
    }

    public void setSplitRowMap(Map<Integer, Object> splitRowMap) {
        this.splitRowMap = splitRowMap;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof OpenPdfTableRender)) {
            return false;
        }
        OpenPdfTableRender openPdfTableRender = (OpenPdfTableRender) o;
        if (!openPdfTableRender.m582a(this) || m580b() != openPdfTableRender.m580b() || m581c() != openPdfTableRender.m581c() || Float.compare(getTableWidth(), openPdfTableRender.getTableWidth()) != 0 || getDefaultColWidth() != openPdfTableRender.getDefaultColWidth() || getDefaultRowHeight() != openPdfTableRender.getDefaultRowHeight() || getPaperHeight() != openPdfTableRender.getPaperHeight() || Float.compare(getDpi(), openPdfTableRender.getDpi()) != 0 || Float.compare(getRatio(), openPdfTableRender.getRatio()) != 0 || getLastTop() != openPdfTableRender.getLastTop() || getMaxColumnIndex() != openPdfTableRender.getMaxColumnIndex()) {
            return false;
        }
        Boolean izBackGroundGenerate = getIzBackGroundGenerate();
        Boolean izBackGroundGenerate2 = openPdfTableRender.getIzBackGroundGenerate();
        if (izBackGroundGenerate == null) {
            if (izBackGroundGenerate2 != null) {
                return false;
            }
        } else if (!izBackGroundGenerate.equals(izBackGroundGenerate2)) {
            return false;
        }
        String error = getError();
        String error2 = openPdfTableRender.getError();
        if (error == null) {
            if (error2 != null) {
                return false;
            }
        } else if (!error.equals(error2)) {
            return false;
        }
        JSONObject rows = getRows();
        JSONObject rows2 = openPdfTableRender.getRows();
        if (rows == null) {
            if (rows2 != null) {
                return false;
            }
        } else if (!rows.equals(rows2)) {
            return false;
        }
        JSONObject cols = getCols();
        JSONObject cols2 = openPdfTableRender.getCols();
        if (cols == null) {
            if (cols2 != null) {
                return false;
            }
        } else if (!cols.equals(cols2)) {
            return false;
        }
        JSONArray styles = getStyles();
        JSONArray styles2 = openPdfTableRender.getStyles();
        if (styles == null) {
            if (styles2 != null) {
                return false;
            }
        } else if (!styles.equals(styles2)) {
            return false;
        }
        JSONObject displayConfig = getDisplayConfig();
        JSONObject displayConfig2 = openPdfTableRender.getDisplayConfig();
        if (displayConfig == null) {
            if (displayConfig2 != null) {
                return false;
            }
        } else if (!displayConfig.equals(displayConfig2)) {
            return false;
        }
        OpenPdfPrintConfig printConfig = getPrintConfig();
        OpenPdfPrintConfig printConfig2 = openPdfTableRender.getPrintConfig();
        if (printConfig == null) {
            if (printConfig2 != null) {
                return false;
            }
        } else if (!printConfig.equals(printConfig2)) {
            return false;
        }
        List<Range> mergesIndex = getMergesIndex();
        List<Range> mergesIndex2 = openPdfTableRender.getMergesIndex();
        if (mergesIndex == null) {
            if (mergesIndex2 != null) {
                return false;
            }
        } else if (!mergesIndex.equals(mergesIndex2)) {
            return false;
        }
        Range allRange = getAllRange();
        Range allRange2 = openPdfTableRender.getAllRange();
        if (allRange == null) {
            if (allRange2 != null) {
                return false;
            }
        } else if (!allRange.equals(allRange2)) {
            return false;
        }
        List<Float> columnsWidth = getColumnsWidth();
        List<Float> columnsWidth2 = openPdfTableRender.getColumnsWidth();
        if (columnsWidth == null) {
            if (columnsWidth2 != null) {
                return false;
            }
        } else if (!columnsWidth.equals(columnsWidth2)) {
            return false;
        }
        Rectangle pageSize = getPageSize();
        Rectangle pageSize2 = openPdfTableRender.getPageSize();
        if (pageSize == null) {
            if (pageSize2 != null) {
                return false;
            }
        } else if (!pageSize.equals(pageSize2)) {
            return false;
        }
        Background background = getBackground();
        Background background2 = openPdfTableRender.getBackground();
        if (background == null) {
            if (background2 != null) {
                return false;
            }
        } else if (!background.equals(background2)) {
            return false;
        }
        Map<String, Layer> layerMap = getLayerMap();
        Map<String, Layer> layerMap2 = openPdfTableRender.getLayerMap();
        if (layerMap == null) {
            if (layerMap2 != null) {
                return false;
            }
        } else if (!layerMap.equals(layerMap2)) {
            return false;
        }
        Map<String, String> layerData = getLayerData();
        Map<String, String> layerData2 = openPdfTableRender.getLayerData();
        if (layerData == null) {
            if (layerData2 != null) {
                return false;
            }
        } else if (!layerData.equals(layerData2)) {
            return false;
        }
        Map<Integer, Float> columnLeftMap = getColumnLeftMap();
        Map<Integer, Float> columnLeftMap2 = openPdfTableRender.getColumnLeftMap();
        if (columnLeftMap == null) {
            if (columnLeftMap2 != null) {
                return false;
            }
        } else if (!columnLeftMap.equals(columnLeftMap2)) {
            return false;
        }
        Map<Integer, Float> cellBorderWidthMap = getCellBorderWidthMap();
        Map<Integer, Float> cellBorderWidthMap2 = openPdfTableRender.getCellBorderWidthMap();
        if (cellBorderWidthMap == null) {
            if (cellBorderWidthMap2 != null) {
                return false;
            }
        } else if (!cellBorderWidthMap.equals(cellBorderWidthMap2)) {
            return false;
        }
        Map<String, JSONObject> mergeCellMap = getMergeCellMap();
        Map<String, JSONObject> mergeCellMap2 = openPdfTableRender.getMergeCellMap();
        if (mergeCellMap == null) {
            if (mergeCellMap2 != null) {
                return false;
            }
        } else if (!mergeCellMap.equals(mergeCellMap2)) {
            return false;
        }
        Map<String, Integer> virtualCellMap = getVirtualCellMap();
        Map<String, Integer> virtualCellMap2 = openPdfTableRender.getVirtualCellMap();
        if (virtualCellMap == null) {
            if (virtualCellMap2 != null) {
                return false;
            }
        } else if (!virtualCellMap.equals(virtualCellMap2)) {
            return false;
        }
        Font font = getFont();
        Font font2 = openPdfTableRender.getFont();
        if (font == null) {
            if (font2 != null) {
                return false;
            }
        } else if (!font.equals(font2)) {
            return false;
        }
        Map<String, String> virtualMap = getVirtualMap();
        Map<String, String> virtualMap2 = openPdfTableRender.getVirtualMap();
        if (virtualMap == null) {
            if (virtualMap2 != null) {
                return false;
            }
        } else if (!virtualMap.equals(virtualMap2)) {
            return false;
        }
        List<String> virtualList = getVirtualList();
        List<String> virtualList2 = openPdfTableRender.getVirtualList();
        if (virtualList == null) {
            if (virtualList2 != null) {
                return false;
            }
        } else if (!virtualList.equals(virtualList2)) {
            return false;
        }
        Map<String, JSONObject> fixedPrintHeadMap = getFixedPrintHeadMap();
        Map<String, JSONObject> fixedPrintHeadMap2 = openPdfTableRender.getFixedPrintHeadMap();
        if (fixedPrintHeadMap == null) {
            if (fixedPrintHeadMap2 != null) {
                return false;
            }
        } else if (!fixedPrintHeadMap.equals(fixedPrintHeadMap2)) {
            return false;
        }
        Map<String, JSONObject> fixedPrintTailMap = getFixedPrintTailMap();
        Map<String, JSONObject> fixedPrintTailMap2 = openPdfTableRender.getFixedPrintTailMap();
        if (fixedPrintTailMap == null) {
            if (fixedPrintTailMap2 != null) {
                return false;
            }
        } else if (!fixedPrintTailMap.equals(fixedPrintTailMap2)) {
            return false;
        }
        List<String> fixedPrintHeadVirtual = getFixedPrintHeadVirtual();
        List<String> fixedPrintHeadVirtual2 = openPdfTableRender.getFixedPrintHeadVirtual();
        if (fixedPrintHeadVirtual == null) {
            if (fixedPrintHeadVirtual2 != null) {
                return false;
            }
        } else if (!fixedPrintHeadVirtual.equals(fixedPrintHeadVirtual2)) {
            return false;
        }
        List<String> fixedPrintFooterVirtual = getFixedPrintFooterVirtual();
        List<String> fixedPrintFooterVirtual2 = openPdfTableRender.getFixedPrintFooterVirtual();
        if (fixedPrintFooterVirtual == null) {
            if (fixedPrintFooterVirtual2 != null) {
                return false;
            }
        } else if (!fixedPrintFooterVirtual.equals(fixedPrintFooterVirtual2)) {
            return false;
        }
        Map<Integer, Object> splitRowMap = getSplitRowMap();
        Map<Integer, Object> splitRowMap2 = openPdfTableRender.getSplitRowMap();
        return splitRowMap == null ? splitRowMap2 == null : splitRowMap.equals(splitRowMap2);
    }

    /* renamed from: a */
    protected boolean m582a(Object obj) {
        return obj instanceof OpenPdfTableRender;
    }

    public int hashCode() {
        int floatToIntBits = (((((((((((((((((((1 * 59) + (m580b() ? 79 : 97)) * 59) + (m581c() ? 79 : 97)) * 59) + Float.floatToIntBits(getTableWidth())) * 59) + getDefaultColWidth()) * 59) + getDefaultRowHeight()) * 59) + getPaperHeight()) * 59) + Float.floatToIntBits(getDpi())) * 59) + Float.floatToIntBits(getRatio())) * 59) + getLastTop()) * 59) + getMaxColumnIndex();
        Boolean izBackGroundGenerate = getIzBackGroundGenerate();
        int hashCode = (floatToIntBits * 59) + (izBackGroundGenerate == null ? 43 : izBackGroundGenerate.hashCode());
        String error = getError();
        int hashCode2 = (hashCode * 59) + (error == null ? 43 : error.hashCode());
        JSONObject rows = getRows();
        int hashCode3 = (hashCode2 * 59) + (rows == null ? 43 : rows.hashCode());
        JSONObject cols = getCols();
        int hashCode4 = (hashCode3 * 59) + (cols == null ? 43 : cols.hashCode());
        JSONArray styles = getStyles();
        int hashCode5 = (hashCode4 * 59) + (styles == null ? 43 : styles.hashCode());
        JSONObject displayConfig = getDisplayConfig();
        int hashCode6 = (hashCode5 * 59) + (displayConfig == null ? 43 : displayConfig.hashCode());
        OpenPdfPrintConfig printConfig = getPrintConfig();
        int hashCode7 = (hashCode6 * 59) + (printConfig == null ? 43 : printConfig.hashCode());
        List<Range> mergesIndex = getMergesIndex();
        int hashCode8 = (hashCode7 * 59) + (mergesIndex == null ? 43 : mergesIndex.hashCode());
        Range allRange = getAllRange();
        int hashCode9 = (hashCode8 * 59) + (allRange == null ? 43 : allRange.hashCode());
        List<Float> columnsWidth = getColumnsWidth();
        int hashCode10 = (hashCode9 * 59) + (columnsWidth == null ? 43 : columnsWidth.hashCode());
        Rectangle pageSize = getPageSize();
        int hashCode11 = (hashCode10 * 59) + (pageSize == null ? 43 : pageSize.hashCode());
        Background background = getBackground();
        int hashCode12 = (hashCode11 * 59) + (background == null ? 43 : background.hashCode());
        Map<String, Layer> layerMap = getLayerMap();
        int hashCode13 = (hashCode12 * 59) + (layerMap == null ? 43 : layerMap.hashCode());
        Map<String, String> layerData = getLayerData();
        int hashCode14 = (hashCode13 * 59) + (layerData == null ? 43 : layerData.hashCode());
        Map<Integer, Float> columnLeftMap = getColumnLeftMap();
        int hashCode15 = (hashCode14 * 59) + (columnLeftMap == null ? 43 : columnLeftMap.hashCode());
        Map<Integer, Float> cellBorderWidthMap = getCellBorderWidthMap();
        int hashCode16 = (hashCode15 * 59) + (cellBorderWidthMap == null ? 43 : cellBorderWidthMap.hashCode());
        Map<String, JSONObject> mergeCellMap = getMergeCellMap();
        int hashCode17 = (hashCode16 * 59) + (mergeCellMap == null ? 43 : mergeCellMap.hashCode());
        Map<String, Integer> virtualCellMap = getVirtualCellMap();
        int hashCode18 = (hashCode17 * 59) + (virtualCellMap == null ? 43 : virtualCellMap.hashCode());
        Font font = getFont();
        int hashCode19 = (hashCode18 * 59) + (font == null ? 43 : font.hashCode());
        Map<String, String> virtualMap = getVirtualMap();
        int hashCode20 = (hashCode19 * 59) + (virtualMap == null ? 43 : virtualMap.hashCode());
        List<String> virtualList = getVirtualList();
        int hashCode21 = (hashCode20 * 59) + (virtualList == null ? 43 : virtualList.hashCode());
        Map<String, JSONObject> fixedPrintHeadMap = getFixedPrintHeadMap();
        int hashCode22 = (hashCode21 * 59) + (fixedPrintHeadMap == null ? 43 : fixedPrintHeadMap.hashCode());
        Map<String, JSONObject> fixedPrintTailMap = getFixedPrintTailMap();
        int hashCode23 = (hashCode22 * 59) + (fixedPrintTailMap == null ? 43 : fixedPrintTailMap.hashCode());
        List<String> fixedPrintHeadVirtual = getFixedPrintHeadVirtual();
        int hashCode24 = (hashCode23 * 59) + (fixedPrintHeadVirtual == null ? 43 : fixedPrintHeadVirtual.hashCode());
        List<String> fixedPrintFooterVirtual = getFixedPrintFooterVirtual();
        int hashCode25 = (hashCode24 * 59) + (fixedPrintFooterVirtual == null ? 43 : fixedPrintFooterVirtual.hashCode());
        Map<Integer, Object> splitRowMap = getSplitRowMap();
        return (hashCode25 * 59) + (splitRowMap == null ? 43 : splitRowMap.hashCode());
    }

    public String toString() {
        return "OpenPdfTableRender(success=" + m580b() + ", error=" + getError() + ", rows=" + getRows() + ", cols=" + getCols() + ", styles=" + getStyles() + ", displayConfig=" + getDisplayConfig() + ", printConfig=" + getPrintConfig() + ", mergesIndex=" + getMergesIndex() + ", allRange=" + getAllRange() + ", clearEmpty=" + m581c() + ", columnsWidth=" + getColumnsWidth() + ", tableWidth=" + getTableWidth() + ", defaultColWidth=" + getDefaultColWidth() + ", defaultRowHeight=" + getDefaultRowHeight() + ", pageSize=" + getPageSize() + ", paperHeight=" + getPaperHeight() + ", dpi=" + getDpi() + ", ratio=" + getRatio() + ", background=" + getBackground() + ", layerMap=" + getLayerMap() + ", layerData=" + getLayerData() + ", columnLeftMap=" + getColumnLeftMap() + ", cellBorderWidthMap=" + getCellBorderWidthMap() + ", mergeCellMap=" + getMergeCellMap() + ", lastTop=" + getLastTop() + ", maxColumnIndex=" + getMaxColumnIndex() + ", virtualCellMap=" + getVirtualCellMap() + ", font=" + getFont() + ", virtualMap=" + getVirtualMap() + ", virtualList=" + getVirtualList() + ", fixedPrintHeadMap=" + getFixedPrintHeadMap() + ", fixedPrintTailMap=" + getFixedPrintTailMap() + ", fixedPrintHeadVirtual=" + getFixedPrintHeadVirtual() + ", fixedPrintFooterVirtual=" + getFixedPrintFooterVirtual() + ", izBackGroundGenerate=" + getIzBackGroundGenerate() + ", splitRowMap=" + getSplitRowMap() + JmConst.RIGHT_BRACKET;
    }

    /* renamed from: b */
    public boolean m580b() {
        return this.success;
    }

    public String getError() {
        return this.error;
    }

    public JSONObject getRows() {
        return this.rowConfig;
    }

    public JSONObject getCols() {
        return this.columnConfig;
    }

    public JSONArray getStyles() {
        return this.styleConfig;
    }

    public JSONObject getDisplayConfig() {
        return this.displayConfig;
    }

    public OpenPdfPrintConfig getPrintConfig() {
        return this.printConfig;
    }

    public List<Range> getMergesIndex() {
        return this.mergeRangeList;
    }

    public Range getAllRange() {
        return this.allRange;
    }

    /* renamed from: c */
    public boolean m581c() {
        return this.clearEmpty;
    }

    public List<Float> getColumnsWidth() {
        return this.columnWidths;
    }

    public float getTableWidth() {
        return this.tableWidth;
    }

    public int getDefaultColWidth() {
        return this.rowHeights;
    }

    public int getDefaultRowHeight() {
        return this.tableHeight;
    }

    public Rectangle getPageSize() {
        return this.pageMargin;
    }

    public int getPaperHeight() {
        return this.paperHeight;
    }

    public float getDpi() {
        return this.dpi;
    }

    public float getRatio() {
        return this.ratio;
    }

    public Background getBackground() {
        return this.background;
    }

    public Map<String, Layer> getLayerMap() {
        return this.layerMap;
    }

    public Map<String, String> getLayerData() {
        return this.layerDataMap;
    }

    public Map<Integer, Float> getColumnLeftMap() {
        return this.columnLeftMap;
    }

    public Map<Integer, Float> getCellBorderWidthMap() {
        return this.cellBorderWidthMap;
    }

    public Map<String, JSONObject> getMergeCellMap() {
        return this.mergedCellMap;
    }

    public int getLastTop() {
        return this.lastTop;
    }

    public int getMaxColumnIndex() {
        return this.maxColumnIndex;
    }

    public Map<String, Integer> getVirtualCellMap() {
        return this.virtualCellMap;
    }

    public Font getFont() {
        return this.defaultFont;
    }

    public Map<String, String> getVirtualMap() {
        return this.virtualMap;
    }

    public List<String> getVirtualList() {
        return this.virtualCellList;
    }

    public Map<String, JSONObject> getFixedPrintHeadMap() {
        return this.fixedPrintHeadMap;
    }

    public Map<String, JSONObject> getFixedPrintTailMap() {
        return this.fixedPrintTailMap;
    }

    public List<String> getFixedPrintHeadVirtual() {
        return this.fixedPrintHeadVirtualList;
    }

    public List<String> getFixedPrintFooterVirtual() {
        return this.fixedPrintFooterVirtualList;
    }

    /* renamed from: a */
    private float m526a(int i) {
        return this.ratio * i;
    }

    public Boolean getIzBackGroundGenerate() {
        return this.isBackgroundGenerated;
    }

    public Map<Integer, Object> getSplitRowMap() {
        return this.splitRowMap;
    }

    public OpenPdfTableRender(JSONObject jSONObject, float f) {
        this.rowConfig = m553a(jSONObject.getJSONObject(JmConst.JSON_ROWS));
        this.columnConfig = jSONObject.getJSONObject(JmConst.JSON_COLS);
        this.styleConfig = jSONObject.getJSONArray(JmConst.JSON_STYLES);
        this.displayConfig = jSONObject.getJSONObject("displayConfig");
        this.dpi = f;
        this.ratio = 72.0f / f;
        m554c(jSONObject);
        m567f(jSONObject);
        m566e(jSONObject);
    }

    /* renamed from: a */
    public void m527a(JSONArray jSONArray) {
        this.layerDataMap = new HashMap(5);
        if (jSONArray != null && jSONArray.size() > 0) {
            for (int i = 0; i < jSONArray.size(); i++) {
                JSONObject jSONObject = jSONArray.getJSONObject(i);
                this.layerDataMap.put(jSONObject.getString("id"), jSONObject.getString("base64"));
            }
        }
    }

    /* renamed from: a */
    private Document m528a(Document document, PdfWriter pdfWriter) throws IOException {
        m531d();
        Image backgroundImage = getBackgroundImage();
        PdfPTable pdfPTable = null;
        int i = 0;
        this.lastTop = 0;
        float[] columnWidthArray = getColumnWidthArray();
        int i2 = 0;
        if (!CollectionUtils.isEmpty(this.fixedPrintTailMap)) {
            i2 = getFixedTailHeight();
        }
        for (String str : this.rowConfig.keySet()) {
            JSONObject jSONObject = this.rowConfig.getJSONObject(str);
            JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
            Integer integer = jSONObject.getInteger("height");
            int parseInt = Integer.parseInt(str);
            if (parseInt > this.allRange.getEri()) {
                break;
            }
            boolean z = false;
            boolean z2 = false;
            OpenPdfTableRow m538a = m538a(parseInt, jSONObject2, integer, i, 1, document, this.defaultFont, pdfWriter, false, false, i2);
            OpenPdfTableRow openPdfTableRow = null;
            int mergeHeight = m538a.getMergeHeight();
            Boolean izHeightPaper = m538a.getIzHeightPaper();
            if (!CollectionUtils.isEmpty(this.fixedPrintTailMap) && i + mergeHeight + i2 + 4 > this.paperHeight) {
                openPdfTableRow = m538a;
                for (String str2 : this.fixedPrintTailMap.keySet()) {
                    if (!str2.equals(str)) {
                        JSONObject jSONObject3 = this.fixedPrintTailMap.get(str2);
                        m538a = m538a(Integer.parseInt(str2), jSONObject3.getJSONObject(JmConst.JSON_CELLS), jSONObject3.getInteger("height"), i, 1, document, this.defaultFont, pdfWriter, false, true, 0);
                        m575a(m538a, pdfPTable);
                        int realRowHeight = m538a.getRealRowHeight();
                        this.lastTop += realRowHeight;
                        i += realRowHeight;
                    }
                }
                if (!this.fixedPrintTailMap.containsKey(String.valueOf(parseInt))) {
                    setFooterImage(pdfWriter);
                }
                z2 = true;
            }
            if (i + mergeHeight + 4 > this.paperHeight) {
                if (null != pdfPTable) {
                    pdfPTable.setHorizontalAlignment(0);
                    document.add(pdfPTable);
                }
                Iterator<String> it = this.virtualCellList.iterator();
                while (it.hasNext()) {
                    m569a(it.next(), pdfWriter);
                }
                this.virtualCellList = new ArrayList();
                int i3 = this.paperHeight - i;
                i = 0;
                if (i3 > 0) {
                    if (!izHeightPaper.booleanValue()) {
                        document.newPage();
                        pdfWriter.setPageEmpty(false);
                    }
                    if (backgroundImage != null) {
                        document.add(backgroundImage);
                        this.isBackgroundGenerated = true;
                    }
                    if (!CollectionUtils.isEmpty(this.fixedPrintHeadMap)) {
                        this.lastTop = 0;
                        pdfPTable = new PdfPTable(columnWidthArray.length);
                        pdfPTable.setTotalWidth(columnWidthArray);
                        pdfPTable.setWidths(columnWidthArray);
                        pdfPTable.setLockedWidth(true);
                        pdfPTable.flushContent();
                        z = true;
                        for (String str3 : this.fixedPrintHeadMap.keySet()) {
                            JSONObject jSONObject4 = this.fixedPrintHeadMap.get(str3);
                            m538a = m538a(Integer.parseInt(str3), jSONObject4.getJSONObject(JmConst.JSON_CELLS), jSONObject4.getInteger("height"), i, 1, document, this.defaultFont, pdfWriter, true, false, 0);
                            m575a(m538a, pdfPTable);
                            int realRowHeight2 = m538a.getRealRowHeight();
                            this.lastTop += realRowHeight2;
                            i += realRowHeight2;
                        }
                        for (String str4 : this.fixedPrintHeadVirtualList) {
                            Layer layer = this.layerMap.get(str4);
                            if (null != layer) {
                                layer.setSuccess(false);
                                this.layerMap.put(str4, layer);
                                m569a(str4, pdfWriter);
                            }
                        }
                    }
                }
            }
            if (i == 0) {
                pdfPTable = new PdfPTable(columnWidthArray.length);
                pdfPTable.setTotalWidth(columnWidthArray);
                pdfPTable.setWidths(columnWidthArray);
                pdfPTable.setLockedWidth(true);
                if (izHeightPaper.booleanValue()) {
                    pdfPTable.setSplitLate(false);
                    pdfPTable.setSplitRows(true);
                }
                this.lastTop = 0;
            }
            if (backgroundImage != null && !this.isBackgroundGenerated.booleanValue()) {
                document.add(backgroundImage);
                this.isBackgroundGenerated = true;
            }
            if (!z2) {
                int realRowHeight3 = m538a.getRealRowHeight();
                if (!z) {
                    m575a(m538a, pdfPTable);
                } else {
                    m575a(m538a, pdfPTable);
                    realRowHeight3 = m538a.getRealRowHeight();
                }
                this.lastTop += realRowHeight3;
                i += realRowHeight3;
            } else if (this.lastTop == 0) {
                m575a(openPdfTableRow, pdfPTable);
                this.lastTop += openPdfTableRow.getRealRowHeight();
                i += openPdfTableRow.getRealRowHeight();
            } else if (!this.fixedPrintHeadMap.isEmpty() && null != m538a) {
                m575a(m538a, pdfPTable);
                this.lastTop += m538a.getRealRowHeight();
                i += m538a.getRealRowHeight();
            }
        }
        if (pdfPTable != null) {
            try {
                pdfPTable.setHorizontalAlignment(0);
                document.add(pdfPTable);
                Iterator<String> it2 = this.virtualCellList.iterator();
                while (it2.hasNext()) {
                    m569a(it2.next(), pdfWriter);
                }
                this.virtualCellList = new ArrayList();
                setFooterImage(pdfWriter);
            } catch (DocumentException e) {
                e.printStackTrace();
            }
        } else {
            document.newPage();
            pdfWriter.setPageEmpty(false);
        }
        return document;
    }

    private void setFooterImage(PdfWriter pdfWriter) {
        for (String str : this.fixedPrintFooterVirtualList) {
            Layer layer = this.layerMap.get(str);
            if (null != layer) {
                layer.setSuccess(false);
                this.layerMap.put(str, layer);
                m569a(str, pdfWriter);
            }
        }
    }

    /* JADX WARN: Failed to calculate best type for var: r20v0 ??
    java.lang.NullPointerException: Cannot invoke "jadx.core.dex.instructions.args.InsnArg.getType()" because "changeArg" is null
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.moveListener(TypeUpdate.java:439)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.runListeners(TypeUpdate.java:232)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.requestUpdate(TypeUpdate.java:212)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.updateTypeForSsaVar(TypeUpdate.java:183)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.updateTypeChecked(TypeUpdate.java:112)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.apply(TypeUpdate.java:83)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.apply(TypeUpdate.java:56)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.calculateFromBounds(FixTypesVisitor.java:156)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.setBestType(FixTypesVisitor.java:133)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.deduceType(FixTypesVisitor.java:238)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.tryDeduceTypes(FixTypesVisitor.java:221)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.visit(FixTypesVisitor.java:91)
     */
    /* JADX WARN: Failed to calculate best type for var: r20v0 ??
    java.lang.NullPointerException: Cannot invoke "jadx.core.dex.instructions.args.InsnArg.getType()" because "changeArg" is null
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.moveListener(TypeUpdate.java:439)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.runListeners(TypeUpdate.java:232)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.requestUpdate(TypeUpdate.java:212)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.updateTypeForSsaVar(TypeUpdate.java:183)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.updateTypeChecked(TypeUpdate.java:112)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.apply(TypeUpdate.java:83)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.apply(TypeUpdate.java:56)
    	at jadx.core.dex.visitors.typeinference.TypeInferenceVisitor.calculateFromBounds(TypeInferenceVisitor.java:145)
    	at jadx.core.dex.visitors.typeinference.TypeInferenceVisitor.setBestType(TypeInferenceVisitor.java:123)
    	at jadx.core.dex.visitors.typeinference.TypeInferenceVisitor.lambda$runTypePropagation$2(TypeInferenceVisitor.java:101)
    	at java.base/java.util.ArrayList.forEach(ArrayList.java:1511)
    	at jadx.core.dex.visitors.typeinference.TypeInferenceVisitor.runTypePropagation(TypeInferenceVisitor.java:101)
    	at jadx.core.dex.visitors.typeinference.TypeInferenceVisitor.visit(TypeInferenceVisitor.java:75)
     */
    /* JADX WARN: Failed to calculate best type for var: r21v0 ??
    java.lang.NullPointerException: Cannot invoke "jadx.core.dex.instructions.args.InsnArg.getType()" because "changeArg" is null
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.moveListener(TypeUpdate.java:439)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.runListeners(TypeUpdate.java:232)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.requestUpdate(TypeUpdate.java:212)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.updateTypeForSsaVar(TypeUpdate.java:183)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.updateTypeChecked(TypeUpdate.java:112)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.apply(TypeUpdate.java:83)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.apply(TypeUpdate.java:56)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.calculateFromBounds(FixTypesVisitor.java:156)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.setBestType(FixTypesVisitor.java:133)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.deduceType(FixTypesVisitor.java:238)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.tryDeduceTypes(FixTypesVisitor.java:221)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.visit(FixTypesVisitor.java:91)
     */
    /* JADX WARN: Failed to calculate best type for var: r21v0 ??
    java.lang.NullPointerException: Cannot invoke "jadx.core.dex.instructions.args.InsnArg.getType()" because "changeArg" is null
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.moveListener(TypeUpdate.java:439)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.runListeners(TypeUpdate.java:232)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.requestUpdate(TypeUpdate.java:212)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.updateTypeForSsaVar(TypeUpdate.java:183)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.updateTypeChecked(TypeUpdate.java:112)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.apply(TypeUpdate.java:83)
    	at jadx.core.dex.visitors.typeinference.TypeUpdate.apply(TypeUpdate.java:56)
    	at jadx.core.dex.visitors.typeinference.TypeInferenceVisitor.calculateFromBounds(TypeInferenceVisitor.java:145)
    	at jadx.core.dex.visitors.typeinference.TypeInferenceVisitor.setBestType(TypeInferenceVisitor.java:123)
    	at jadx.core.dex.visitors.typeinference.TypeInferenceVisitor.lambda$runTypePropagation$2(TypeInferenceVisitor.java:101)
    	at java.base/java.util.ArrayList.forEach(ArrayList.java:1511)
    	at jadx.core.dex.visitors.typeinference.TypeInferenceVisitor.runTypePropagation(TypeInferenceVisitor.java:101)
    	at jadx.core.dex.visitors.typeinference.TypeInferenceVisitor.visit(TypeInferenceVisitor.java:75)
     */
    /* JADX WARN: Multi-variable type inference failed. Error: java.lang.NullPointerException: Cannot invoke "jadx.core.dex.instructions.args.RegisterArg.getSVar()" because the return value of "jadx.core.dex.nodes.InsnNode.getResult()" is null
    	at jadx.core.dex.visitors.typeinference.AbstractTypeConstraint.collectRelatedVars(AbstractTypeConstraint.java:31)
    	at jadx.core.dex.visitors.typeinference.AbstractTypeConstraint.<init>(AbstractTypeConstraint.java:19)
    	at jadx.core.dex.visitors.typeinference.TypeSearch$1.<init>(TypeSearch.java:376)
    	at jadx.core.dex.visitors.typeinference.TypeSearch.makeMoveConstraint(TypeSearch.java:376)
    	at jadx.core.dex.visitors.typeinference.TypeSearch.makeConstraint(TypeSearch.java:361)
    	at jadx.core.dex.visitors.typeinference.TypeSearch.collectConstraints(TypeSearch.java:341)
    	at java.base/java.util.ArrayList.forEach(ArrayList.java:1511)
    	at jadx.core.dex.visitors.typeinference.TypeSearch.run(TypeSearch.java:60)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.runMultiVariableSearch(FixTypesVisitor.java:116)
    	at jadx.core.dex.visitors.typeinference.FixTypesVisitor.visit(FixTypesVisitor.java:91)
     */
    /* JADX WARN: Not initialized variable reg: 20, insn: 0x02e7: MOVE (r0 I:??[int, float, boolean, short, byte, char, OBJECT, ARRAY]) = (r20 I:??[int, float, boolean, short, byte, char, OBJECT, ARRAY]) A[TRY_LEAVE], block:B:95:0x02e7 */
    /* JADX WARN: Not initialized variable reg: 21, insn: 0x02ec: MOVE (r0 I:??[int, float, boolean, short, byte, char, OBJECT, ARRAY]) = (r21 I:??[int, float, boolean, short, byte, char, OBJECT, ARRAY]), block:B:97:0x02ec */
    /* JADX WARN: Type inference failed for: r20v0, types: [java.io.ByteArrayOutputStream] */
    /* JADX WARN: Type inference failed for: r21v0, types: [java.lang.Throwable] */
    /* renamed from: a */
    public void m529a(HttpServletResponse httpServletResponse) throws IOException {
        m558e();
        if (this.rowConfig == null || this.rowConfig.keySet().size() == 0) {
            this.success = false;
            this.error = "无导出数据!";
            return;
        }
        httpServletResponse.setContentType("text/plain;charaset=utf-8");
        httpServletResponse.setContentType("application/vnd.ms-pdf");
        httpServletResponse.setHeader("Content-Disposition", "attachment; filename=export.pdf");
        ServletOutputStream outputStream = httpServletResponse.getOutputStream();
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        Document document = new Document(this.pageMargin);
        boolean z = true;
        if (this.background != null && this.background.m502a()) {
            z = false;
        }
        if (z) {
            int marginX = this.printConfig.getMarginX();
            int marginY = this.printConfig.getMarginY();
            document.setMargins(marginX, marginX, marginY, marginY);
        } else {
            document.setMargins(0.0f, 0.0f, 0.0f, 0.0f);
        }
        PdfWriter pdfWriter = null;
        try {
            pdfWriter = PdfWriter.getInstance(document, byteArrayOutputStream);
        } catch (DocumentException e) {
            e.printStackTrace();
        }
        document.open();
        m528a(document, pdfWriter);
        if (null != pdfWriter) {
            try {
                try {
                    float width = document.getPageSize().getWidth();
                    float bottomMargin = document.bottomMargin();
                    float rightMargin = document.rightMargin();
                    float leftMargin = document.leftMargin();
                    document.close();
                    int pageNumber = pdfWriter.getPageNumber() - 1;
                    PdfReader pdfReader = new PdfReader(byteArrayOutputStream.toByteArray());
                    ByteArrayOutputStream byteArrayOutputStream2 = new ByteArrayOutputStream();
                    Throwable th = null;
                    DataOutputStream dataOutputStream = new DataOutputStream(byteArrayOutputStream2);
                    Throwable th2 = null;
                    try {
                        try {
                            Document document2 = new Document();
                            document2.open();
                            PdfStamper pdfStamper = new PdfStamper(pdfReader, dataOutputStream);
                            if (this.printConfig.getPaginationShow().booleanValue() || this.printConfig.getWatermarkShow().booleanValue()) {
                                for (int i = 1; i <= pageNumber; i++) {
                                    PdfContentByte overContent = pdfStamper.getOverContent(i);
                                    if (this.printConfig.getPaginationShow().booleanValue()) {
                                        String str = i + "/" + pageNumber;
                                        overContent.beginText();
                                        overContent.setFontAndSize(this.defaultFont.getBaseFont(), 10.0f);
                                        if (JmConst.LEFT.equals(this.printConfig.getPaginationLocation())) {
                                            overContent.setTextMatrix(leftMargin, bottomMargin - 8.0f);
                                        } else if (JmConst.MIDDLE.equals(this.printConfig.getPaginationLocation())) {
                                            overContent.setTextMatrix((width - 18.0f) / 2.0f, bottomMargin - 8.0f);
                                        } else if ("right".equals(this.printConfig.getPaginationLocation())) {
                                            overContent.setTextMatrix((width - leftMargin) - rightMargin, bottomMargin - 8.0f);
                                        }
                                        overContent.showText(str);
                                        overContent.endText();
                                    }
                                    if (this.printConfig.getWatermarkShow().booleanValue()) {
                                        m576a(overContent);
                                    }
                                }
                            }
                            pdfStamper.close();
                            outputStream.write(byteArrayOutputStream2.toByteArray());
                            byteArrayOutputStream.flush();
                            byteArrayOutputStream.close();
                            m530a();
                            document2.close();
                            outputStream.flush();
                            outputStream.close();
                            if (dataOutputStream != null) {
                                if (0 != 0) {
                                    try {
                                        dataOutputStream.close();
                                    } catch (Throwable th3) {
                                        th2.addSuppressed(th3);
                                    }
                                } else {
                                    dataOutputStream.close();
                                }
                            }
                            if (byteArrayOutputStream2 != null) {
                                if (0 != 0) {
                                    try {
                                        byteArrayOutputStream2.close();
                                    } catch (Throwable th4) {
                                        th.addSuppressed(th4);
                                    }
                                } else {
                                    byteArrayOutputStream2.close();
                                }
                            }
                        } catch (Throwable th5) {
                            if (dataOutputStream != null) {
                                if (th2 != null) {
                                    try {
                                        dataOutputStream.close();
                                    } catch (Throwable th6) {
                                        th2.addSuppressed(th6);
                                    }
                                } else {
                                    dataOutputStream.close();
                                }
                            }
                            throw th5;
                        }
                    } catch (Throwable th7) {
                        th2 = th7;
                        throw th7;
                    }
                } catch (IOException e2) {
                    e2.printStackTrace();
                }
            } finally {
            }
        }
    }

    /* renamed from: a */
    public void m530a() {
        this.rowConfig.clear();
        this.columnConfig.clear();
        this.styleConfig.clear();
        if (this.displayConfig != null) {
            this.displayConfig.clear();
        }
        this.layerMap.clear();
        this.layerDataMap.clear();
        this.columnLeftMap.clear();
        this.cellBorderWidthMap.clear();
        this.mergedCellMap.clear();
        this.virtualCellMap.clear();
        this.fixedPrintHeadVirtualList.clear();
        this.fixedPrintFooterVirtualList.clear();
        this.splitRowMap.clear();
        this.rowConfig = null;
        this.columnConfig = null;
        this.styleConfig = null;
        this.displayConfig = null;
        this.layerMap = null;
        this.layerDataMap = null;
        this.columnLeftMap = null;
        this.cellBorderWidthMap = null;
        this.mergedCellMap = null;
        this.virtualCellMap = null;
        this.fixedPrintHeadVirtualList = null;
        this.fixedPrintFooterVirtualList = null;
        this.defaultFont = null;
        this.splitRowMap = null;
    }

    /* renamed from: d */
    private void m531d() {
        FontFactory.register(JmConst.FONT_PATH, JmConst.FONT_SONG);
        this.defaultFont = FontFactory.getFont(JmConst.FONT_SONG, "Identity-H", true);
    }

    /* renamed from: a */
    private int[] m532a(JSONObject jSONObject, Integer num, int i, List<String> list) {
        int m536a;
        int intValue = num.intValue();
        int[] iArr = {0, 0, 0};
        int i2 = 0;
        for (String str : jSONObject.keySet()) {
            int parseInt = Integer.parseInt(str);
            if (!m556a(i, parseInt)) {
                JSONObject jSONObject2 = jSONObject.getJSONObject(str);
                if (jSONObject2.containsKey("virtual")) {
                    Layer layer = this.layerMap.get(jSONObject2.getString("virtual"));
                    if (OkConvertUtils.isNotEmpty(layer)) {
                        intValue = layer.getHeight();
                        m533a(i, layer.getRowspan(), list);
                    }
                    i2 = -1;
                }
                if (jSONObject2.containsKey(JmConst.RENDERED) && OkConvertUtils.isNotEmpty(jSONObject2.get(JmConst.RENDERED)) && jSONObject2.containsKey(JmConst.JSON_MERGE)) {
                    intValue = m534a(jSONObject2, Integer.valueOf(i));
                    m533a(i, jSONObject2.getJSONArray(JmConst.JSON_MERGE).getIntValue(0), list);
                }
                if (jSONObject2.containsKey(JmConst.JSON_MERGE) && jSONObject2.containsKey("height")) {
                    int intValue2 = jSONObject2.getInteger("height").intValue();
                    if (intValue2 > intValue) {
                        intValue = intValue2;
                    }
                    m533a(i, jSONObject2.getJSONArray(JmConst.JSON_MERGE).getIntValue(0), list);
                }
                if (m535b(jSONObject2)) {
                    String string = jSONObject2.getString("text");
                    int i3 = 10;
                    JSONObject jSONObject3 = this.styleConfig.getJSONObject(jSONObject2.getInteger(JmConst.CELL_STYLE).intValue());
                    if (jSONObject3.containsKey(JmConst.FONT)) {
                        JSONObject jSONObject4 = jSONObject3.getJSONObject(JmConst.FONT);
                        if (jSONObject4.containsKey(JmConst.SIZE)) {
                            i3 = jSONObject4.getInteger(JmConst.SIZE).intValue();
                        }
                    }
                    if (OkConvertUtils.isNotEmpty(string) && OkConvertUtils.isNotEmpty(string.trim()) && (m536a = ((int) (m536a(jSONObject2, i3, parseInt) / this.ratio)) + 1) > intValue) {
                        intValue = m536a;
                        iArr[2] = 1;
                    }
                }
            }
        }
        iArr[0] = intValue;
        iArr[1] = i2;
        return iArr;
    }

    /* renamed from: a */
    private void m533a(int i, int i2, List<String> list) {
        if (null == list) {
            return;
        }
        int i3 = i + i2;
        for (int i4 = i; i4 <= i3; i4++) {
            String valueOf = String.valueOf(i4);
            if (!list.contains(valueOf)) {
                list.add(valueOf);
            }
        }
    }

    /* renamed from: a */
    private int m534a(JSONObject jSONObject, Integer num) {
        int i;
        int i2;
        int intValue = num.intValue() + jSONObject.getJSONArray(JmConst.JSON_MERGE).getIntValue(0);
        int i3 = 0;
        for (int intValue2 = num.intValue(); intValue2 <= intValue; intValue2++) {
            JSONObject jSONObject2 = this.rowConfig.getJSONObject(String.valueOf(intValue2));
            if (null == jSONObject2) {
                return i3 + this.tableHeight;
            }
            if (jSONObject2.containsKey("height")) {
                int intValue3 = jSONObject2.getIntValue("height");
                i = i3;
                i2 = intValue3;
            } else {
                i = i3;
                i2 = this.tableHeight;
            }
            i3 = i + i2;
        }
        return i3;
    }

    /* renamed from: b */
    private boolean m535b(JSONObject jSONObject) {
        if (jSONObject.containsKey(JmConst.CELL_STYLE)) {
            JSONObject jSONObject2 = this.styleConfig.getJSONObject(jSONObject.getInteger(JmConst.CELL_STYLE).intValue());
            if (jSONObject2 != null && jSONObject2.containsKey("textwrap") && jSONObject2.getBoolean("textwrap").booleanValue()) {
                return true;
            }
            return false;
        }
        return false;
    }

    /* renamed from: a */
    private float m536a(JSONObject jSONObject, int i, int i2) {
        String string = jSONObject.getString("text");
        String str = JmConst.STRING_EMPTY;
        Integer integer = jSONObject.getInteger(JmConst.CELL_STYLE);
        if (integer != null) {
            JSONObject jSONObject2 = this.styleConfig.getJSONObject(integer.intValue());
            if (jSONObject2.containsKey(JmConst.JSON_FORMAT)) {
                str = jSONObject2.getString(JmConst.JSON_FORMAT);
            }
        }
        String m574a = m574a(jSONObject, str, string);
        float m537a = m537a(jSONObject, i2);
        String str2 = JmConst.STRING_EMPTY;
        float f = 0.0f;
        int i3 = 0;
        if (m574a.contains("\n")) {
            for (int i4 = 0; i4 < m574a.split("\\n").length; i4++) {
                i3++;
            }
        } else {
            i3 = 1;
        }
        for (int i5 = 0; i5 < m574a.length(); i5++) {
            if (m574a.charAt(i5) != '\n') {
                str2 = str2 + String.valueOf(m574a.charAt(i5));
                f = this.defaultFont.getBaseFont().getWidthPoint(str2, i + 2);
            }
            if (f > m537a) {
                i3++;
                str2 = JmConst.STRING_EMPTY;
            }
        }
        return i3 * (i + 2);
    }

    /* renamed from: a */
    private float m537a(JSONObject jSONObject, int i) {
        float floatValue;
        int i2;
        JSONArray jSONArray = jSONObject.getJSONArray(JmConst.JSON_MERGE);
        if (jSONArray != null) {
            int intValue = 1 + jSONArray.getInteger(1).intValue();
            if (this.maxColumnIndex > 0 && (i2 = (i + intValue) - 1) > this.maxColumnIndex) {
                intValue -= i2 - this.maxColumnIndex;
            }
            if (intValue > 1) {
                int i3 = intValue;
                int i4 = 0;
                int i5 = 0;
                while (i3 > 1) {
                    i3 = intValue - i5;
                    i4 = (int) (i4 + this.columnWidths.get(i + i5).floatValue());
                    i5++;
                }
                floatValue = i4;
            } else {
                floatValue = this.columnWidths.get(i).floatValue();
            }
        } else {
            floatValue = this.columnWidths.get(i).floatValue();
        }
        return floatValue;
    }

    /* renamed from: a */
    private OpenPdfTableRow m538a(int i, JSONObject jSONObject, Integer num, int i2, int i3, Document document, Font font, PdfWriter pdfWriter, boolean z, boolean z2, int i4) {
        ArrayList arrayList = new ArrayList();
        if (num == null) {
            num = Integer.valueOf(this.tableHeight);
        }
        int[] m532a = m532a(jSONObject, num, i, (List<String>) null);
        int i5 = m532a[0];
        int i6 = m532a[1];
        boolean z3 = false;
        if (i2 + i5 + 4 > this.paperHeight) {
            this.lastTop = 0;
            z3 = true;
        }
        if (i4 > 0) {
            if (i2 + m577a(jSONObject, i, num) + i4 + 4.0f > this.paperHeight && !this.splitRowMap.containsKey(Integer.valueOf(i))) {
                m578a(jSONObject, i4, i, (this.paperHeight - i2) - 4);
            }
        }
        boolean z4 = false;
        float f = 0.0f;
        HashMap hashMap = new HashMap();
        for (String str : jSONObject.keySet()) {
            int parseInt = Integer.parseInt(str);
            if (this.maxColumnIndex > 0 && parseInt > this.maxColumnIndex) {
                break;
            }
            if (parseInt != -1) {
                JSONObject jSONObject2 = jSONObject.getJSONObject(str);
                PdfPCell m539a = m539a(i, parseInt, jSONObject2, num, i5, z3, pdfWriter, i6, z, z2, hashMap);
                if (m539a != null) {
                    f += m539a.getWidth();
                    if (f > this.tableWidth) {
                        break;
                    }
                    arrayList.add(m539a);
                }
                if (!z4 && m552a(jSONObject2.getInteger(JmConst.CELL_STYLE)).m518a()) {
                    z4 = true;
                }
                m543a(jSONObject2, i, parseInt, i3, z4);
            }
        }
        int i7 = m532a[1];
        if (i7 > i5) {
            i5 = i7;
        }
        boolean z5 = false;
        if (hashMap.containsKey("izHeightPaper")) {
            z5 = true;
        }
        OpenPdfTableRow openPdfTableRow = new OpenPdfTableRow(arrayList, num.intValue(), i5, z4, z5);
        if (m532a[2] == 1) {
            openPdfTableRow.setHasTextWarpCell(true);
            openPdfTableRow.setHeight(num.intValue() + 10);
        }
        return openPdfTableRow;
    }

    /* renamed from: a */
    private PdfPCell m539a(int i, int i2, JSONObject jSONObject, Integer num, int i3, boolean z, PdfWriter pdfWriter, int i4, boolean z2, boolean z3, Map<String, Boolean> map) {
        float floatValue;
        float m526a;
        float intValue;
        int intValue2;
        int i5;
        boolean z4 = true;
        Range m557b = m557b(i, i2);
        if (m557b != null) {
            int sri = m557b.getSri();
            int sci = m557b.getSci();
            if (z && i > sri && !jSONObject.containsKey("izSplit")) {
                jSONObject = m542a(sri, sci, i, m557b);
                if (jSONObject == null) {
                    return null;
                }
                z4 = false;
            } else if (!jSONObject.containsKey("izSplit")) {
                return null;
            }
        }
        Integer integer = jSONObject.getInteger(JmConst.CELL_STYLE);
        OpenPdfStyle m552a = m552a(integer);
        String string = jSONObject.getString("text");
        String string2 = jSONObject.getString(JmConst.CELL_DISPLAY);
        int i6 = 1;
        int i7 = 1;
        JSONArray jSONArray = jSONObject.getJSONArray(JmConst.JSON_MERGE);
        if (jSONArray != null) {
            i6 = 1 + jSONArray.getInteger(0).intValue();
            i7 = 1 + jSONArray.getInteger(1).intValue();
            if (this.maxColumnIndex > 0 && (i5 = (i2 + i7) - 1) > this.maxColumnIndex) {
                i7 -= i5 - this.maxColumnIndex;
            }
            if (i7 > 1) {
                int i8 = i7;
                int i9 = 0;
                int i10 = 0;
                while (i8 > 1) {
                    i8 = i7 - i10;
                    i9 = (int) (i9 + this.columnWidths.get(i2 + i10).floatValue());
                    i10++;
                }
                floatValue = i9;
            } else {
                floatValue = this.columnWidths.get(i2).floatValue();
            }
            if (z4) {
                m541a(i, i2, jSONObject);
            }
        } else {
            floatValue = this.columnWidths.get(i2).floatValue();
        }
        boolean m535b = m535b(jSONObject);
        if (i6 > 1) {
            if (jSONObject.containsKey(JmConst.JSON_MERGE) && jSONObject.containsKey("height") && (intValue2 = jSONObject.getInteger("height").intValue()) > num.intValue()) {
                i3 = intValue2;
            }
            if (m535b) {
                m526a = m540a(integer, jSONObject, i2, Integer.valueOf(i3), 0.0f);
            } else {
                m526a = m526a(i3);
            }
            intValue = i3;
        } else if (m535b) {
            m526a = m540a(integer, jSONObject, i2, num, 0.0f);
            intValue = i3;
        } else {
            m526a = m526a(num.intValue());
            intValue = num.intValue();
        }
        if (i4 == -1) {
            m526a = m526a(num.intValue());
        }
        PdfPCell pdfPCell = new PdfPCell();
        pdfPCell.setColspan(i7);
        pdfPCell.setRowspan(i6);
        pdfPCell.setBorder(0);
        pdfPCell.setPadding(0.0f);
        if (m526a < this.printConfig.getHeight()) {
            pdfPCell.setMinimumHeight(m526a);
        } else if (m535b) {
            map.put("izHeightPaper", true);
        }
        this.cellBorderWidthMap.put(Integer.valueOf(i2), Float.valueOf(m552a.m515a(pdfPCell)[0]));
        Font m517a = m552a.m517a(pdfPCell, i3);
        if (z2 && !jSONObject.containsKey(JmConst.JSON_CELL_FIXED_HEAD)) {
            pdfPCell.setPhrase(new Phrase(" "));
            String string3 = jSONObject.getString("virtual");
            if (OkConvertUtils.isNotEmpty(string3) && !this.fixedPrintHeadVirtualList.contains(string3)) {
                this.fixedPrintHeadVirtualList.add(string3);
            }
            return pdfPCell;
        }
        if (z3 && !jSONObject.containsKey(JmConst.JSON_CELL_FIXED_TAIL)) {
            pdfPCell.setPhrase(new Phrase(" "));
            return pdfPCell;
        }
        Phrase paragraph = new Paragraph();
        if (CommonConstant.IMG.equals(string2)) {
            if (OkConvertUtils.isNotEmpty(string) && OkConvertUtils.isNotEmpty(string.trim())) {
                m544a(pdfPCell, string, floatValue, m526a);
            }
        } else if (CommonConstant.QRCODE.equals(string2)) {
            if (OkConvertUtils.isNotEmpty(string) && OkConvertUtils.isNotEmpty(string.trim())) {
                m547b(pdfPCell, jSONObject, floatValue, m526a);
            }
        } else if (CommonConstant.BARCODE.equals(string2)) {
            if (OkConvertUtils.isNotEmpty(string) && OkConvertUtils.isNotEmpty(string.trim())) {
                m546a(pdfPCell, jSONObject, floatValue, m526a);
            }
        } else if (jSONObject.containsKey(JmConst.CELL_LINE_START)) {
            if (OkConvertUtils.isNotEmpty(string) && OkConvertUtils.isNotEmpty(string.trim())) {
                m548a(pdfPCell, string, jSONObject.get(JmConst.CELL_LINE_START), floatValue, intValue, m552a, m517a, pdfWriter);
            }
        } else if (JmConst.CELL_FORMAT_RICH_TEXT.equals(m552a.getFormat()) || JmConst.CELL_FORMAT_RICH_TEXT.equals(string2)) {
            if (OkConvertUtils.isNotEmpty(string) && OkConvertUtils.isNotEmpty(string.trim())) {
                if (m526a == 0.0f) {
                    m526a = (intValue * 3.0f) / 4.0f;
                }
                m545a(pdfPCell, floatValue, m526a, HtmlToImgUtil.convertHtmlToImage(UriUtils.decode(string, "UTF-8"), JmConst.STRING_EMPTY, BigDecimal.valueOf(this.columnWidths.get(i2).floatValue()).intValue(), (int) m526a));
            }
        } else if (JmConst.CELL_FORMAT_BASIMG.equals(string2)) {
            if (OkConvertUtils.isNotEmpty(string) && OkConvertUtils.isNotEmpty(string.trim())) {
                m545a(pdfPCell, floatValue, m526a, OkConvertUtils.decodeBase64(string.replace("data:image/png;base64,", JmConst.STRING_EMPTY).replace("data:image/jpeg;base64,", JmConst.STRING_EMPTY)));
            }
        } else {
            if (string == null) {
                string = JmConst.STRING_EMPTY;
            }
            String m574a = m574a(jSONObject, m552a.getFormat(), string);
            Phrase paragraph2 = new Paragraph();
            paragraph2.setFont(m517a);
            if (m535b) {
                pdfPCell.setNoWrap(false);
                paragraph2.setLeading(m552a.getFontSize() + 1);
                paragraph2.add(m574a);
                if (m526a(num.intValue()) != m526a) {
                    pdfPCell.setPaddingBottom(5.0f);
                }
            } else {
                pdfPCell.setNoWrap(true);
                if (m552a.m518a()) {
                    floatValue -= 4.0f;
                }
                String str = JmConst.STRING_EMPTY;
                float widthPoint = floatValue - (this.defaultFont.getBaseFont().getWidthPoint(" ", m552a.getFontSize()) * 2.0f);
                for (int i11 = 0; i11 < m574a.length(); i11++) {
                    str = str + String.valueOf(m574a.charAt(i11));
                    if (this.defaultFont.getBaseFont().getWidthPoint(str, m552a.getFontSize()) > widthPoint) {
                        break;
                    }
                }
                paragraph2.add(str);
            }
            pdfPCell.setPhrase(new Phrase(paragraph2));
            paragraph = paragraph2;
        }
        String string4 = jSONObject.getString("virtual");
        String trim = OkConvertUtils.getString(string, JmConst.STRING_EMPTY).trim();
        if (OkConvertUtils.isNotEmpty(string4) && OkConvertUtils.isEmpty(trim)) {
            pdfPCell.setPhrase(new Phrase(JIMU_VIRTUAL_ + i + CommonConstant.UNDERSCORE + i2));
            this.virtualMap.put(i + CommonConstant.UNDERSCORE + i2, string4);
        } else if (OkConvertUtils.isNotEmpty(string4) && OkConvertUtils.isNotEmpty(trim) && i7 > 1) {
            paragraph.set(0, new Paragraph(JIMU_VIRTUAL_ + i + CommonConstant.UNDERSCORE + i2 + CommonConstant.UNDERSCORE + trim));
            pdfPCell.setPhrase(new Phrase(paragraph));
            this.virtualMap.put(i + CommonConstant.UNDERSCORE + i2, string4);
        }
        if (this.printConfig.getMarginX() == 0) {
            pdfPCell.setPaddingLeft(0.0f);
            pdfPCell.setPaddingRight(0.0f);
        }
        if (this.printConfig.getMarginY() == 0) {
            pdfPCell.setPaddingTop(0.0f);
            pdfPCell.setPaddingBottom(0.0f);
        }
        return pdfPCell;
    }

    /* renamed from: a */
    private float m540a(Integer num, JSONObject jSONObject, int i, Integer num2, float f) {
        float m526a;
        int i2 = 10;
        JSONObject jSONObject2 = this.styleConfig.getJSONObject(num.intValue());
        if (jSONObject2.containsKey(JmConst.FONT)) {
            JSONObject jSONObject3 = jSONObject2.getJSONObject(JmConst.FONT);
            if (jSONObject3.containsKey(JmConst.SIZE)) {
                i2 = jSONObject3.getInteger(JmConst.SIZE).intValue();
            }
        }
        float m536a = m536a(jSONObject, i2, i);
        if (m536a > m526a(num2.intValue())) {
            m526a = m536a;
        } else {
            m526a = m526a(num2.intValue());
        }
        return m526a;
    }

    /* renamed from: a */
    private void m541a(int i, int i2, JSONObject jSONObject) {
        this.mergedCellMap.put(JmConst.JSON_ROW + i + JmConst.JSON_COL + i2, jSONObject);
    }

    /* renamed from: a */
    private JSONObject m542a(int i, int i2, int i3, Range range) {
        JSONObject jSONObject = this.mergedCellMap.get(JmConst.JSON_ROW + i + JmConst.JSON_COL + i2);
        this.mergedCellMap.put(JmConst.JSON_ROW + i3 + JmConst.JSON_COL + i2, jSONObject);
        JSONArray jSONArray = jSONObject.getJSONArray(JmConst.JSON_MERGE);
        JSONObject parseObject = JSONObject.parseObject(jSONObject.toJSONString());
        jSONArray.set(0, Integer.valueOf(jSONArray.getInteger(0).intValue() - (i3 - i)));
        parseObject.put(JmConst.JSON_MERGE, jSONArray);
        return parseObject;
    }

    /* renamed from: a */
    private void m543a(JSONObject jSONObject, int i, int i2, int i3, boolean z) {
        boolean m506a;
        if (jSONObject.containsKey("virtual")) {
            String string = jSONObject.getString("virtual");
            Layer layer = this.layerMap.get(string);
            if (layer == null) {
                m506a = true;
                layer = new Layer();
            } else {
                m506a = layer.m506a(i, i2, string);
            }
            if (m506a) {
                Float f = this.columnLeftMap.get(Integer.valueOf(i2));
                if (f == null) {
                    f = Float.valueOf(0.0f);
                }
                layer.m505a(f.floatValue() + 0.0f, this.lastTop, i, i2, i3);
                layer.setLeftBorder(z);
                layer.setVirtual(string);
                this.layerMap.put(string, layer);
            }
        }
    }

    /* renamed from: a */
    private void m544a(PdfPCell pdfPCell, String str, float f, float f2) {
        byte[] m571a = m571a(str);
        if (null == m571a) {
            return;
        }
        m545a(pdfPCell, f, f2, m571a);
    }

    /* renamed from: a */
    private void m545a(PdfPCell pdfPCell, float f, float f2, byte[] bArr) {
        Image image = null;
        try {
            image = Image.getInstance(bArr);
        } catch (IOException e) {
            e.printStackTrace();
        } catch (BadElementException e2) {
            e2.printStackTrace();
        }
        image.scaleAbsoluteWidth(f);
        image.scaleAbsoluteHeight(f2);
        pdfPCell.setPadding(2.0f);
        pdfPCell.setImage(image);
        pdfPCell.setFixedHeight(f2);
    }

    /* renamed from: a */
    private void m546a(PdfPCell pdfPCell, JSONObject jSONObject, float f, float f2) {
        String string = jSONObject.getString("text");
        Integer integer = jSONObject.getInteger("config");
        JSONObject jSONObject2 = new JSONObject();
        if (integer != null) {
            Object obj = this.displayConfig.get(integer);
            if (OkConvertUtils.isNotEmpty(obj)) {
                jSONObject2 = JSONObject.parseObject(obj.toString());
            }
        }
        Image image = null;
        try {
            image = Image.getInstance(GoogleBarCodeUtils.generateBarCodeImage(string, jSONObject2, (int) f2));
        } catch (BadElementException | IOException e) {
            e.printStackTrace();
        }
        image.scaleAbsoluteWidth(f);
        image.scaleAbsoluteHeight(f2);
        pdfPCell.setPadding(0.0f);
        pdfPCell.setImage(image);
        pdfPCell.setVerticalAlignment(5);
        pdfPCell.setHorizontalAlignment(1);
        pdfPCell.setFixedHeight(f2);
    }

    /* renamed from: b */
    private void m547b(PdfPCell pdfPCell, JSONObject jSONObject, float f, float f2) {
        float f3 = 0.0f;
        String string = jSONObject.getString("text");
        Integer integer = jSONObject.getInteger("config");
        if (integer != null) {
            Object obj = this.displayConfig.get(integer);
            if (OkConvertUtils.isNotEmpty(obj)) {
                JSONObject parseObject = JSONObject.parseObject(obj.toString());
                int intValue = parseObject.getInteger(JmConst.CELL_WIDTH).intValue();
                int intValue2 = parseObject.getInteger("height").intValue();
                if (intValue > intValue2) {
                    intValue = intValue2;
                }
                f3 = m526a(intValue);
            }
        } else {
            f3 = Math.min(f, f2);
        }
        try {
            Image image = Image.getInstance(GoogleBarCodeUtils.generateQRCodeOrBarCode(string, CommonConstant.QRCODE, Integer.valueOf((int) f3), Integer.valueOf((int) f3)));
            image.scaleAbsoluteWidth(f3);
            image.scaleAbsoluteHeight(f2);
            pdfPCell.setPadding(2.0f);
            pdfPCell.setImage(image);
            pdfPCell.setFixedHeight(f2);
        } catch (BadElementException | IOException e) {
            e.printStackTrace();
        }
    }

    /* renamed from: a */
    private void m548a(PdfPCell pdfPCell, String str, Object obj, float f, float f2, OpenPdfStyle openPdfStyle, Font font, PdfWriter pdfWriter) {
        String obj2 = obj.toString();
        String[] split = str.split(JmConst.JSON_CELL_TXT_SORT_SUFFIX);
        int fontSize = openPdfStyle.getFontSize() + 2;
        float f3 = (f * this.dpi) / 72.0f;
        PdfTemplate createTemplate = pdfWriter.getDirectContent().createTemplate(f3, f2);
        createTemplate.setFontAndSize(font.getBaseFont(), fontSize);
        if (CommonConstant.LEFT_TOP.equals(obj2)) {
            m549a(split, f3, f2, openPdfStyle, (PdfContentByte) createTemplate);
        } else {
            m550a(split, f3, f2, openPdfStyle, createTemplate);
        }
        Image image = null;
        try {
            image = Image.getInstance(createTemplate);
        } catch (BadElementException e) {
            e.printStackTrace();
        }
        image.scaleAbsoluteWidth(f3);
        image.scaleAbsoluteHeight(f2);
        image.setBorder(0);
        pdfPCell.setImage(image);
        pdfPCell.setHorizontalAlignment(0);
        pdfPCell.setPadding(2.0f);
    }

    /* renamed from: a */
    private void m549a(String[] strArr, float f, float f2, OpenPdfStyle openPdfStyle, PdfContentByte pdfContentByte) {
        int[] m551b = m551b(openPdfStyle.getColor());
        Color color = new Color(0, 0, 0);
        if (null != m551b && m551b.length > 2) {
            color = new Color(m551b[0], m551b[1], m551b[2]);
        }
        pdfContentByte.setColorStroke(color);
        pdfContentByte.setColorFill(color);
        if (strArr.length == 2) {
            pdfContentByte.beginText();
            pdfContentByte.setTextMatrix((float) ((f * 0.8d) - (strArr[1].length() * 2)), (float) (f2 * 0.7d));
            pdfContentByte.showText(strArr[1]);
            pdfContentByte.endText();
            pdfContentByte.beginText();
            pdfContentByte.setTextMatrix((float) (f * 0.1d), (float) (f2 * 0.1d));
            pdfContentByte.showText(strArr[0]);
            pdfContentByte.endText();
            pdfContentByte.setLineWidth(1.0f);
            pdfContentByte.moveTo(0.0f, f2);
            pdfContentByte.lineTo(f, 0.0f);
            pdfContentByte.stroke();
        }
        if (strArr.length == 3) {
            pdfContentByte.beginText();
            pdfContentByte.setTextMatrix((float) ((f * 0.8d) - (strArr[2].length() * 2)), (float) (f2 * 0.7d));
            pdfContentByte.showText(strArr[2]);
            pdfContentByte.endText();
            pdfContentByte.beginText();
            pdfContentByte.setTextMatrix((float) (f * 0.1d), (float) (f2 * 0.1d));
            pdfContentByte.showText(strArr[0]);
            pdfContentByte.endText();
            pdfContentByte.beginText();
            pdfContentByte.setTextMatrix((float) ((f * 0.7d) - (strArr[1].length() * 2)), (float) (f2 * 0.1d));
            pdfContentByte.showText(strArr[1]);
            pdfContentByte.endText();
            pdfContentByte.setLineWidth(0.5f);
            pdfContentByte.moveTo(0.0f, f2);
            pdfContentByte.lineTo(f, (float) (f2 * 0.3d));
            pdfContentByte.stroke();
            pdfContentByte.moveTo(0.0f, f2);
            pdfContentByte.lineTo((float) (f * 0.7d), 0.0f);
            pdfContentByte.stroke();
        }
    }

    /* renamed from: a */
    private void m550a(String[] strArr, float f, float f2, OpenPdfStyle openPdfStyle, PdfTemplate pdfTemplate) {
        int[] m551b = m551b(openPdfStyle.getColor());
        Color color = new Color(0, 0, 0);
        if (null != m551b && m551b.length > 2) {
            color = new Color(m551b[0], m551b[1], m551b[2]);
        }
        pdfTemplate.setColorStroke(color);
        pdfTemplate.setColorFill(color);
        if (strArr.length == 2) {
            pdfTemplate.beginText();
            pdfTemplate.setTextMatrix((float) (f * 0.1d), (float) (f2 * 0.7d));
            pdfTemplate.showText(strArr[0]);
            pdfTemplate.endText();
            pdfTemplate.beginText();
            pdfTemplate.setTextMatrix((float) ((f * 0.8d) - (strArr[1].length() * 2)), (float) (f2 * 0.3d));
            pdfTemplate.showText(strArr[1]);
            pdfTemplate.endText();
            pdfTemplate.setLineWidth(0.5f);
            pdfTemplate.moveTo(0.0f, 0.0f);
            pdfTemplate.lineTo(f, f2);
            pdfTemplate.stroke();
        }
        if (strArr.length == 3) {
            pdfTemplate.beginText();
            pdfTemplate.setTextMatrix((float) ((f * 0.8d) - (strArr[1].length() * 2)), (float) (f2 * 0.8d));
            pdfTemplate.showText(strArr[1]);
            pdfTemplate.endText();
            pdfTemplate.beginText();
            pdfTemplate.setTextMatrix((float) ((f * 0.7d) - (strArr[2].length() * 2)), (float) (f2 * 0.1d));
            pdfTemplate.showText(strArr[2]);
            pdfTemplate.endText();
            pdfTemplate.beginText();
            pdfTemplate.setTextMatrix((float) (f * 0.1d), (float) (f2 * 0.8d));
            pdfTemplate.showText(strArr[0]);
            pdfTemplate.endText();
            pdfTemplate.setLineWidth(0.5f);
            pdfTemplate.moveTo(0.0f, 0.0f);
            pdfTemplate.lineTo((float) (f * 0.7d), f2);
            pdfTemplate.stroke();
            pdfTemplate.moveTo(0.0f, 0.0f);
            pdfTemplate.lineTo(f, (float) (f2 * 0.7d));
            pdfTemplate.stroke();
        }
    }

    /* renamed from: b */
    private int[] m551b(String str) {
        int[] iArr = new int[0];
        String m1194k = JmReportUtil.getColorValue(str);
        if (OkConvertUtils.isNotEmpty(m1194k)) {
            String[] split = m1194k.split(JmConst.COMMA);
            iArr = new int[]{Integer.parseInt(split[0]), Integer.parseInt(split[1]), Integer.parseInt(split[2])};
        }
        return iArr;
    }

    /* renamed from: a */
    private OpenPdfStyle m552a(Integer num) {
        if (num == null) {
            return new OpenPdfStyle(this.ratio, null);
        }
        return new OpenPdfStyle(this.ratio, this.styleConfig.getJSONObject(num.intValue()));
    }

    /* renamed from: a */
    public JSONObject m553a(JSONObject jSONObject) {
        return JmReportUtil.sortJsonObject(jSONObject);
    }

    private float[] getColumnWidthArray() {
        float width = this.pageMargin.getWidth() - (2 * this.printConfig.getMarginX());
        int size = this.columnWidths.size();
        ArrayList arrayList = new ArrayList();
        float f = 0.0f;
        int i = 0;
        while (true) {
            if (i >= size) {
                break;
            }
            this.columnLeftMap.put(Integer.valueOf(i), Float.valueOf(f));
            float floatValue = this.columnWidths.get(i).floatValue();
            f += floatValue;
            if (f > width) {
                f -= floatValue;
                this.maxColumnIndex = i - 1;
                break;
            }
            arrayList.add(Float.valueOf(floatValue));
            i++;
        }
        this.tableWidth = f;
        float[] fArr = new float[arrayList.size()];
        for (int i2 = 0; i2 < arrayList.size(); i2++) {
            fArr[i2] = ((Float) arrayList.get(i2)).floatValue();
        }
        return fArr;
    }

    /* renamed from: c */
    private void m554c(JSONObject jSONObject) {
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_PRINT_CONFIG);
        if (jSONObject2 != null) {
            this.printConfig = new OpenPdfPrintConfig(jSONObject2);
        } else {
            this.printConfig = new OpenPdfPrintConfig();
        }
        this.pageMargin = this.printConfig.getPdfPageSize();
        this.paperHeight = Math.round((this.pageMargin.getHeight() - (this.printConfig.getMarginY() * 2)) / this.ratio);
    }

    /* renamed from: a */
    private int[] m555a(JSONArray jSONArray, int i, int i2) {
        int intValue = i + jSONArray.getInteger(0).intValue();
        int intValue2 = i2 + jSONArray.getInteger(1).intValue();
        this.mergeRangeList.add(new Range(i, intValue, i2, intValue2));
        return new int[]{intValue, intValue2};
    }

    /* renamed from: a */
    private boolean m556a(int i, int i2) {
        boolean z = false;
        int i3 = 0;
        while (true) {
            if (i3 >= this.mergeRangeList.size()) {
                break;
            }
            Range range = this.mergeRangeList.get(i3);
            int sci = range.getSci();
            int eci = range.getEci();
            int sri = range.getSri();
            int eri = range.getEri();
            if (sri == i && sci == i2) {
                z = false;
                break;
            }
            if (sri > i || eri < i || sci > i2 || eci < i2) {
                i3++;
            } else {
                z = true;
                break;
            }
        }
        return z;
    }

    /* renamed from: b */
    private Range m557b(int i, int i2) {
        Range range = null;
        for (int i3 = 0; i3 < this.mergeRangeList.size(); i3++) {
            Range range2 = this.mergeRangeList.get(i3);
            int sci = range2.getSci();
            int eci = range2.getEci();
            int sri = range2.getSri();
            int eri = range2.getEri();
            if (sri == i && sci == i2) {
                break;
            }
            if (sri <= i && eri >= i && sci <= i2 && eci >= i2) {
                range = range2;
            }
        }
        return range;
    }

    /* renamed from: e */
    private void m558e() {
        m563h();
        m560f();
        m564i();
    }

    /* renamed from: d */
    private boolean m559d(JSONObject jSONObject) {
        JSONObject jSONObject2;
        if (jSONObject == null || "{}".equals(jSONObject.toJSONString()) || !jSONObject.containsKey(JmConst.JSON_CELLS) || (jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS)) == null || "{}".equals(jSONObject2.toJSONString())) {
            return true;
        }
        boolean z = true;
        boolean z2 = false;
        boolean z3 = false;
        Iterator it = jSONObject2.keySet().iterator();
        while (it.hasNext()) {
            JSONObject jSONObject3 = jSONObject2.getJSONObject((String) it.next());
            if (jSONObject3.containsKey("virtual")) {
                z2 = true;
            }
            if (jSONObject3.containsKey("text")) {
                String string = jSONObject3.getString("text");
                if (z2 && JmConst.STRING_EMPTY.equals(string)) {
                    string = " ";
                }
                if (jSONObject3.containsKey(COMPLETE_BLANK_STATUS)) {
                    z3 = jSONObject3.getBoolean(COMPLETE_BLANK_STATUS).booleanValue();
                }
                if ((string != null && !JmConst.STRING_EMPTY.equals(string)) || z3) {
                    z = false;
                    break;
                }
            }
        }
        return z;
    }

    /* renamed from: f */
    private void m560f() {
        HashSet<Integer> hashSet = new HashSet();
        List<String> arrayList = new ArrayList<>();
        for (int i = 0; i <= this.allRange.getEri(); i++) {
            String valueOf = String.valueOf(i);
            JSONObject jSONObject = this.rowConfig.getJSONObject(valueOf);
            if ((jSONObject == null || m559d(jSONObject)) && !arrayList.contains(valueOf)) {
                hashSet.add(Integer.valueOf(i));
            } else {
                HashSet hashSet2 = new HashSet();
                for (Integer num : hashSet) {
                    if (num.intValue() > i) {
                        hashSet2.add(num);
                    }
                }
                hashSet = hashSet2;
            }
            if (jSONObject == null) {
                this.rowConfig.put(valueOf, new JSONObject());
            }
            m562a(this.rowConfig.getJSONObject(valueOf), i, arrayList);
            if (this.fixedPrintHeadMap.containsKey(valueOf)) {
                this.fixedPrintHeadMap.put(valueOf, this.rowConfig.getJSONObject(valueOf));
            }
            if (this.fixedPrintTailMap.containsKey(valueOf)) {
                this.fixedPrintTailMap.put(valueOf, this.rowConfig.getJSONObject(valueOf));
            }
        }
        Iterator it = hashSet.iterator();
        while (it.hasNext()) {
            this.rowConfig.remove(String.valueOf((Integer) it.next()));
        }
        m561g();
        this.rowConfig = m553a(this.rowConfig);
    }

    /* renamed from: g */
    private void m561g() {
        Iterator<String> it = this.virtualCellMap.keySet().iterator();
        while (it.hasNext()) {
            String[] split = it.next().split(CommonConstant.UNDERSCORE);
            String str = split[0];
            String str2 = split[1];
            JSONObject jSONObject = this.rowConfig.getJSONObject(str);
            if (jSONObject == null) {
                jSONObject = new JSONObject();
                this.rowConfig.put(str, jSONObject);
            }
            JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS);
            if (jSONObject2 == null) {
                jSONObject2 = new JSONObject();
                jSONObject.put(JmConst.JSON_CELLS, jSONObject2);
            }
            JSONObject jSONObject3 = jSONObject2.getJSONObject(str2);
            if (jSONObject3 == null) {
                jSONObject3 = new JSONObject();
                jSONObject2.put(str2, jSONObject3);
            }
            if (jSONObject3.getString("text") == null) {
                jSONObject3.put("text", " ");
            }
        }
    }

    /* renamed from: a */
    private void m562a(JSONObject jSONObject, int i, List<String> list) {
        String string;
        Layer layer;
        if (!jSONObject.containsKey(JmConst.JSON_CELLS)) {
            jSONObject.put(JmConst.JSON_CELLS, new JSONObject());
        }
        for (int sci = this.allRange.getSci(); sci <= this.allRange.getEci(); sci++) {
            String valueOf = String.valueOf(sci);
            JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_CELLS).getJSONObject(valueOf);
            if (jSONObject2 == null) {
                JSONObject jSONObject3 = new JSONObject();
                jSONObject3.put("text", JmConst.STRING_EMPTY);
                jSONObject.getJSONObject(JmConst.JSON_CELLS).put(valueOf, jSONObject3);
            } else {
                if (jSONObject2.get("text") == null && jSONObject2.containsKey(JmConst.JSON_MERGE)) {
                    jSONObject2.put("text", " ");
                }
                if (jSONObject2.containsKey("virtual") && (layer = this.layerMap.get((string = jSONObject2.getString("virtual")))) != null) {
                    this.virtualCellMap.put((i + layer.getRowspan()) + CommonConstant.UNDERSCORE + valueOf, 1);
                    if (jSONObject2.containsKey(JmConst.JSON_CELL_FIXED_TAIL) && null != jSONObject2.get(JmConst.JSON_CELL_FIXED_TAIL)) {
                        this.fixedPrintFooterVirtualList.add(string);
                    }
                }
                if (jSONObject2.containsKey(JmConst.JSON_MERGE) && jSONObject2.containsKey(JmConst.CELL_DISPLAY)) {
                    String string2 = jSONObject2.getString(JmConst.CELL_DISPLAY);
                    if (OkConvertUtils.isNotEmpty(string2) && JmConst.CELL_FORMAT_BASIMG.equals(string2) && null != jSONObject2.get(JmConst.JSON_MERGE)) {
                        int intValue = i + jSONObject2.getJSONArray(JmConst.JSON_MERGE).getInteger(0).intValue();
                        for (int i2 = i; i2 < intValue; i2++) {
                            if (!list.contains(String.valueOf(i2))) {
                                list.add(String.valueOf(i2));
                            }
                        }
                    }
                }
            }
        }
        if (jSONObject.containsKey(JmConst.JSON_CELLS) && !this.clearEmpty) {
            int i3 = 99;
            Iterator it = jSONObject.getJSONObject(JmConst.JSON_CELLS).keySet().iterator();
            while (it.hasNext()) {
                int parseInt = Integer.parseInt((String) it.next());
                if (parseInt < i3) {
                    i3 = parseInt;
                }
            }
            while (i3 > 0) {
                JSONObject jSONObject4 = new JSONObject();
                jSONObject4.put("text", JmConst.STRING_EMPTY);
                i3--;
                jSONObject.getJSONObject(JmConst.JSON_CELLS).put(JmConst.STRING_EMPTY + i3, jSONObject4);
            }
        }
        jSONObject.put(JmConst.JSON_CELLS, m553a(jSONObject.getJSONObject(JmConst.JSON_CELLS)));
    }

    /* renamed from: h */
    private void m563h() {
        Set<String> keySet = this.rowConfig.keySet();
        this.mergeRangeList = new ArrayList();
        int i = 999;
        int i2 = 0;
        int i3 = 999;
        int i4 = 0;
        for (String str : keySet) {
            JSONObject jSONObject = this.rowConfig.getJSONObject(str);
            if (jSONObject != null && jSONObject.containsKey(JmConst.JSON_CELLS)) {
                JSONObject m553a = m553a(jSONObject.getJSONObject(JmConst.JSON_CELLS));
                jSONObject.put(JmConst.JSON_CELLS, m553a);
                if (m553a != null) {
                    Set<String> keySet2 = m553a.keySet();
                    HashSet hashSet = new HashSet();
                    boolean z = false;
                    boolean z2 = false;
                    for (String str2 : keySet2) {
                        JSONObject jSONObject2 = m553a.getJSONObject(str2);
                        int i5 = 0;
                        int i6 = 0;
                        boolean z3 = true;
                        int parseInt = Integer.parseInt(str2);
                        int parseInt2 = Integer.parseInt(str);
                        if (jSONObject2 != null) {
                            if (jSONObject2.containsKey(JmConst.JSON_CELL_FIXED_HEAD) && null != jSONObject2.get(JmConst.JSON_CELL_FIXED_HEAD)) {
                                z = true;
                            }
                            if (jSONObject2.containsKey(JmConst.JSON_CELL_FIXED_TAIL) && null != jSONObject2.get(JmConst.JSON_CELL_FIXED_TAIL)) {
                                z2 = true;
                            }
                            if (jSONObject2.size() == 1 && jSONObject2.containsKey(JmConst.CELL_STYLE)) {
                                jSONObject2.put("text", " ");
                            }
                            if (jSONObject2.containsKey("text")) {
                                String string = jSONObject2.getString("text");
                                Matcher matcher = Pattern.compile("^[=][(A-Z][^\\u4e00-\\u9fa5]+$").matcher(String.valueOf(string));
                                if (jSONObject2.containsKey(JmConst.JSON_MERGE)) {
                                    int[] m555a = m555a(jSONObject2.getJSONArray(JmConst.JSON_MERGE), parseInt2, parseInt);
                                    i6 = m555a[0];
                                    i5 = m555a[1];
                                } else if (OkConvertUtils.isEmpty(string) || OkConvertUtils.isEmpty(string.trim())) {
                                    if (m556a(parseInt2, parseInt)) {
                                        hashSet.add(str2);
                                        z3 = false;
                                    }
                                } else if (ExcelUtil.containsAny(CommonConstant.JM_EXPRESSION, String.valueOf(string)) || matcher.matches()) {
                                    m570a(string, jSONObject2, m553a, parseInt2, parseInt);
                                }
                            } else {
                                if (jSONObject2.containsKey(JmConst.JSON_MERGE)) {
                                    int[] m555a2 = m555a(jSONObject2.getJSONArray(JmConst.JSON_MERGE), parseInt2, parseInt);
                                    i6 = m555a2[0];
                                    i5 = m555a2[1];
                                    jSONObject2.put("text", " ");
                                }
                                if (1 == 1 && !jSONObject2.containsKey(JmConst.JSON_MERGE) && !jSONObject2.containsKey("virtual") && !jSONObject2.containsKey(JmConst.RENDERED)) {
                                    hashSet.add(str2);
                                    z3 = false;
                                } else {
                                    Set keySet3 = jSONObject2.keySet();
                                    if (keySet3.size() == 1 && keySet3.contains(JmConst.CELL_STYLE)) {
                                        hashSet.add(str2);
                                        z3 = false;
                                    }
                                }
                            }
                            if (z3) {
                                if (i > parseInt2) {
                                    i = parseInt2;
                                }
                                if (i2 < parseInt2) {
                                    i2 = parseInt2;
                                }
                                if (i2 < i6) {
                                    i2 = i6;
                                }
                                if (i3 > parseInt) {
                                    i3 = parseInt;
                                }
                                if (i4 < parseInt) {
                                    i4 = parseInt;
                                }
                                if (i4 < i5) {
                                    i4 = i5;
                                }
                            }
                        }
                    }
                    if (hashSet.size() > 0) {
                        Iterator it = hashSet.iterator();
                        while (it.hasNext()) {
                            m553a.remove((String) it.next());
                        }
                    }
                    if (z) {
                        this.fixedPrintHeadMap.put(str, jSONObject);
                    }
                    if (z2) {
                        this.fixedPrintTailMap.put(str, jSONObject);
                    }
                }
            }
        }
        this.allRange = new Range(i, i2, i3, i4);
    }

    /* renamed from: i */
    private void m564i() {
        ArrayList arrayList = new ArrayList();
        for (int i = 0; i <= this.allRange.getEci(); i++) {
            arrayList.add(Float.valueOf(m526a(m565c(String.valueOf(i)))));
        }
        this.columnWidths = arrayList;
    }

    /* renamed from: c */
    private int m565c(String str) {
        int i = this.rowHeights;
        if (this.columnConfig.containsKey(str)) {
            i = this.columnConfig.getJSONObject(str).getInteger(JmConst.CELL_WIDTH).intValue();
        }
        return i;
    }

    /* renamed from: e */
    private void m566e(JSONObject jSONObject) {
        if (jSONObject.containsKey(JmConst.BACKGROUND) && (jSONObject.get(JmConst.BACKGROUND) instanceof JSONObject)) {
            this.background = new Background(jSONObject.getJSONObject(JmConst.BACKGROUND));
        }
    }

    /* renamed from: f */
    private void m567f(JSONObject jSONObject) {
        this.layerMap = new HashMap(5);
        if (jSONObject.containsKey("chartList")) {
            m568b(jSONObject.getJSONArray("chartList"));
        }
        if (jSONObject.containsKey(JmConst.BARCODE_LIST)) {
            m568b(jSONObject.getJSONArray(JmConst.BARCODE_LIST));
        }
        if (jSONObject.containsKey("qrcodeList")) {
            m568b(jSONObject.getJSONArray("qrcodeList"));
        }
        if (jSONObject.containsKey("imgList")) {
            m568b(jSONObject.getJSONArray("imgList"));
        }
    }

    /* renamed from: b */
    private void m568b(JSONArray jSONArray) {
        if (jSONArray != null && jSONArray.size() > 0) {
            for (int i = 0; i < jSONArray.size(); i++) {
                JSONObject jSONObject = jSONArray.getJSONObject(i);
                String string = jSONObject.getString(JmConst.CELL_WIDTH);
                if (string != null && string.indexOf(CommonConstant.PX) > 0) {
                    string = string.replace(CommonConstant.PX, JmConst.STRING_EMPTY);
                }
                Integer valueOf = Integer.valueOf(Double.valueOf(Double.parseDouble(string)).intValue());
                String string2 = jSONObject.getString("height");
                if (string2 != null && string2.indexOf(CommonConstant.PX) > 0) {
                    string2 = string2.replace(CommonConstant.PX, JmConst.STRING_EMPTY);
                }
                Integer valueOf2 = Integer.valueOf(Double.valueOf(Double.parseDouble(string2)).intValue());
                Object obj = jSONObject.get("isBackend");
                String string3 = jSONObject.getString(JmConst.LAYER_ID);
                Integer integer = jSONObject.getInteger(JmConst.COLSPAN);
                Integer integer2 = jSONObject.getInteger(JmConst.ROWSPAN);
                if (OkConvertUtils.isNotEmpty(obj) && ((Boolean) obj).booleanValue()) {
                    jSONObject.put("path", jSONObject.get(JmConst.CELL_SRC));
                    this.background = new Background(jSONObject, true);
                } else {
                    if (valueOf == null) {
                        valueOf = -1;
                    }
                    if (valueOf2 == null) {
                        valueOf2 = -1;
                    }
                    if (integer == null) {
                        integer = 0;
                    }
                    if (integer2 == null) {
                        integer2 = 0;
                    }
                    this.layerMap.put(string3, new Layer(valueOf.intValue(), valueOf2.intValue(), integer2.intValue(), integer.intValue()));
                }
            }
        }
    }

    /* renamed from: a */
    private void m569a(String str, PdfWriter pdfWriter) {
        Layer layer;
        if (this.layerDataMap.keySet().size() > 0 && OkConvertUtils.isNotEmpty(str) && null != (layer = this.layerMap.get(str)) && !layer.m509c()) {
            if (layer.getHeight() < 0) {
                System.err.println("图层没有高度!");
            }
            float m526a = m526a(layer.getHeight());
            float height = ((this.pageMargin.getHeight() - m526a(layer.getTop())) - this.printConfig.getMarginY()) - m526a;
            if (height < 0.0f) {
                layer.m507a();
                return;
            }
            String str2 = this.layerDataMap.get(str);
            if (OkConvertUtils.isEmpty(str2)) {
                this.layerDataMap.remove(str);
                return;
            }
            try {
                Image image = Image.getInstance(OkConvertUtils.decodeBase64(str2.replace("data:image/png;base64,", JmConst.STRING_EMPTY)));
                image.scaleAbsoluteHeight(m526a);
                if (layer.getWidth() > 0) {
                    image.scaleAbsoluteWidth(m526a(layer.getWidth()));
                }
                float marginX = this.printConfig.getMarginX() + layer.getLeft();
                if (layer.m508b()) {
                    marginX -= 1.0f;
                }
                image.setAbsolutePosition(marginX + 1.0f, height);
                pdfWriter.getDirectContent().addImage(image);
                layer.setSuccess(true);
            } catch (DocumentException e) {
                e.printStackTrace();
            } catch (IOException e3) {
                e3.printStackTrace();
            }
        }
    }

    /* renamed from: a */
    private String m570a(Object obj, JSONObject jSONObject, JSONObject jSONObject2, int i, int i2) {
        String m1118a = FunctionAnalysisUtils.m1118a(obj.toString(), this.rowConfig);
        jSONObject.put("text", m1118a);
        jSONObject2.put(String.valueOf(i2), jSONObject);
        JSONObject jSONObject3 = new JSONObject();
        JSONObject jSONObject4 = (JSONObject) this.rowConfig.get(Integer.valueOf(i));
        jSONObject3.put(JmConst.JSON_CELLS, jSONObject2);
        jSONObject3.put("height", jSONObject4.get("height"));
        this.rowConfig.put(String.valueOf(i), jSONObject3);
        return m1118a;
    }

    private Image getBackgroundImage() throws IOException {
        Image image = null;
        try {
        } catch (Exception e) {
            e.printStackTrace();
        }
        if (this.background == null) {
            return null;
        }
        if (this.background.m502a()) {
            return getCoverImage();
        }
        String path = this.background.getPath();
        if (path.startsWith(JmDesignerConstant.JMREPORT_IMG)) {
            path = path.replaceFirst(JmDesignerConstant.JMREPORT_IMG, JmConst.STRING_EMPTY);
        } else if (path.startsWith(JmDesignerConstant.JMREPORT_IMG.substring(1))) {
            path = path.replaceFirst(JmDesignerConstant.JMREPORT_IMG.substring(1), JmConst.STRING_EMPTY);
        }
        image = Image.getInstance(m571a(path));
        String repeat = this.background.getRepeat();
        float width = this.pageMargin.getWidth() - (this.printConfig.getMarginX() * 2);
        float height = this.pageMargin.getHeight() - (this.printConfig.getMarginY() * 2);
        float marginX = this.printConfig.getMarginX();
        float marginY = this.printConfig.getMarginY();
        if (JmConst.NO_REPEAT.equals(repeat)) {
            int i = OkConvertUtils.getInt(this.background.getHeight(), OkConvertUtils.getInt(Float.valueOf(image.getHeight())).intValue());
            int i2 = OkConvertUtils.getInt(this.background.getWidth(), OkConvertUtils.getInt(Float.valueOf(image.getWidth())).intValue());
            if (OkConvertUtils.isNotEmpty(this.background.getHeight()) && OkConvertUtils.isEmpty(this.background.getWidth())) {
                i2 = (int) (image.getWidth() * (this.background.getHeight().intValue() / image.getHeight()));
            }
            if (OkConvertUtils.isNotEmpty(this.background.getWidth()) && OkConvertUtils.isEmpty(this.background.getHeight())) {
                i = (int) (image.getHeight() * (this.background.getWidth().intValue() / image.getWidth()));
            }
            float m526a = m526a(i);
            float m526a2 = m526a(i2);
            if (m526a > height) {
                image.scaleAbsoluteHeight(height);
            } else {
                image.scaleAbsoluteHeight(m526a);
                marginY = (height - m526a) + marginY;
            }
            if (m526a2 > width) {
                image.scaleAbsoluteWidth(width);
            } else {
                image.scaleAbsoluteWidth(m526a2);
            }
            image.setAbsolutePosition(marginX, marginY);
        } else {
            image.scaleAbsoluteWidth(width);
            image.scaleAbsoluteHeight(height);
            image.setAbsolutePosition(marginX, marginY);
        }
        return image;
    }

    private Image getCoverImage() {
        Image image = null;
        try {
            image = Image.getInstance(m571a(this.background.getPath()));
        } catch (BadElementException e) {
            e.printStackTrace();
        } catch (IOException e2) {
            e2.printStackTrace();
        }
        float m526a = m526a((int) image.getHeight());
        image.scaleAbsoluteWidth(m526a((int) image.getWidth()));
        image.scaleAbsoluteHeight(m526a);
        image.setAbsolutePosition(0.0f, this.pageMargin.getHeight() - m526a);
        return image;
    }

    /* renamed from: a */
    public byte[] m571a(String str) {
        byte[] bArr = new byte[0];
        URL url = null;
        if (str.contains("http")) {
            try {
                url = new URL(str);
            } catch (MalformedURLException e) {
                e.printStackTrace();
            }
            if (str.contains(JmConst.HTTPS)) {
                try {
                    bArr = HttpsUtils.getBytesFromUrl(str);
                } catch (IOException e2) {
                    e2.printStackTrace();
                }
            } else {
                try {
                    HttpURLConnection httpURLConnection = (HttpURLConnection) url.openConnection();
                    httpURLConnection.setRequestMethod("GET");
                    httpURLConnection.setConnectTimeout(50000);
                    bArr = m573a(httpURLConnection.getInputStream());
                } catch (Exception e3) {
                    e3.printStackTrace();
                }
            }
        } else {
            bArr = m572d(str);
        }
        return bArr;
    }

    /* renamed from: d */
    private byte[] m572d(String str) {
        JmReportUploadConfig jmReportUploadConfig = (JmReportUploadConfig) JimuSpringContextUtils.getBean(JmReportUploadConfig.class);
        try {
            return Files.readAllBytes(new File(jmReportUploadConfig.getPath().getUpload() + File.separator + str).toPath());
        } catch (NoSuchFileException e) {
            log.error("下载文件路径未找到:::" + jmReportUploadConfig.getPath().getUpload() + File.separator + str);
            return null;
        } catch (IOException e2) {
            e2.printStackTrace();
            return null;
        }
    }

    /* renamed from: a */
    private byte[] m573a(InputStream inputStream) throws Exception {
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        byte[] bArr = new byte[1024];
        while (true) {
            int read = inputStream.read(bArr);
            if (read != -1) {
                byteArrayOutputStream.write(bArr, 0, read);
            } else {
                inputStream.close();
                return byteArrayOutputStream.toByteArray();
            }
        }
    }

    /* renamed from: a */
    public String m574a(JSONObject jSONObject, String str, String str2) {
        SimpleDateFormat m299a;
        String string = jSONObject.getString(JmConst.CELL_DISPLAY);
        if (str2 == null || JmConst.STRING_EMPTY.equals(str2)) {
            if (OkConvertUtils.isNotEmpty(str) && "number".equals(str)) {
                str2 = "0";
            } else if (OkConvertUtils.isNotEmpty(string) && "number".equals(string)) {
                str2 = "0";
            } else {
                return JmConst.STRING_EMPTY;
            }
        }
        jSONObject.getString(JmConst.CELL_STYLE);
        Integer num = OkConvertUtils.getInt(jSONObject.get("decimalPlaces"));
        if (OkConvertUtils.isNotEmpty(str) || OkConvertUtils.isNotEmpty(string)) {
            if (JmConst.CELL_FORMAT_RMB.equals(str)) {
                return "￥" + JmReportUtil.formatDecimal(str2, num);
            }
            if (JmConst.CELL_FORMAT_EUR.equals(str)) {
                return "€" + JmReportUtil.formatDecimal(str2, num);
            }
            if (JmConst.CELL_FORMAT_USD.equals(str)) {
                return "$" + JmReportUtil.formatDecimal(str2, num);
            }
            if (("number".equals(str) || "number".equals(string)) && JmReportUtil.isNumeric(str2).booleanValue()) {
                return JmReportUtil.m1179b(str2, num);
            }
            if (JmConst.CELL_FORMAT_PERCENT.equals(str)) {
                return JmReportUtil.formatPercentage(new BigDecimal(str2).multiply(new BigDecimal(100)).stripTrailingZeros().toPlainString(), num);
            }
            if (JmConst.CELL_FORMAT_RICH_TEXT.equals(str) || JmConst.CELL_FORMAT_RICH_TEXT.equals(string)) {
                return UriUtils.decode(str2, "UTF-8");
            }
            if (OkConvertUtils.isNotEmpty(str) && ((str.contains("date") || JmConst.CELL_FORMAT_TIME.equals(str) || str.toLowerCase().contains(JmConst.CELL_FORMAT_MONTH) || JmConst.CELL_FORMAT_YEAR.equals(str)) && null != (m299a = ExcelUtil.getDateFormat(str)) && OkConvertUtils.isNotEmpty(str2))) {
                Date m300b = ExcelUtil.parseDate(str2);
                if (null != m300b && str2.length() != 13) {
                    try {
                        return m299a.format(m300b);
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                } else {
                    String m1175a = JmReportUtil.formatDate(str2, m299a);
                    if (OkConvertUtils.isNotEmpty(m1175a)) {
                        return m1175a;
                    }
                    try {
                        return m299a.format(new Date(str2));
                    } catch (IllegalArgumentException e2) {
                        log.warn("参数错误: " + e2.getMessage());
                    }
                }
            }
        }
        return str2;
    }

    /* renamed from: a */
    public void m575a(OpenPdfTableRow openPdfTableRow, PdfPTable pdfPTable) {
        for (PdfPCell pdfPCell : openPdfTableRow.getCellList()) {
            Phrase phrase = pdfPCell.getPhrase();
            if (null != phrase && phrase.getContent().contains(JIMU_VIRTUAL_)) {
                String replace = phrase.getContent().replace(JIMU_VIRTUAL_, JmConst.STRING_EMPTY);
                String[] split = replace.split(CommonConstant.UNDERSCORE);
                if (split.length > 2) {
                    replace = replace.replace(CommonConstant.UNDERSCORE + split[2], JmConst.STRING_EMPTY);
                    phrase.remove(0);
                    phrase.add(split[2]);
                    pdfPCell.setPhrase(phrase);
                } else {
                    pdfPCell.setPhrase(new Phrase(JmConst.STRING_EMPTY));
                }
                if (OkConvertUtils.isNotEmpty(replace) && !this.virtualCellList.contains(this.virtualMap.get(replace))) {
                    this.virtualCellList.add(this.virtualMap.get(replace));
                }
            }
            pdfPTable.addCell(pdfPCell);
        }
    }

    private int getFixedTailHeight() {
        int i;
        int i2 = 0;
        List<String> arrayList = new ArrayList<>();
        for (String str : this.fixedPrintTailMap.keySet()) {
            if (!arrayList.contains(str)) {
                JSONObject jSONObject = this.fixedPrintTailMap.get(str);
                if (jSONObject.containsKey("height")) {
                    i = jSONObject.getInteger("height").intValue();
                } else {
                    i = this.tableHeight;
                }
                if (jSONObject.containsKey(JmConst.JSON_CELLS)) {
                    i = m532a(jSONObject.getJSONObject(JmConst.JSON_CELLS), Integer.valueOf(i), Integer.parseInt(str), arrayList)[0];
                }
                i2 += i;
            }
        }
        return i2;
    }

    /* renamed from: a */
    private void m576a(PdfContentByte pdfContentByte) {
        int[] m551b = m551b(this.printConfig.getWatermarkColor());
        Color color = new Color(128, 128, 128);
        if (null != m551b && m551b.length > 2) {
            color = new Color(m551b[0], m551b[1], m551b[2]);
        }
        pdfContentByte.setColorFill(color);
        pdfContentByte.setColorStroke(color);
        pdfContentByte.beginText();
        PdfGState pdfGState = new PdfGState();
        pdfGState.setFillOpacity(0.5f);
        pdfContentByte.setGState(pdfGState);
        pdfContentByte.setFontAndSize(this.defaultFont.getBaseFont(), (this.printConfig.getFontsize().intValue() * 3) / 4.0f);
        for (int i = 0; i <= this.pageMargin.getWidth(); i += 200) {
            for (int i2 = 0; i2 <= this.pageMargin.getHeight(); i2 += JmConst.WIDTH_150) {
                pdfContentByte.showTextAligned(1, this.printConfig.getWatermarkText(), i, i2, -this.printConfig.getRotationAngle().intValue());
            }
        }
        pdfContentByte.endText();
        pdfContentByte.stroke();
    }

    /* renamed from: a */
    private float m577a(JSONObject jSONObject, int i, Integer num) {
        int intValue = num.intValue();
        for (String str : jSONObject.keySet()) {
            if (Integer.parseInt(str) != -1) {
                JSONObject jSONObject2 = jSONObject.getJSONObject(str);
                if (jSONObject2.containsKey(JmConst.JSON_MERGE)) {
                    Integer integer = jSONObject2.getJSONArray(JmConst.JSON_MERGE).getInteger(0);
                    if (integer.intValue() > 0) {
                        int intValue2 = i + integer.intValue();
                        for (int i2 = i; i2 <= intValue2; i2++) {
                            intValue += num.intValue();
                        }
                        return intValue;
                    }
                } else {
                    continue;
                }
            }
        }
        return intValue;
    }

    /* renamed from: a */
    private void m578a(JSONObject jSONObject, int i, int i2, float f) {
        Map<String, JSONObject> linkedHashMap = new LinkedHashMap<>();
        Map<String, Integer> m579a = m579a(jSONObject, i, i2, f, linkedHashMap, new LinkedHashMap(), -1);
        LinkedHashMap linkedHashMap2 = new LinkedHashMap();
        if (m579a.containsKey("startCell") && m579a.containsKey("endRow")) {
            Integer num = m579a.get("startCell");
            int intValue = m579a.get("endRow").intValue();
            for (int i3 = i2; i3 <= intValue; i3++) {
                JSONObject jSONObject2 = this.rowConfig.getJSONObject(String.valueOf(i3));
                if (jSONObject2.containsKey(JmConst.JSON_CELLS)) {
                    m579a(jSONObject2.getJSONObject(JmConst.JSON_CELLS), i, i3, f, linkedHashMap, linkedHashMap2, num.intValue());
                }
            }
        }
        for (String str : linkedHashMap.keySet()) {
            String[] split = str.split(CommonConstant.UNDERSCORE);
            String str2 = split[0];
            String str3 = split[1];
            JSONObject jSONObject3 = this.rowConfig.getJSONObject(str2);
            if (jSONObject3.containsKey(JmConst.JSON_CELLS)) {
                JSONObject jSONObject4 = jSONObject3.getJSONObject(JmConst.JSON_CELLS);
                JSONObject jSONObject5 = linkedHashMap.get(str);
                if (jSONObject4.containsKey(str3)) {
                    JSONObject jSONObject6 = jSONObject4.getJSONObject(str3);
                    jSONObject6.putAll(jSONObject5);
                    jSONObject6.put("izSplit", true);
                }
            }
        }
    }

    /* renamed from: a */
    private Map<String, Integer> m579a(JSONObject jSONObject, int i, int i2, float f, Map<String, JSONObject> map, Map<String, Integer> map2, int i3) {
        int i4 = 0;
        int i5 = -1;
        HashMap hashMap = new HashMap();
        HashMap hashMap2 = new HashMap();
        for (String str : jSONObject.keySet()) {
            int i6 = 0;
            if (!"-1".equals(str)) {
                JSONObject jSONObject2 = jSONObject.getJSONObject(str);
                if (jSONObject2.containsKey(JmConst.JSON_MERGE) && jSONObject2.containsKey(JmConst.JSON_ROW_INDEX) && Integer.parseInt(str) > i3) {
                    JSONArray jSONArray = jSONObject2.getJSONArray(JmConst.JSON_MERGE);
                    Integer integer = jSONArray.getInteger(0);
                    Integer integer2 = jSONArray.getInteger(1);
                    if (map2.containsKey(str)) {
                        i6 = map2.get(str).intValue();
                    }
                    if (integer.intValue() > 0) {
                        int intValue = i2 + integer.intValue();
                        for (int i7 = i2; i7 <= intValue; i7++) {
                            this.splitRowMap.put(Integer.valueOf(i7), 0);
                            if (!hashMap2.containsKey(i7 + CommonConstant.UNDERSCORE + str)) {
                                hashMap2.put(i7 + CommonConstant.UNDERSCORE + str, 0);
                                JSONObject jSONObject3 = this.rowConfig.getJSONObject(String.valueOf(i7));
                                int i8 = this.tableHeight;
                                if (jSONObject3.containsKey("height")) {
                                    i8 = jSONObject3.getInteger("height").intValue();
                                }
                                i6 += m532a(jSONObject3.getJSONObject(JmConst.JSON_CELLS), Integer.valueOf(i8), i2, (List<String>) null)[0];
                                if (i6 + i > f) {
                                    JSONArray jSONArray2 = new JSONArray();
                                    jSONArray2.add(Integer.valueOf((i7 - i2) - 1));
                                    jSONArray2.add(integer2);
                                    jSONObject2.put(JmConst.JSON_MERGE, jSONArray2);
                                    jSONObject2.put("izSplit", true);
                                    JSONObject jSONObject4 = new JSONObject();
                                    JSONArray jSONArray3 = new JSONArray();
                                    jSONArray3.add(Integer.valueOf(intValue - i7));
                                    jSONArray3.add(integer2);
                                    jSONObject4.putAll(jSONObject2);
                                    jSONObject4.put(JmConst.JSON_MERGE, jSONArray3);
                                    map.put(i7 + CommonConstant.UNDERSCORE + str, jSONObject4);
                                    i6 = 0;
                                    f = this.paperHeight;
                                }
                                map2.put(str, Integer.valueOf(i6));
                                if (i5 == -1) {
                                    i5 = Integer.parseInt(str);
                                }
                            }
                        }
                        if (intValue > i4) {
                            i4 = intValue;
                        }
                    }
                }
            }
        }
        hashMap.put("startCell", Integer.valueOf(i5));
        hashMap.put("endRow", Integer.valueOf(i4));
        return hashMap;
    }
}
