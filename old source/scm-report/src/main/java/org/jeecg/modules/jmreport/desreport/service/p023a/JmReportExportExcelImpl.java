package org.jeecg.modules.jmreport.desreport.service.p023a;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.net.HttpURLConnection;
import java.net.MalformedURLException;
import java.net.ProtocolException;
import java.net.URL;
import java.nio.file.Files;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.imageio.ImageIO;
import org.apache.poi.openxml4j.opc.TargetMode;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.ClientAnchor;
import org.apache.poi.ss.usermodel.CreationHelper;
import org.apache.poi.ss.usermodel.Drawing;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.ss.util.CellReference;
import org.apache.poi.ss.util.RegionUtil;
import org.apache.poi.xssf.streaming.SXSSFCell;
import org.apache.poi.xssf.streaming.SXSSFDrawing;
import org.apache.poi.xssf.streaming.SXSSFRow;
import org.apache.poi.xssf.streaming.SXSSFSheet;
import org.apache.poi.xssf.streaming.SXSSFWorkbook;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFClientAnchor;
import org.apache.poi.xssf.usermodel.XSSFColor;
import org.apache.poi.xssf.usermodel.XSSFFont;
import org.apache.poi.xssf.usermodel.XSSFPictureData;
import org.apache.poi.xssf.usermodel.XSSFRelation;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.JmDesignerConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.ExcelUtil;
import org.jeecg.modules.jmreport.common.util.GoogleBarCodeUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.oss.JmReportUploadConfig;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbDao;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDb;
import org.jeecg.modules.jmreport.desreport.model.DbModel;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.utils.ExcelColumn;
import org.jeecg.modules.jmreport.desreport.service.IJmReportExportExcel;
import org.jeecg.modules.jmreport.desreport.util.HttpsUtils;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.jeecg.modules.jmreport.desreport.util.PatternConst;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.util.UriUtils;

/* compiled from: JmReportExportExcelImpl.java */
@Service("jmReportExportExcelImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.m */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/m.class */
public class JmReportExportExcelImpl implements IJmReportExportExcel {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JmReportExportExcelImpl.class);

    @Autowired
    private JimuReportServiceImpl jmReportDesignService;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired
    private JmReportUploadConfig jimuReportUploadConfig;

    @Autowired
    private JimuReportDbDao jimuReportDbDao;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportExportExcel
    public Map<String, Object> exportExcel(String excelConfigId, JSONObject queryParam, List echartBase, Boolean bigDataMode) throws Exception {
        String valueOf;
        if (null == bigDataMode) {
            bigDataMode = false;
        }
        XSSFWorkbook xSSFWorkbook = new XSSFWorkbook();
        int i = -1;
        if (bigDataMode.booleanValue()) {
            i = 1000;
        }
        SXSSFWorkbook sXSSFWorkbook = new SXSSFWorkbook(xSSFWorkbook, i, Boolean.TRUE.booleanValue(), Boolean.FALSE.booleanValue());
        Map<String, Object> m1076d = getReportConfiguration(excelConfigId);
        Object obj = m1076d.get("dbList");
        Object obj2 = m1076d.get("moredbSource");
        HashMap hashMap = new HashMap(5);
        if (!bigDataMode.booleanValue()) {
            hashMap.put(JmConst.GENERAL_STYLE, createGeneralCellStyle(sXSSFWorkbook));
        }
        if (OkConvertUtils.isNotEmpty(obj)) {
            boolean booleanValue = ((Boolean) obj2).booleanValue();
            String str = (String) m1076d.get("pageCode");
            List<String> list = (List) m1076d.get("upCodeList");
            List<String> list2 = (List) m1076d.get("downCodeList");
            int size = ((List) obj).size();
            if (!booleanValue) {
                valueOf = String.valueOf(exportSheetData(excelConfigId, queryParam, (String) null, JmConst.STRING_EMPTY, echartBase, xSSFWorkbook, sXSSFWorkbook, 1, hashMap, 0, bigDataMode.booleanValue()).get("name"));
            } else {
                valueOf = String.valueOf(exportMultiSheetData(queryParam, excelConfigId, JmConst.STRING_EMPTY, echartBase, xSSFWorkbook, sXSSFWorkbook, hashMap, str, list, list2, Integer.valueOf(size), 0, bigDataMode.booleanValue()).get("name"));
            }
        } else {
            Map<String, Object> m1072a = exportSheetData(excelConfigId, queryParam, (String) null, JmConst.STRING_EMPTY, echartBase, xSSFWorkbook, sXSSFWorkbook, 1, hashMap, 0, bigDataMode.booleanValue());
            valueOf = String.valueOf(m1072a.get("name"));
            Integer.valueOf(String.valueOf(m1072a.get("sheetKey"))).intValue();
        }
        HashMap hashMap2 = new HashMap(5);
        hashMap2.put("name", valueOf + ".xlsx");
        hashMap2.put("workbook", sXSSFWorkbook);
        return hashMap2;
    }

    /* renamed from: a */
    private Map<String, Object> exportSheetData(String str, JSONObject jSONObject, String str2, String str3, List list, XSSFWorkbook xSSFWorkbook, SXSSFWorkbook sXSSFWorkbook, int i, Map<String, CellStyle> map, int i2, boolean z) throws Exception {
        jSONObject.put(JmConst.PRINT_ALL, true);
        JimuReport result = this.jmReportDesignService.show(str, jSONObject.toJSONString(), null).getResult();
        String name = result.getName();
        JSONObject jsonStrJson = result.getJsonStrJson();
        populateSheetWithData(jsonStrJson, list, sXSSFWorkbook, xSSFWorkbook, Integer.valueOf(i), map, i2 + getRowCount(jsonStrJson).intValue(), z);
        HashMap hashMap = new HashMap(5);
        hashMap.put("sheetKey", Integer.valueOf(i + 1));
        hashMap.put("name", name);
        return hashMap;
    }

    /* renamed from: a */
    private Map<String, Object> exportMultiSheetData(JSONObject jSONObject, String str, String str2, List list, XSSFWorkbook xSSFWorkbook, SXSSFWorkbook sXSSFWorkbook, Map<String, CellStyle> map, String str3, List<String> list2, List<String> list3, Integer num, int i, boolean z) throws Exception {
        Map<String, Object> m1074a;
        boolean z2 = true;
        HashMap hashMap = new HashMap(5);
        new HashMap(5);
        Integer pageSizeNumber = this.jmBaseConfig.getPageSizeNumber();
        if (null == jSONObject || jSONObject.size() == 0) {
            jSONObject = new JSONObject();
        }
        int i2 = 1;
        int i3 = 0;
        boolean z3 = false;
        while (z2) {
            if (OkConvertUtils.isEmpty(pageSizeNumber)) {
                pageSizeNumber = 10000;
            }
            if (OkConvertUtils.isNotEmpty(pageSizeNumber) && "0".equals(String.valueOf(pageSizeNumber))) {
                pageSizeNumber = 10000;
            }
            jSONObject.put("pageNo", Integer.valueOf(i2));
            jSONObject.put("pageSize", pageSizeNumber);
            new HashMap(5);
            if (z3) {
                m1074a = fetchReportData(str, jSONObject, list2, str3, pageSizeNumber.intValue());
            } else {
                m1074a = fetchReportData(str, jSONObject, list3, str3, pageSizeNumber.intValue());
            }
            long longValue = ((Long) m1074a.get("pageCount")).longValue();
            if (longValue == 0) {
                z2 = false;
            }
            if (longValue == i2) {
                z2 = false;
            }
            if (i2 == longValue - 1 && list3.size() > 0) {
                z3 = true;
            }
            if ((longValue == ((long) i2) || longValue == 0) && i3 == 0 && num.intValue() > 1) {
                m1074a = fetchReportData(str, jSONObject, (List<String>) null, str3, pageSizeNumber.intValue());
            }
            JSONObject jSONObject2 = (JSONObject) m1074a.get("excelObject");
            str2 = (String) m1074a.get("name");
            i += getRowCount(jSONObject2).intValue();
            populateSheetWithData(jSONObject2, list, sXSSFWorkbook, xSSFWorkbook, Integer.valueOf(i3 + 1), map, i, z);
            jSONObject2.clear();
            System.gc();
            i3++;
            i2++;
        }
        hashMap.put("name", str2);
        return hashMap;
    }

    /* renamed from: a */
    public Map<String, Object> fetchReportData(String str, JSONObject jSONObject, List<String> list, String str2, int i) throws Exception {
        HashMap hashMap = new HashMap(5);
        JimuReport result = this.jmReportDesignService.show(str, jSONObject.toJSONString(), list).getResult();
        long m1075a = calculatePageCount(result, str2, i);
        JSONObject jSONObject2 = result.getJsonStrJson().getJSONObject(JmConst.JSON_ROWS);
        if (jSONObject2.containsKey("-1")) {
            jSONObject2.remove("-1");
        }
        if (jSONObject2.containsKey("len")) {
            jSONObject2.remove("len");
        }
        String name = result.getName();
        JSONObject jsonStrJson = result.getJsonStrJson();
        hashMap.put("pageCount", Long.valueOf(m1075a));
        hashMap.put("excelObject", jsonStrJson);
        hashMap.put("name", name);
        return hashMap;
    }

    /* renamed from: a */
    private long calculatePageCount(JimuReport jimuReport, String str, int i) {
        Object obj = jimuReport.getDataList().get(str);
        long j = 0;
        if (OkConvertUtils.isNotEmpty(obj)) {
            ReportDbInfo reportDbInfo = (ReportDbInfo) obj;
            reportDbInfo.getList().clear();
            long count = reportDbInfo.getCount();
            if (count != 0) {
                j = count % ((long) i) == 0 ? count / i : (count / i) + 1;
            }
        }
        return j;
    }

    /* renamed from: d */
    private Map<String, Object> getReportConfiguration(String str) {
        JimuReport byId = this.jmReportDesignService.getById(str);
        List<JmReportDb> selectList = this.jimuReportDbDao.selectList(str);
        ArrayList arrayList = new ArrayList();
        Iterator<JmReportDb> it = selectList.iterator();
        while (it.hasNext()) {
            arrayList.add(it.next().getDbCode());
        }
        ArrayList arrayList2 = new ArrayList();
        JSONObject m1092c = sortRowsByIndex(byId.getJsonStrJson().getJSONObject(JmConst.JSON_ROWS));
        for (String str2 : m1092c.keySet()) {
            if (!JmConst.JSON_CELLS.equals(str2) && !JmConst.IS_DRAG.equals(str2) && !"len".equals(str2) && !"-1".equals(str2) && Integer.parseInt(str2) >= 0) {
                JSONObject m1092c2 = sortRowsByIndex(m1092c.getJSONObject(str2).getJSONObject(JmConst.JSON_CELLS));
                for (String str3 : m1092c2.keySet()) {
                    if (!"-1".equals(str3)) {
                        Object obj = m1092c2.getJSONObject(str3).get("text");
                        if (OkConvertUtils.isNotEmpty(obj) && (obj.toString().contains(ExpConstant.HASH_PLACEHOLDER) || obj.toString().contains(ExpConstant.DOLLAR_PLACEHOLDER))) {
                            String replace = obj.toString().replace(ExpConstant.DOLLAR_PLACEHOLDER, JmConst.STRING_EMPTY).replace(ExpConstant.HASH_PLACEHOLDER, JmConst.STRING_EMPTY);
                            if (replace.contains(JmConst.DIAN)) {
                                replace = replace.substring(0, replace.indexOf(JmConst.DIAN));
                            }
                            if (!arrayList2.contains(replace) && arrayList.contains(replace)) {
                                arrayList2.add(replace);
                            }
                        }
                    }
                }
            }
        }
        HashMap hashMap = new HashMap(5);
        processDatabaseSources(arrayList2, str, hashMap);
        return hashMap;
    }

    /* renamed from: a */
    public void processDatabaseSources(List<String> list, String str, Map<String, Object> map) {
        ArrayList arrayList = new ArrayList();
        int i = 0;
        boolean z = false;
        Object obj = JmConst.STRING_EMPTY;
        ArrayList arrayList2 = new ArrayList();
        ArrayList arrayList3 = new ArrayList();
        for (String str2 : list) {
            JmReportDb reportDb = this.jimuReportDbDao.getReportDb(str, str2);
            if (null == reportDb) {
                list.remove(str2);
            } else {
                DbModel dbModel = new DbModel();
                dbModel.setCode(str2);
                dbModel.setOrder(i);
                if ("1".equals(reportDb.getIsPage())) {
                    z = true;
                    obj = str2;
                    dbModel.setPage(true);
                } else {
                    dbModel.setPage(false);
                }
                if (z && !"1".equals(reportDb.getIsPage())) {
                    arrayList3.add(str2);
                } else if (!z && !"1".equals(reportDb.getIsPage())) {
                    arrayList2.add(str2);
                }
                arrayList.add(dbModel);
                i++;
            }
        }
        map.put("moredbSource", Boolean.valueOf(z));
        map.put("downCodeList", arrayList3);
        map.put("upCodeList", arrayList2);
        map.put("pageCode", obj);
        map.put("dbList", arrayList);
    }

    /* renamed from: a */
    private XSSFCellStyle createGeneralCellStyle(SXSSFWorkbook sXSSFWorkbook) {
//        XSSFCellStyle createCellStyle = sXSSFWorkbook.createCellStyle();
//        XSSFFont createFont = sXSSFWorkbook.createFont();
        // 使用 SXSSFWorkbook 创建通用的 CellStyle
        CellStyle cellStyle = sXSSFWorkbook.createCellStyle();
        // 使用 SXSSFWorkbook 创建通用的 Font
        Font createFont = sXSSFWorkbook.createFont();
        createFont.setFontName(JmConst.FONT_SONG);
        cellStyle.setFont(createFont);
        cellStyle.setAlignment(HorizontalAlignment.CENTER);
        cellStyle.setVerticalAlignment(VerticalAlignment.CENTER);
        cellStyle.setBorderTop(BorderStyle.THIN);
        cellStyle.setBorderLeft(BorderStyle.THIN);
        cellStyle.setBorderBottom(BorderStyle.THIN);
        cellStyle.setBorderRight(BorderStyle.THIN);
        cellStyle.setWrapText(true);

        // 将通用的 CellStyle 转换为 XSSFCellStyle
        XSSFCellStyle createCellStyle = (XSSFCellStyle) cellStyle;
        return createCellStyle;
    }

    /* renamed from: a */
    private SXSSFWorkbook populateSheetWithData(JSONObject jSONObject, List list, SXSSFWorkbook sXSSFWorkbook, XSSFWorkbook xSSFWorkbook, Integer num, Map<String, CellStyle> map, int i, boolean z) {
        JSONArray jSONArray = null;
        JSONArray jSONArray2 = null;
        JSONArray jSONArray3 = null;
        JSONArray jSONArray4 = null;
        JSONObject jSONObject2 = null;
        if (jSONObject.containsKey("imgList")) {
            jSONArray = jSONObject.getJSONArray("imgList");
        }
        if (jSONObject.containsKey("chartList")) {
            jSONArray2 = jSONObject.getJSONArray("chartList");
        }
        if (jSONObject.containsKey(JmConst.BARCODE_LIST)) {
            jSONArray3 = jSONObject.getJSONArray(JmConst.BARCODE_LIST);
        }
        if (jSONObject.containsKey("qrcodeList")) {
            jSONArray4 = jSONObject.getJSONArray("qrcodeList");
        }
        if (jSONObject.containsKey(JmConst.BACKGROUND) && (jSONObject.get(JmConst.BACKGROUND) instanceof JSONObject)) {
            jSONObject2 = jSONObject.getJSONObject(JmConst.BACKGROUND);
        }
        JSONObject jSONObject3 = null;
        if (jSONObject.containsKey(JmConst.JSON_PRINT_CONFIG) && (jSONObject.get(JmConst.JSON_PRINT_CONFIG) instanceof JSONObject)) {
            jSONObject3 = jSONObject.getJSONObject(JmConst.JSON_PRINT_CONFIG);
        }
        if (jSONArray2 != null && jSONArray2.size() > 0 && list.size() > 0) {
            for (int i2 = 0; i2 < jSONArray2.size(); i2++) {
                JSONObject jSONObject4 = jSONArray2.getJSONObject(i2);
                String str = (String) jSONObject4.get(JmConst.LAYER_ID);
                String str2 = JmConst.STRING_EMPTY;
                for (int i3 = 0; i3 < list.size(); i3++) {
                    Map map2 = (Map) list.get(i3);
                    if (((String) map2.get("id")).equals(str)) {
                        str2 = (String) map2.get("base64");
                    }
                }
                jSONObject4.put("url", str2.split("base64,")[1]);
            }
        }
        JSONObject jSONObject5 = jSONObject.getJSONObject(JmConst.JSON_ROWS);
        JSONObject jSONObject6 = jSONObject.getJSONObject(JmConst.JSON_COLS);
        if (jSONObject6.containsKey("len")) {
            jSONObject6.remove("len");
        }
        if (jSONObject5.containsKey("-1")) {
            jSONObject5.remove("-1");
        }
        jSONObject.getString("name");
        Object obj = jSONObject.get(JmConst.JSON_STYLES);
        Map hashMap = new HashMap(5);
        if (obj instanceof JSONArray) {
            JSONArray jSONArray5 = jSONObject.getJSONArray(JmConst.JSON_STYLES);
            for (int i4 = 0; i4 < jSONArray5.size(); i4++) {
                hashMap.put(String.valueOf(i4), jSONArray5.get(i4));
            }
        }
        if (obj instanceof JSONObject) {
            JSONObject jSONObject7 = (JSONObject) obj;
            for (int i5 = 1; i5 <= jSONObject7.size(); i5++) {
                hashMap.put(String.valueOf(i5), jSONObject7.get(Integer.valueOf(i5)));
            }
        }
        Sheet sheet = null;
        String exportExcelPattern = this.jmBaseConfig.getExportExcelPattern();
        if (OkConvertUtils.isEmpty(exportExcelPattern) || JmConst.EXCEL_FAST.equals(exportExcelPattern)) {
            sXSSFWorkbook.createSheet("sheet" + num);
            sheet = sXSSFWorkbook.getSheetAt(num.intValue() - 1);
        }
        if (JmConst.EXCEL_PRIMARY.equals(exportExcelPattern)) {
            xSSFWorkbook.createSheet("sheet" + num);
            sheet = xSSFWorkbook.getSheetAt(num.intValue() - 1);
        }
        setColumnWidths(sheet, jSONObject6);
        sheet.setDefaultRowHeightInPoints(19.5f);
        Map<String, String> hashMap2 = new HashMap<>(5);
        Map<String, JSONObject> hashMap3 = new HashMap<>(5);
        Map<String, List<String>> hashMap4 = new HashMap<>(5);
        List<Map<String, Object>> arrayList = new ArrayList<>();
        Map<String, JSONObject> hashMap5 = new HashMap<>(5);
        Map<String, Object> m1081b = extractRowData(jSONObject5);
        Map<String, Object> hashMap6 = new HashMap<>(5);
        long currentTimeMillis = System.currentTimeMillis();
        Map<String, String> hashMap7 = new HashMap<>(5);
        if (!z) {
            initializeCellStyles((Map<String, JSONObject>) hashMap, (Workbook) sXSSFWorkbook, map);
        }
        int i6 = 0;
        Map<String, CellStyle> hashMap8 = new HashMap<>(5);
        if (sheet instanceof SXSSFSheet) {
            i6 = populateSXSSFSheet(sXSSFWorkbook, jSONObject5, hashMap, (SXSSFSheet) sheet, hashMap2, hashMap3, hashMap4, arrayList, m1081b, hashMap6, hashMap7, num, map, hashMap8, i, z, 0);
        }
        if (sheet instanceof XSSFSheet) {
            i6 = populateXSSFSheet(xSSFWorkbook, jSONObject5, hashMap, (XSSFSheet) sheet, hashMap2, hashMap3, hashMap4, arrayList, m1081b, hashMap6, hashMap7, num, map, hashMap8, i, z, i6);
        }
        double currentTimeMillis2 = (System.currentTimeMillis() - currentTimeMillis) / 1000.0d;
        if (!z) {
            applyBackgroundColors(jSONObject5, sheet, sXSSFWorkbook, hashMap, hashMap7, hashMap5);
        }
        if (!z) {
            applyCellStyles(sheet, sXSSFWorkbook, hashMap5);
        }
        processCellValues((Workbook) sXSSFWorkbook, sheet, hashMap2, hashMap7, hashMap3, hashMap4);
        if (jSONArray != null) {
            addImagesToSheet(sheet, xSSFWorkbook, jSONArray, hashMap7, hashMap6);
        }
        if (jSONArray2 != null) {
            addChartsToSheet(sheet, sXSSFWorkbook, jSONArray2, hashMap6, jSONObject6, jSONObject5);
        }
        if (jSONArray3 != null) {
            addBarcodesToSheet(sheet, (Workbook) sXSSFWorkbook, jSONArray3, list, hashMap6);
        }
        if (jSONArray4 != null) {
            addBarcodesToSheet(sheet, (Workbook) sXSSFWorkbook, jSONArray4, list, hashMap6);
        }
        if (jSONObject2 != null) {
            addBackgroundImageToSheet(sheet, xSSFWorkbook, jSONObject2);
        }
        if (null != arrayList && arrayList.size() > 0) {
            addImagesAndShapesToSheet(sheet, sXSSFWorkbook, arrayList, hashMap7, hashMap6, jSONObject.getJSONObject("displayConfig"));
        }
        if (null != jSONObject3 && jSONObject3.size() > 0) {
            addWatermarkToWorkbook(sXSSFWorkbook, jSONObject3, i6);
        }
        if (jSONObject.containsKey("freeze")) {
            String string = jSONObject.getString("freeze");
            if (OkConvertUtils.isNotEmpty(string)) {
                String replaceAll = string.replaceAll("[^a-zA-Z].*", JmConst.STRING_EMPTY);
                String replaceAll2 = string.replaceAll("[^0-9]", JmConst.STRING_EMPTY);
                int m795a = ExcelColumn.m795a(replaceAll) - 1;
                int parseInt = Integer.parseInt(replaceAll2) - 1;
                if (parseInt > 0) {
                    sheet.setRepeatingRows(CellRangeAddress.valueOf("1:" + parseInt));
                }
                if (m795a > 0) {
                    sheet.setRepeatingColumns(new CellRangeAddress(0, parseInt, 0, m795a - 1));
                }
                sheet.createFreezePane(m795a, parseInt, m795a, parseInt);
            }
        }
        try {
            if (sheet instanceof SXSSFSheet) {
                ((SXSSFSheet) sheet).flushRows();
            }
            jSONObject5.clear();
            jSONObject6.clear();
            System.gc();
            return sXSSFWorkbook;
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    /* renamed from: a */
    private void addWatermarkToWorkbook(SXSSFWorkbook sXSSFWorkbook, JSONObject jSONObject, int i) {
        if (!jSONObject.containsKey(JmConst.JSON_PRINT_WATERMARK_SHOW) || !jSONObject.getBoolean(JmConst.JSON_PRINT_WATERMARK_SHOW).booleanValue()) {
            return;
        }
        String string = jSONObject.getString(JmConst.JSON_PRINT_WATERMARK_TEXT);
        if (OkConvertUtils.isEmpty(string)) {
            string = "积木报表";
        }
        String string2 = jSONObject.getString(JmConst.JSON_PRINT_WATERMARK_COLOR);
        Integer integer = jSONObject.getInteger(JmConst.JSON_PRINT_FONTSIZE);
        Integer integer2 = jSONObject.getInteger(JmConst.JSON_PRINT_ROTATION_ANGLE);
        if (null == integer2) {
            integer2 = -45;
        }
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        try {
            ImageIO.write(ExcelUtil.createWatermarkedImage(string, integer.intValue(), string2, integer2.intValue()), "png", byteArrayOutputStream);
            for (int i2 = 0; i2 < sXSSFWorkbook.getNumberOfSheets(); i2++) {
                SXSSFSheet sheetAt = sXSSFWorkbook.getSheetAt(i2);
                SXSSFDrawing createDrawingPatriarch = sheetAt.createDrawingPatriarch();
                int firstRowNum = ((sheetAt.getFirstRowNum() + sheetAt.getLastRowNum()) / 15) + 1;
                int i3 = (i / 15) + 1;
                for (int i4 = 0; i4 < firstRowNum; i4++) {
                    for (int i5 = 0; i5 < i3; i5++) {
                        int i6 = i5 * 15;
                        int i7 = i4 * 15;
                        createDrawingPatriarch.createPicture(createDrawingPatriarch.createAnchor(0, 0, 0, 0, i6, i7, i6, i7), sXSSFWorkbook.addPicture(byteArrayOutputStream.toByteArray(), 6)).resize();
                    }
                }
            }
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    /* renamed from: b */
    private Map<String, Object> extractRowData(JSONObject jSONObject) {
        HashMap hashMap = new HashMap(5);
        for (String str : jSONObject.keySet()) {
            if (!JmConst.JSON_CELLS.equals(str) && !JmConst.IS_DRAG.equals(str) && !"len".equals(str) && !"height".equals(str) && Integer.parseInt(str) >= 0) {
                JSONObject m1092c = sortRowsByIndex(jSONObject.getJSONObject(str).getJSONObject(JmConst.JSON_CELLS));
                for (String str2 : m1092c.keySet()) {
                    if (!"-1".equals(str2)) {
                        JSONObject jSONObject2 = m1092c.getJSONObject(str2);
                        if (jSONObject2.containsKey("text")) {
                            String string = jSONObject2.getString("text");
                            if (OkConvertUtils.isNotEmpty(string) && OkConvertUtils.isNotEmpty(string.trim())) {
                                Matcher matcher = Pattern.compile("^[=][A-Z]{1,2}[^\\u4e00-\\u9fa5]+$").matcher(string);
                                if (ExcelUtil.containsAny(CommonConstant.JM_EXPRESSION, string) || (null != matcher && matcher.matches())) {
                                    hashMap.put(str + JmConst.COMMA + str2, string);
                                }
                            }
                        }
                    }
                }
            }
        }
        return hashMap;
    }

    /* renamed from: a */
    private void applyCellStyles(Sheet sheet, SXSSFWorkbook sXSSFWorkbook, Map<String, JSONObject> map) {
        for (String str : map.keySet()) {
            JSONObject parseObject = JSONObject.parseObject(String.valueOf(map.get(str)));
            String[] split = str.split(JmConst.COMMA);
            if (split.length == 4) {
                int intValue = Integer.valueOf(split[0]).intValue();
                int intValue2 = Integer.valueOf(split[1]).intValue();
                int intValue3 = Integer.valueOf(split[2]).intValue();
                int intValue4 = Integer.valueOf(split[3]).intValue();
                for (int i = intValue; i < intValue2 + 1; i++) {
                    Row row = sheet.getRow(i);
                    for (int i2 = intValue3; i2 < intValue4 + 1; i2++) {
                        try {
                            Cell cell = row.getCell(i2);
                            if (null != cell) {
//                                XSSFCellStyle cellStyle = cell.getCellStyle();
                                XSSFCellStyle cellStyle = (XSSFCellStyle) cell.getCellStyle();
                                Object obj = parseObject.get(JmConst.TOP);
                                Object obj2 = parseObject.get(JmConst.LEFT);
                                Object obj3 = parseObject.get("right");
                                Object obj4 = parseObject.get(JmConst.BOTTOM);
                                if (null != obj) {
                                    cellStyle.setTopBorderColor(getColorFromString(obj.toString()));
                                }
                                if (null != obj2) {
                                    cellStyle.setLeftBorderColor(getColorFromString(obj2.toString()));
                                }
                                if (null != obj3) {
                                    cellStyle.setRightBorderColor(getColorFromString(obj3.toString()));
                                }
                                if (null != obj4) {
                                    cellStyle.setBottomBorderColor(getColorFromString(obj4.toString()));
                                }
                                cell.setCellStyle(cellStyle);
                            }
                        } catch (NullPointerException e) {
                        }
                    }
                }
            }
        }
    }

    /* renamed from: a */
    private int populateSXSSFSheet(SXSSFWorkbook sXSSFWorkbook, JSONObject jSONObject, Map map, SXSSFSheet sXSSFSheet, Map<String, String> map2, Map<String, JSONObject> map3, Map<String, List<String>> map4, List<Map<String, Object>> list, Map<String, Object> map5, Map<String, Object> map6, Map<String, String> map7, Integer num, Map<String, CellStyle> map8, Map<String, CellStyle> map9, int i, boolean z, int i2) {
        JSONObject m1092c = sortRowsByIndex(jSONObject);
        for (String str : m1092c.keySet()) {
            if (!JmConst.JSON_CELLS.equals(str) && !JmConst.IS_DRAG.equals(str) && !"len".equals(str) && Integer.parseInt(str) >= 0) {
                SXSSFRow createRow = sXSSFSheet.createRow(Integer.parseInt(str));
                if (m1092c.getJSONObject(str).containsKey("height")) {
                    createRow.setHeightInPoints((m1092c.getJSONObject(str).getInteger("height").intValue() * 3) / 4);
                }
                JSONObject m1092c2 = sortRowsByIndex(m1092c.getJSONObject(str).getJSONObject(JmConst.JSON_CELLS));
                for (String str2 : m1092c2.keySet()) {
                    if (!"-1".equals(str2)) {
                        if (Integer.parseInt(str2) > i2) {
                            i2 = Integer.parseInt(str2);
                        }
                        JSONObject jSONObject2 = m1092c2.getJSONObject(str2);
                        SXSSFCell createCell = createRow.createCell(Integer.parseInt(str2));
                        if (jSONObject2.containsKey(JmConst.CELL_STYLE) && !z) {
                            createCell.setCellStyle(map8.get(jSONObject2.getString(JmConst.CELL_STYLE)));
                        }
                        applyCellFormatting(sXSSFWorkbook, jSONObject2, str, str2, sXSSFSheet, createCell, map, map7, list, map2, map5, map8, map3, map4, createRow, map6, map9, Boolean.valueOf(z));
                    }
                }
            }
        }
        return i2;
    }

    /* renamed from: a */
    private int populateXSSFSheet(XSSFWorkbook xSSFWorkbook, JSONObject jSONObject, Map map, XSSFSheet xSSFSheet, Map<String, String> map2, Map<String, JSONObject> map3, Map<String, List<String>> map4, List<Map<String, Object>> list, Map<String, Object> map5, Map<String, Object> map6, Map<String, String> map7, Integer num, Map<String, CellStyle> map8, Map<String, CellStyle> map9, int i, boolean z, int i2) {
        JSONObject m1092c = sortRowsByIndex(jSONObject);
        for (String str : m1092c.keySet()) {
            if (!JmConst.JSON_CELLS.equals(str) && !JmConst.IS_DRAG.equals(str) && !"len".equals(str) && Integer.parseInt(str) >= 0) {
                XSSFRow createRow = xSSFSheet.createRow(Integer.parseInt(str));
                if (m1092c.getJSONObject(str).containsKey("height")) {
                    createRow.setHeightInPoints((m1092c.getJSONObject(str).getInteger("height").intValue() * 3) / 4);
                }
                JSONObject m1092c2 = sortRowsByIndex(m1092c.getJSONObject(str).getJSONObject(JmConst.JSON_CELLS));
                for (String str2 : m1092c2.keySet()) {
                    if (!"-1".equals(str2)) {
                        if (Integer.parseInt(str2) > i2) {
                            i2 = Integer.parseInt(str2);
                        }
                        JSONObject jSONObject2 = m1092c2.getJSONObject(str2);
                        XSSFCell createCell = createRow.createCell(Integer.parseInt(str2));
                        if (jSONObject2.containsKey(JmConst.CELL_STYLE) && !z) {
                            createCell.setCellStyle(map8.get(jSONObject2.getString(JmConst.CELL_STYLE)));
                        }
                        applyCellFormatting(xSSFWorkbook, jSONObject2, str, str2, xSSFSheet, createCell, map, map7, list, map2, map5, map8, map3, map4, createRow, map6, map9, Boolean.valueOf(z));
                    }
                }
            }
        }
        return i2;
    }

    /* renamed from: a */
    private void applyCellFormatting(Workbook workbook, JSONObject jSONObject, String str, String str2, Sheet sheet, Cell cell, Map map, Map map2, List list, Map map3, Map map4, Map<String, CellStyle> map5, Map map6, Map map7, Row row, Map map8, Map<String, CellStyle> map9, Boolean bool) {
        Object obj;
        JSONArray jSONArray = jSONObject.getJSONArray(JmConst.JSON_MERGE);
        if (jSONObject.containsKey("virtual")) {
            String string = jSONObject.getString("virtual");
            if (map8.get(string) == null) {
                map8.put(string, str + JmConst.COMMA + str2);
            }
        }
        if (jSONArray != null && !jSONArray.isEmpty()) {
            int intValue = jSONArray.getIntValue(0);
            int intValue2 = jSONArray.getIntValue(1);
            int parseInt = Integer.parseInt(str);
            int i = intValue + parseInt;
            int parseInt2 = Integer.parseInt(str2);
            int i2 = intValue2 + parseInt2;
            try {
                sheet.addMergedRegion(new CellRangeAddress(parseInt, i, parseInt2, i2));
            } catch (IllegalArgumentException e) {
                log.warn("单元格合并失败，原因重复单元格或者一个单元格不允许重复合并", e.getMessage());
            } catch (IllegalStateException e2) {
                log.warn("单元格合并失败，原因重复单元格或者一个单元格不允许重复合并", e2.getMessage());
            }
            map2.put(parseInt + JmConst.COMMA + parseInt2, i + JmConst.COMMA + i2);
        }
        if (jSONObject.containsKey(JmConst.CELL_DISPLAY)) {
            String string2 = jSONObject.getString(JmConst.CELL_DISPLAY);
            if (CommonConstant.BARCODE.equals(string2) || CommonConstant.QRCODE.equals(string2) || CommonConstant.IMG.equals(string2)) {
                HashMap hashMap = new HashMap(5);
                String string3 = jSONObject.getString(JmConst.CELL_DISPLAY);
                String string4 = jSONObject.getString("text");
                Object string5 = jSONObject.getString(JmConst.CELL_STYLE);
                String string6 = jSONObject.getString(JmConst.RENDERED);
                String string7 = jSONObject.getString("config");
                hashMap.put(JmConst.CELL_STYLE, (JSONObject) map.get(string5));
                hashMap.put("text", string4);
                hashMap.put(JmConst.CELL_DISPLAY, string3);
                hashMap.put(JmConst.JSON_ROW, Integer.valueOf(cell.getRowIndex()));
                hashMap.put(JmConst.JSON_CELL, Integer.valueOf(cell.getColumnIndex()));
                hashMap.put(JmConst.LAYER_ID, string6);
                hashMap.put("config", string7);
                list.add(hashMap);
            }
        }
        if (jSONObject.containsKey("text")) {
            String string8 = jSONObject.getString("text");
            String str3 = JmConst.STRING_EMPTY;
            try {
                if (bool.booleanValue()) {
                    str3 = formatDateString(jSONObject, map, string8);
                } else {
                    Date m1086a = parseDateFromCell(jSONObject, map, string8, workbook, cell);
                    if (null != m1086a) {
                        cell.setCellValue(m1086a);
                        return;
                    }
                    str3 = string8;
                }
            } catch (Exception e3) {
                e3.printStackTrace();
            }
            if (OkConvertUtils.isNotEmpty(string8) && string8.contains(CommonConstant.PIPLE) && null != (obj = jSONObject.get(JmConst.CELL_LINE_START))) {
                map3.put(str + JmConst.COMMA + str2, obj.toString());
                map6.put(str + JmConst.COMMA + str2, (JSONObject) map.get(jSONObject.getString(JmConst.CELL_STYLE)));
                ArrayList arrayList = new ArrayList();
                arrayList.add(str);
                arrayList.add(str2);
                map7.put(str, arrayList);
            }
            String str4 = JmConst.STRING_EMPTY;
            String string9 = jSONObject.getString(JmConst.CELL_STYLE);
            if (OkConvertUtils.isNotEmpty(string9)) {
                JSONObject jSONObject2 = (JSONObject) map.get(string9);
                if (jSONObject2.containsKey(JmConst.JSON_FORMAT)) {
                    str4 = jSONObject2.getString(JmConst.JSON_FORMAT);
                }
            }
            String string10 = jSONObject.getString(JmConst.CELL_DISPLAY);
            if (OkConvertUtils.isNotEmpty(str4) || OkConvertUtils.isNotEmpty(string10)) {
                boolean z = ExcelUtil.containsAny(JmConst.NUMBER_FUNCTION, str4) || JmConst.CELL_DISPLAY.equals(string10);
                if (z && OkConvertUtils.isEmpty(string8)) {
                    string8 = "0";
                }
                boolean booleanValue = JmReportUtil.isNumeric(string8).booleanValue();
                if (OkConvertUtils.isNotEmpty(string8) && z && booleanValue) {
                    String plainString = new BigDecimal(string8).toPlainString();
                    Integer num = OkConvertUtils.getInt(jSONObject.get("decimalPlaces"));
                    if (JmConst.CELL_FORMAT_PERCENT.equals(str4)) {
                        cell.setCellValue(JmReportUtil.formatPercentage(new BigDecimal(plainString).multiply(new BigDecimal(100)).stripTrailingZeros().toPlainString(), num));
                        return;
                    }
                    if (JmConst.CELL_FORMAT_RMB.equals(str4)) {
                        cell.setCellValue("￥" + JmReportUtil.formatDecimal(plainString, num));
                        return;
                    }
                    if (JmConst.CELL_FORMAT_EUR.equals(str4)) {
                        cell.setCellValue("€" + JmReportUtil.formatDecimal(plainString, num));
                        return;
                    }
                    if (JmConst.CELL_FORMAT_USD.equals(str4)) {
                        cell.setCellValue("$" + JmReportUtil.formatDecimal(plainString, num));
                        return;
                    }
                    String replace = JmReportUtil.m1179b(plainString, num).replace(JmConst.COMMA, JmConst.STRING_EMPTY);
                    if ((replace.contains(JmConst.DIAN) && replace.length() > 16) || (!replace.contains(JmConst.DIAN) && replace.length() > 15)) {
                        cell.setCellValue(replace);
                        return;
                    } else if (bool.booleanValue()) {
                        cell.setCellValue(Double.parseDouble(replace));
                        return;
                    } else {
                        applyDataFormatToCell(num, string9, workbook, map9, map5.get(string9), "0" + formatCurrency(replace, str4, num), cell);
                        cell.setCellValue(Double.parseDouble(replace));
                        return;
                    }
                }
                if (JmConst.CELL_FORMAT_RICH_TEXT.equals(str4) || JmConst.CELL_FORMAT_RICH_TEXT.equals(string10)) {
                    cell.setCellValue(UriUtils.decode(string8, "UTF-8"));
                    return;
                } else if (JmConst.CELL_FORMAT_BASIMG.equals(string10)) {
                    addImageToSheet(workbook, sheet, string8, Integer.valueOf(str2).intValue(), Integer.valueOf(str).intValue(), jSONArray);
                    return;
                }
            }
            cell.setCellValue(OkConvertUtils.isNotEmpty(str3) ? str3.trim() : OkConvertUtils.getString(string8, " ").trim());
        }
    }

    /* renamed from: a */
    private Date parseDateFromCell(JSONObject jSONObject, Map map, String str, Workbook workbook, Cell cell) {
        Object obj;
        String string = jSONObject.getString(JmConst.CELL_STYLE);
        JSONObject jSONObject2 = (JSONObject) map.get(string);
        if (null != jSONObject2 && string != null && !JmConst.STRING_NULL.equals(string) && null != (obj = jSONObject2.get(JmConst.JSON_FORMAT)) && !OkConvertUtils.isEmpty(ExcelUtil.getDateFormatPattern(obj.toString())) && OkConvertUtils.isNotEmpty(str)) {
            Date m300b = ExcelUtil.parseDate(str);
            if (null == m300b || str.length() == 13) {
                if (PatternConst.f669b.matcher(str).find()) {
                    return new Date(Long.valueOf(str).longValue());
                }
                try {
                    return new Date(str);
                } catch (IllegalArgumentException e) {
                    log.error("不合法的参数:" + e.getMessage(), e);
                    return null;
                }
            }
            return m300b;
        }
        return null;
    }

    /* renamed from: a */
    private String formatCurrency(String str, String str2, Object obj) {
        String str3 = JmConst.STRING_EMPTY;
        if (JmConst.CELL_FORMAT_RMB.equals(str2)) {
            str3 = "￥#,##0";
        }
        if (JmConst.CELL_FORMAT_USD.equals(str2)) {
            str3 = "$#,##0";
        }
        if (JmConst.CELL_FORMAT_EUR.equals(str2)) {
            str3 = "€#,##0";
        }
        return ExcelUtil.formatDecimalPlaces(OkConvertUtils.getInt(obj), str3, str);
    }

    /* renamed from: a */
    private boolean isCellInRange(Row row, Integer num, Map<String, Object> map) {
        String[] cellRefParts = new CellReference(row.getRowNum(), num.intValue()).getCellRefParts();
        String str = cellRefParts[1];
        String str2 = cellRefParts[2];
        String str3 = str2 + str;
        Iterator<Map.Entry<String, Object>> it = map.entrySet().iterator();
        while (it.hasNext()) {
            String valueOf = String.valueOf(it.next().getValue());
            String[] split = valueOf.split("[^A-Z0-9]");
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < split.length; i++) {
                if (!ExcelUtil.containsAny(JmConst.JIMUREPORT_FUNCTION, split[i]) && OkConvertUtils.isNotEmpty(split[i])) {
                    sb.append(split[i]).append(JmConst.COMMA);
                }
            }
            String[] split2 = sb.toString().split(JmConst.COMMA);
            if (valueOf.contains(JmConst.COMMA)) {
                for (String str4 : split2) {
                    if (str3.equals(str4)) {
                        return true;
                    }
                }
            }
            if (valueOf.contains(":") && split2.length == 2) {
                String str5 = split2[0];
                String str6 = split2[1];
                String replaceAll = str5.replaceAll("[^a-zA-Z].*", JmConst.STRING_EMPTY);
                String replaceAll2 = str6.replaceAll("[^a-zA-Z].*", JmConst.STRING_EMPTY);
                String replaceAll3 = split2[0].replaceAll("[^0-9]", JmConst.STRING_EMPTY);
                String replaceAll4 = split2[1].replaceAll("[^0-9]", JmConst.STRING_EMPTY);
                int m793a = ExcelColumn.m793a(replaceAll, replaceAll.length());
                int m793a2 = ExcelColumn.m793a(replaceAll2, replaceAll2.length());
                int m793a3 = ExcelColumn.m793a(str2, str2.length());
                if (Integer.parseInt(replaceAll3) <= Integer.parseInt(str) && Integer.parseInt(str) <= Integer.parseInt(replaceAll4) && m793a <= m793a3 && m793a3 <= m793a2) {
                    return true;
                }
            }
        }
        return false;
    }

    /* renamed from: a */
    private void initializeCellStyles(Map<String, JSONObject> map, Workbook workbook, Map<String, CellStyle> map2) {
        JSONObject value;
        for (Map.Entry<String, JSONObject> entry : map.entrySet()) {
            if (null == map2.get(entry.getKey()) && (value = entry.getValue()) != null && !JmConst.STRING_NULL.equals(value)) {
//                XSSFCellStyle createCellStyle = workbook.createCellStyle();
                XSSFCellStyle createCellStyle = (XSSFCellStyle) workbook.createCellStyle();
                if (null != value) {
                    if (!value.containsKey(JmConst.ALIGN)) {
                        createCellStyle.setAlignment(HorizontalAlignment.LEFT);
                    } else {
                        createCellStyle.setAlignment(HorizontalAlignment.valueOf(value.getString(JmConst.ALIGN).toUpperCase()));
                    }
                    if (null != value && !value.containsKey(JmConst.VALIGN)) {
                        createCellStyle.setVerticalAlignment(VerticalAlignment.valueOf(JmConst.CENTER.toUpperCase()));
                    } else {
                        String upperCase = value.getString(JmConst.VALIGN).toUpperCase();
                        if (JmConst.MIDDLE.toUpperCase().equals(upperCase)) {
                            upperCase = JmConst.CENTER.toUpperCase();
                        }
                        createCellStyle.setVerticalAlignment(VerticalAlignment.valueOf(upperCase));
                    }
                    if (null == value || value.containsKey(JmConst.BG_COLOR)) {
                        String string = value.getString(JmConst.BG_COLOR);
                        String trim = string == null ? JmConst.STRING_EMPTY : string.trim();
                        if (!Arrays.asList(JmConst.BG_WHITE).contains(trim)) {
                            XSSFColor m1090a = parseColor(trim);
                            if (OkConvertUtils.isNotEmpty(m1090a)) {
                                createCellStyle.setFillForegroundColor(m1090a);
                                createCellStyle.setFillBackgroundColor(m1090a);
                                createCellStyle.setFillPattern(FillPatternType.BIG_SPOTS);
                            }
                        }
                    }
                    if ((null != value && value.containsKey(JmConst.FONT)) || value.containsKey(JmConst.UNDERLINE) || value.containsKey(JmConst.STRIKE) || value.containsKey(JmConst.COLOR)) {
//                        XSSFFont createFont = workbook.createFont();
                        XSSFFont createFont = (XSSFFont) workbook.createFont();
                        JSONObject jSONObject = (JSONObject) value.get(JmConst.FONT);
                        Object obj = value.get(JmConst.UNDERLINE);
                        Object obj2 = value.get(JmConst.STRIKE);
                        if (null != jSONObject) {
                            if (jSONObject.containsKey("name")) {
                                createFont.setFontName(jSONObject.getString("name"));
                            }
                            if (jSONObject.containsKey(JmConst.ITALIC)) {
                                createFont.setItalic(jSONObject.getBoolean(JmConst.ITALIC).booleanValue());
                            }
                            if (jSONObject.containsKey(JmConst.SIZE)) {
                                createFont.setFontHeightInPoints(jSONObject.getShort(JmConst.SIZE).shortValue());
                            }
                            if (jSONObject.containsKey(JmConst.BOLD)) {
                                createFont.setBold(jSONObject.getBoolean(JmConst.BOLD).booleanValue());
                            }
                        }
                        if (null != obj && value.getBoolean(JmConst.UNDERLINE).booleanValue()) {
                            createFont.setUnderline((byte) 1);
                        }
                        if (null != obj2) {
                            createFont.setStrikeout(value.getBoolean(JmConst.STRIKE).booleanValue());
                        }
                        if (null != value && value.containsKey(JmConst.COLOR)) {
                            createFont.setColor(parseColor(value.getString(JmConst.COLOR)));
                        }
                        createCellStyle.setFont(createFont);
                    }
                    if (value.containsKey(JmConst.BORDER)) {
                        JSONObject jSONObject2 = value.getJSONObject(JmConst.BORDER);
                        JSONArray jSONArray = jSONObject2.getJSONArray("right");
                        JSONArray jSONArray2 = jSONObject2.getJSONArray(JmConst.TOP);
                        JSONArray jSONArray3 = jSONObject2.getJSONArray(JmConst.LEFT);
                        JSONArray jSONArray4 = jSONObject2.getJSONArray(JmConst.BOTTOM);
                        if (null != jSONArray2 && jSONArray2.size() > 1) {
                            createCellStyle.setBorderTop(getBorderStyle(jSONArray2.get(0).toString()));
                            createCellStyle.setTopBorderColor(getColorFromString(jSONArray2.get(1).toString()));
                        }
                        if (null != jSONArray4 && jSONArray4.size() > 1) {
                            createCellStyle.setBorderBottom(getBorderStyle(jSONArray4.get(0).toString()));
                            createCellStyle.setBottomBorderColor(getColorFromString(jSONArray4.get(1).toString()));
                        }
                        if (null != jSONArray3 && jSONArray3.size() > 1) {
                            createCellStyle.setBorderLeft(getBorderStyle(jSONArray3.get(0).toString()));
                            createCellStyle.setLeftBorderColor(getColorFromString(jSONArray3.get(1).toString()));
                        }
                        if (null != jSONArray && jSONArray.size() > 1) {
                            createCellStyle.setBorderRight(getBorderStyle(jSONArray.get(0).toString()));
                            createCellStyle.setRightBorderColor(getColorFromString(jSONArray.get(1).toString()));
                        }
                    }
                    if (value.containsKey("textwrap")) {
                        createCellStyle.setWrapText(value.getBoolean("textwrap").booleanValue());
                    } else {
                        createCellStyle.setWrapText(false);
                    }
                    if (value.containsKey(JmConst.JSON_FORMAT)) {
                        String m313c = ExcelUtil.getDateFormatPattern(value.getString(JmConst.JSON_FORMAT));
                        if (OkConvertUtils.isNotEmpty(m313c)) {
                            createCellStyle.setDataFormat(workbook.getCreationHelper().createDataFormat().getFormat(m313c));
                        }
                    }
                    map2.put(entry.getKey(), createCellStyle);
                }
            }
        }
//        XSSFCellStyle createCellStyle2 = workbook.createCellStyle();
        XSSFCellStyle createCellStyle2 =(XSSFCellStyle) workbook.createCellStyle();
        createCellStyle2.setWrapText(true);
        map2.put("textwrap", createCellStyle2);
    }

    /* renamed from: a */
    public XSSFColor parseColor(String str) {
        XSSFColor xSSFColor = new XSSFColor();
        String m1194k = JmReportUtil.getColorValue(str);
        if (OkConvertUtils.isNotEmpty(m1194k)) {
            String[] split = m1194k.split(JmConst.COMMA);
            xSSFColor.setRGB(new byte[]{(byte) Integer.parseInt(split[0]), (byte) Integer.parseInt(split[1]), (byte) Integer.parseInt(split[2])});
            return xSSFColor;
        }
        return xSSFColor;
    }

    /* renamed from: a */
    private void setColumnWidths(Sheet sheet, JSONObject jSONObject) {
        sheet.setDefaultColumnWidth(12);
        Iterator it = jSONObject.keySet().iterator();
        while (it.hasNext()) {
//            sheet.setColumnWidth(Integer.parseInt((String) it.next()), 35 * ((int) (((JSONObject) jSONObject.get((String) it.next())).getInteger(JmConst.CELL_WIDTH).intValue() + 0.8d)));
            Object next = it.next();
            int param1 = Integer.parseInt((String) next);
            int param2 = 35 * ((int) (((JSONObject) jSONObject.get((String) next)).getInteger(JmConst.CELL_WIDTH).intValue() + 0.8d));
            if(param1 ==23) {
                System.out.println("param1:"+param1);
                System.out.println("param2:"+param2);
            }
            sheet.setColumnWidth(param1, param2);
        }
    }

    /* renamed from: c */
    private JSONObject sortRowsByIndex(JSONObject jSONObject) {
        ArrayList<Integer> arrayList = new ArrayList();
        for (String str : jSONObject.keySet()) {
            try {
                if (OkConvertUtils.isNotEmpty(str) && !JmConst.NAN.equals(str) && !"len".equals(str) && !str.equals(JmConst.JSON_CELLS)) {
                    arrayList.add(Integer.valueOf(Integer.parseInt(str)));
                }
            } catch (Exception e) {
                log.error("数值转换异常");
            }
        }
        Collections.sort(arrayList);
        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        for (Integer num : arrayList) {
            jSONObject2.put(String.valueOf(num), jSONObject.getJSONObject(String.valueOf(num)));
        }
        return jSONObject2;
    }

    /* renamed from: a */
    private void applyBackgroundColors(JSONObject jSONObject, Sheet sheet, SXSSFWorkbook sXSSFWorkbook, Map map, Map<String, String> map2, Map<String, JSONObject> map3) {
        JSONObject jSONObject2;
        JSONArray jSONArray;
        for (String str : jSONObject.keySet()) {
            if (!"len".equals(str) && !JmConst.JSON_CELLS.equals(str) && !JmConst.IS_DRAG.equals(str) && !"height".equals(str) && null != (jSONObject2 = jSONObject.getJSONObject(str).getJSONObject(JmConst.JSON_CELLS))) {
                for (String str2 : jSONObject2.keySet()) {
                    JSONObject jSONObject3 = jSONObject2.getJSONObject(str2);
                    if (jSONObject3.containsKey(JmConst.JSON_MERGE) && (jSONArray = jSONObject3.getJSONArray(JmConst.JSON_MERGE)) != null && !jSONArray.isEmpty()) {
                        int intValue = jSONArray.getIntValue(0);
                        int intValue2 = jSONArray.getIntValue(1);
                        JSONObject jSONObject4 = new JSONObject();
                        int parseInt = Integer.parseInt(str);
                        int i = intValue + parseInt;
                        int parseInt2 = Integer.parseInt(str2);
                        int i2 = intValue2 + parseInt2;
                        CellRangeAddress cellRangeAddress = new CellRangeAddress(parseInt, i, parseInt2, i2);
                        if (jSONObject3.containsKey(JmConst.CELL_STYLE)) {
                            JSONObject jSONObject5 = (JSONObject) map.get(jSONObject3.getString(JmConst.CELL_STYLE));
                            if (null != jSONObject5 && jSONObject5.containsKey(JmConst.BORDER)) {
                                JSONObject jSONObject6 = jSONObject5.getJSONObject(JmConst.BORDER);
                                jSONObject6.keySet().iterator();
                                JSONArray jSONArray2 = jSONObject6.getJSONArray("right");
                                JSONArray jSONArray3 = jSONObject6.getJSONArray(JmConst.TOP);
                                if (null != jSONArray3 && jSONArray3.size() > 1) {
                                    RegionUtil.setBorderTop(getBorderStyle(jSONArray3.get(0).toString()), cellRangeAddress, sheet);
                                    jSONObject4.put(JmConst.TOP, jSONArray3.get(1).toString());
                                }
                                if (null != jSONArray2 && jSONArray2.size() > 1) {
                                    RegionUtil.setBorderRight(getBorderStyle(jSONArray2.get(0).toString()), cellRangeAddress, sheet);
                                    jSONObject4.put("right", jSONArray2.get(1).toString());
                                }
                                JSONArray jSONArray4 = jSONObject6.getJSONArray(JmConst.LEFT);
                                if (null != jSONArray4 && jSONArray4.size() > 1) {
                                    RegionUtil.setBorderLeft(getBorderStyle(jSONArray4.get(0).toString()), cellRangeAddress, sheet);
                                    jSONObject4.put(JmConst.LEFT, jSONArray4.get(1).toString());
                                }
                                JSONArray jSONArray5 = jSONObject6.getJSONArray(JmConst.BOTTOM);
                                if (null != jSONArray5 && jSONArray5.size() > 1) {
                                    RegionUtil.setBorderBottom(getBorderStyle(jSONArray5.get(0).toString()), cellRangeAddress, sheet);
                                    jSONObject4.put(JmConst.BOTTOM, jSONArray5.get(1).toString());
                                }
                            }
                            map3.put(parseInt + JmConst.COMMA + i + JmConst.COMMA + parseInt2 + JmConst.COMMA + i2, jSONObject4);
                            Cell cell = sheet.getRow(Integer.parseInt(str)).getCell(Integer.parseInt(str2));
//                            XSSFCellStyle cellStyle = cell.getCellStyle();
                            XSSFCellStyle cellStyle = (XSSFCellStyle) cell.getCellStyle();
                            if (null != jSONObject5 && jSONObject5.containsKey(JmConst.BG_COLOR)) {
                                String string = jSONObject5.getString(JmConst.BG_COLOR);
                                String trim = string == null ? JmConst.STRING_EMPTY : string.trim();
                                if (!Arrays.asList(JmConst.BG_WHITE).contains(trim)) {
                                    XSSFColor m1090a = parseColor(trim);
                                    if (OkConvertUtils.isNotEmpty(m1090a)) {
                                        cellStyle.setFillForegroundColor(m1090a);
                                        cellStyle.setFillBackgroundColor(m1090a);
                                        cellStyle.setFillPattern(FillPatternType.BIG_SPOTS);
                                    }
                                }
                            }
                            cell.setCellStyle(cellStyle);
                        }
                    }
                }
            }
        }
    }

    /* renamed from: a */
    public static String extractSubstring(String str, String str2, String str3) {
        int indexOf = str.indexOf(str2);
        int indexOf2 = str.indexOf(str3);
        if (indexOf < 0) {
            return JmConst.STRING_EMPTY;
        }
        if (indexOf2 < 0) {
            return JmConst.STRING_EMPTY;
        }
        return str.substring(indexOf, indexOf2).substring(str2.length());
    }

    /* renamed from: a */
    private void addImagesToSheet(Sheet sheet, XSSFWorkbook xSSFWorkbook, JSONArray jSONArray, Map<String, String> map, Map<String, Object> map2) {
        byte[] m1096e;
        int intValue;
        int parseInt;
        Drawing createDrawingPatriarch = sheet.createDrawingPatriarch();
        for (int i = 0; i < jSONArray.size(); i++) {
            try {
                JSONObject jSONObject = jSONArray.getJSONObject(i);
                int intValue2 = Integer.valueOf(jSONObject.getString(JmConst.JSON_COL)).intValue();
                int intValue3 = Integer.valueOf(jSONObject.getString(JmConst.JSON_ROW)).intValue();
                String str = (String) jSONObject.get(JmConst.CELL_WIDTH);
                String str2 = (String) jSONObject.get("height");
                String str3 = (String) jSONObject.get(JmConst.CELL_SRC);
                String string = jSONObject.getString(JmConst.LAYER_ID);
                Object obj = jSONObject.get(JmConst.COLSPAN);
                Object obj2 = jSONObject.get(JmConst.ROWSPAN);
                Object obj3 = map2.get(string);
                if (null != obj3) {
                    String[] split = String.valueOf(obj3).split(JmConst.COMMA);
                    intValue3 = Integer.parseInt(split[0]);
                    intValue2 = Integer.parseInt(split[1]);
                }
                if (str2.contains(CommonConstant.PX) && str.contains(CommonConstant.PX)) {
                    str2 = str2.substring(0, str2.lastIndexOf(CommonConstant.PX));
                    str = str.substring(0, str.lastIndexOf(CommonConstant.PX));
                }
                int intValue4 = new BigDecimal(str).intValue();
                int intValue5 = new BigDecimal(str2).intValue();
                if (str3.contains("http")) {
                    URL url = new URL(str3);
                    if (str3.contains(JmConst.HTTPS)) {
                        m1096e = HttpsUtils.getBytesFromUrl(str3);
                    } else {
                        HttpURLConnection httpURLConnection = (HttpURLConnection) url.openConnection();
                        httpURLConnection.setRequestMethod("GET");
                        httpURLConnection.setConnectTimeout(50000);
                        m1096e = readInputStream(httpURLConnection.getInputStream());
                    }
                } else {
                    m1096e = readImageFile(str3);
                }
                String str4 = map.get(intValue3 + JmConst.COMMA + intValue2);
                if (null == obj || null == obj2) {
                    int parseInt2 = OkConvertUtils.isNotEmpty(str4) ? Integer.parseInt(str4.split(JmConst.COMMA)[0]) : intValue3 + Integer.parseInt(String.format("%.0f", Float.valueOf(Float.parseFloat(str2) / 25.0f)));
                    Integer m1101a = calculateRowHeight(sheet, Integer.valueOf(intValue3), Integer.parseInt(str2));
                    intValue = m1101a.intValue() > 0 ? m1101a.intValue() : intValue3 + parseInt2;
                    parseInt = intValue2 + Integer.parseInt(String.format("%.0f", Float.valueOf(Float.parseFloat(str) / 100.0f)));
                } else {
                    intValue = intValue3 + Integer.parseInt(obj2.toString());
                    parseInt = intValue2 + Integer.parseInt(obj.toString());
                }
                Object obj4 = jSONObject.get("isBackend");
                if (null == obj4 || !((Boolean) obj4).booleanValue()) {
                    createDrawingPatriarch.createPicture(new XSSFClientAnchor(0, 0, intValue4, (intValue5 * 3) / 4, intValue2, intValue3, parseInt, intValue), xSSFWorkbook.addPicture(m1096e, 5));
                } else {
                    XSSFPictureData xSSFPictureData = (XSSFPictureData) xSSFWorkbook.getAllPictures().get(xSSFWorkbook.addPicture(m1096e, 6));
                    for (int i2 = 0; i2 < xSSFWorkbook.getNumberOfSheets(); i2++) {
                        try {
                            XSSFSheet sheetAt = xSSFWorkbook.getSheetAt(i2);
                            sheetAt.getCTWorksheet().addNewPicture().setId(sheetAt.getPackagePart().addRelationship(xSSFPictureData.getPackagePart().getPartName(), TargetMode.EXTERNAL, XSSFRelation.IMAGES.getRelation(), (String) null).getId());
                        } catch (Exception e) {
                            createDrawingPatriarch.createPicture(new XSSFClientAnchor(0, 0, intValue4, (intValue5 * 3) / 4, intValue2, intValue3, parseInt, intValue), xSSFWorkbook.addPicture(m1096e, 5));
                        }
                    }
                }
            } catch (MalformedURLException e2) {
                e2.printStackTrace();
                return;
            } catch (ProtocolException e3) {
                e3.printStackTrace();
                return;
            } catch (IOException e4) {
                e4.printStackTrace();
                return;
            } catch (Exception e5) {
                e5.printStackTrace();
                return;
            }
        }
    }

    /* renamed from: e */
    private byte[] readImageFile(String str) {
        if (str.startsWith(JmDesignerConstant.JMREPORT_IMG)) {
            str = str.replaceFirst(JmDesignerConstant.JMREPORT_IMG, JmConst.STRING_EMPTY);
        } else if (str.startsWith(JmDesignerConstant.JMREPORT_IMG.substring(1))) {
            str = str.replaceFirst(JmDesignerConstant.JMREPORT_IMG.substring(1), JmConst.STRING_EMPTY);
        }
        try {
            return Files.readAllBytes(new File(this.jimuReportUploadConfig.getPath().getUpload() + File.separator + str).toPath());
        } catch (IOException e) {
            e.printStackTrace();
            return null;
        }
    }

    /* renamed from: a */
    private void addBackgroundImageToSheet(Sheet sheet, XSSFWorkbook xSSFWorkbook, JSONObject jSONObject) {
        sheet.createDrawingPatriarch();
        jSONObject.get(JmConst.CELL_WIDTH);
        jSONObject.get("height");
        XSSFPictureData xSSFPictureData = null;
        try {
            xSSFPictureData = (XSSFPictureData) xSSFWorkbook.getAllPictures().get(xSSFWorkbook.addPicture(fetchImageData(jSONObject.getString("path")), 6));
        } catch (NullPointerException e) {
            log.debug("数据为空", e.getMessage());
        }
        if (xSSFPictureData != null) {
            for (int i = 0; i < xSSFWorkbook.getNumberOfSheets(); i++) {
                XSSFSheet sheetAt = xSSFWorkbook.getSheetAt(i);
                sheetAt.getCTWorksheet().addNewPicture().setId(sheetAt.getPackagePart().addRelationship(xSSFPictureData.getPackagePart().getPartName(), TargetMode.EXTERNAL, XSSFRelation.IMAGES.getRelation(), (String) null).getId());
            }
        }
    }

    /* renamed from: a */
    private void addChartsToSheet(Sheet sheet, SXSSFWorkbook sXSSFWorkbook, JSONArray jSONArray, Map<String, Object> map, JSONObject jSONObject, JSONObject jSONObject2) {
        int parseInt;
        int parseInt2;
        int i;
        int i2;
        Row row;
        Drawing createDrawingPatriarch = sheet.createDrawingPatriarch();
        for (int i3 = 0; i3 < jSONArray.size(); i3++) {
            try {
                JSONObject jSONObject3 = jSONArray.getJSONObject(i3);
                int intValue = Integer.valueOf(jSONObject3.getString(JmConst.JSON_COL)).intValue();
                int intValue2 = Integer.valueOf(jSONObject3.getString(JmConst.JSON_ROW)).intValue();
                String valueOf = String.valueOf(jSONObject3.get(JmConst.CELL_WIDTH));
                String valueOf2 = String.valueOf(jSONObject3.get("height"));
                String str = (String) jSONObject3.get("url");
                Object obj = map.get(jSONObject3.getString(JmConst.LAYER_ID));
                if (null != obj) {
                    String[] split = String.valueOf(obj).split(JmConst.COMMA);
                    intValue2 = Integer.parseInt(split[0]);
                    intValue = Integer.parseInt(split[1]);
                }
                byte[] bArr = new byte[0];
                byte[] decodeBase64 = OkConvertUtils.decodeBase64(str);
                int i4 = 0;
                float parseFloat = Float.parseFloat(valueOf2);
                for (int i5 = intValue2; i5 < intValue2 + 99 && (row = sheet.getRow(i5)) != null; i5++) {
                    i4++;
                    parseFloat -= row.getHeightInPoints();
                }
                Object obj2 = jSONObject3.get(JmConst.COLSPAN);
                Object obj3 = jSONObject3.get(JmConst.ROWSPAN);
                if ((null == obj2 || null == obj3 || (0 == Integer.parseInt(obj2.toString()) && 0 == Integer.parseInt(obj3.toString()))) ? false : true) {
                    parseInt = intValue2 + Integer.parseInt(obj3.toString());
                    parseInt2 = intValue + Integer.parseInt(obj2.toString());
                } else {
                    parseInt = i4 + Integer.parseInt(String.format("%.0f", Float.valueOf((parseFloat * 3.0f) / 4.0f)));
                    parseInt2 = intValue + Integer.parseInt(String.format("%.0f", Float.valueOf(Float.parseFloat(valueOf) / 100.0f)));
                }
                int i6 = 0;
                for (int i7 = intValue; i7 < parseInt2; i7++) {
                    Object obj4 = jSONObject.get(Integer.valueOf(i7));
                    if (OkConvertUtils.isNotEmpty(obj4)) {
                        i6 += Integer.valueOf(String.valueOf(((JSONObject) obj4).get(JmConst.CELL_WIDTH))).intValue();
                    } else {
                        i6 += 100;
                    }
                }
                if (OkConvertUtils.isNotEmpty(valueOf) && valueOf.contains(JmConst.DIAN)) {
                    valueOf = valueOf.substring(0, valueOf.indexOf(JmConst.DIAN));
                }
                if (i6 > Integer.parseInt(valueOf)) {
                    i = i6 - Integer.parseInt(valueOf);
                } else {
                    i = 0;
                }
                int i8 = (i * 3) / 4;
                int i9 = 0;
                for (int i10 = intValue2; i10 < parseInt; i10++) {
                    Object obj5 = jSONObject2.get(Integer.valueOf(i10));
                    if (OkConvertUtils.isNotEmpty(obj5)) {
                        Object obj6 = ((JSONObject) obj5).get("height");
                        if (OkConvertUtils.isNotEmpty(obj6)) {
                            i9 += Integer.parseInt(obj6.toString());
                        } else {
                            i9 += 25;
                        }
                    } else {
                        i9 += 25;
                    }
                }
                if (OkConvertUtils.isNotEmpty(valueOf2) && valueOf2.contains(JmConst.DIAN)) {
                    valueOf2 = valueOf2.substring(0, valueOf2.indexOf(JmConst.DIAN));
                }
                if (i9 > Integer.parseInt(valueOf2)) {
                    i2 = i9 - Integer.parseInt(valueOf2);
                } else {
                    i2 = 0;
                }
                createDrawingPatriarch.createPicture(new XSSFClientAnchor(0, 0, 12700 * (-i8), 12700 * (-((i2 * 3) / 4)), intValue, intValue2, parseInt2, parseInt), sXSSFWorkbook.addPicture(decodeBase64, 5));
            } catch (Exception e) {
                e.printStackTrace();
                return;
            }
        }
    }

    /* renamed from: a */
    private void addBarcodesToSheet(Sheet sheet, Workbook workbook, JSONArray jSONArray, List list, Map<String, Object> map) {
        int parseInt;
        int parseInt2;
        Drawing createDrawingPatriarch = sheet.createDrawingPatriarch();
        for (int i = 0; i < jSONArray.size(); i++) {
            JSONObject jSONObject = jSONArray.getJSONObject(i);
            int intValue = Integer.valueOf(jSONObject.getString(JmConst.JSON_COL)).intValue();
            int intValue2 = Integer.valueOf(jSONObject.getString(JmConst.JSON_ROW)).intValue();
            String valueOf = String.valueOf(jSONObject.get(JmConst.CELL_WIDTH));
            String valueOf2 = String.valueOf(jSONObject.get("height"));
            String str = (String) jSONObject.get(JmConst.LAYER_ID);
            String str2 = JmConst.STRING_EMPTY;
            Object obj = map.get(str);
            if (null != obj) {
                String[] split = String.valueOf(obj).split(JmConst.COMMA);
                intValue2 = Integer.parseInt(split[0]);
                intValue = Integer.parseInt(split[1]);
            }
            for (int i2 = 0; i2 < list.size(); i2++) {
                Map map2 = (Map) list.get(i2);
                if (str.equals(map2.get("id").toString())) {
                    str2 = (String) map2.get("base64");
                }
            }
            byte[] bArr = new byte[0];
            byte[] decodeBase64 = OkConvertUtils.decodeBase64(str2.replace("data:image/png;base64,", JmConst.STRING_EMPTY));
            Object obj2 = jSONObject.get(JmConst.COLSPAN);
            Object obj3 = jSONObject.get(JmConst.ROWSPAN);
            Float.parseFloat(valueOf2);
            if (null != obj2 && null != obj3) {
                parseInt2 = intValue2 + Integer.parseInt(obj3.toString());
                parseInt = intValue + Integer.parseInt(obj2.toString());
            } else {
                parseInt = intValue2 + Integer.parseInt(String.format("%.0f", Float.valueOf(Float.parseFloat(valueOf2) / 25.0f)));
                parseInt2 = Integer.parseInt(String.format("%.0f", Float.valueOf(Float.parseFloat(valueOf) / 100.0f)));
            }
            createDrawingPatriarch.createPicture(new XSSFClientAnchor(0, 0, Integer.parseInt(valueOf), (Integer.parseInt(valueOf2) * 3) / 4, intValue, intValue2, parseInt, parseInt2), workbook.addPicture(decodeBase64, 5));
        }
    }

    /* renamed from: a */
    private static byte[] readInputStream(InputStream inputStream) throws Exception {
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
    public Integer calculateRowHeight(Sheet sheet, Integer num, float f) {
        int i = 0;
        Double valueOf = Double.valueOf(0.0d);
        Iterator it = sheet.iterator();
        while (it.hasNext()) {
            Row row = (Row) it.next();
            if (num.intValue() <= i) {
                valueOf = Double.valueOf(valueOf.doubleValue() + row.getHeightInPoints());
            }
            if (valueOf.doubleValue() != 0.0d && f - valueOf.doubleValue() <= 10.0d && i > 0) {
                return Integer.valueOf(i);
            }
            if (valueOf.doubleValue() >= f && i > 0) {
                return Integer.valueOf(i);
            }
            i++;
        }
        return 0;
    }

    /* renamed from: a */
    public Integer calculateColumnWidth(Sheet sheet, Integer num, Integer num2, float f) {
        float f2 = 0.0f;
        for (Cell cell : sheet.getRow(num.intValue())) {
            if (cell.getColumnIndex() >= num2.intValue()) {
                f2 += sheet.getColumnWidthInPixels(cell.getColumnIndex());
                if (f2 >= f) {
                    return Integer.valueOf(cell.getColumnIndex());
                }
                if (f - f2 < 30.0f) {
                    return Integer.valueOf(cell.getColumnIndex());
                }
            }
        }
        return 0;
    }

    /* renamed from: a */
    public String formatDateString(JSONObject jSONObject, Map map, String str) throws Exception {
        Object obj;
        SimpleDateFormat m299a;
        String string = jSONObject.getString(JmConst.CELL_STYLE);
        JSONObject jSONObject2 = (JSONObject) map.get(string);
        if (null != jSONObject2 && string != null && !JmConst.STRING_NULL.equals(string) && null != (obj = jSONObject2.get(JmConst.JSON_FORMAT)) && null != (m299a = ExcelUtil.getDateFormat(obj.toString())) && OkConvertUtils.isNotEmpty(str)) {
            Date m300b = ExcelUtil.parseDate(str);
            if (null != m300b && str.length() != 13) {
                try {
                    String format = m299a.format(m300b);
                    log.debug("日期格式化之后的文本：" + format);
                    return format;
                } catch (Exception e) {
                    log.debug("日期格式不正确：" + e.getMessage());
                    return JmConst.STRING_EMPTY;
                }
            }
            String m1175a = JmReportUtil.formatDate(str, m299a);
            if (OkConvertUtils.isNotEmpty(m1175a)) {
                return m1175a;
            }
            try {
                return m299a.format(new Date(str));
            } catch (IllegalArgumentException e2) {
                log.debug("不合法的参数:" + e2.getMessage());
                return JmConst.STRING_EMPTY;
            }
        }
        return JmConst.STRING_EMPTY;
    }

    /* renamed from: a */
    private void processCellValues(Workbook workbook, Sheet sheet, Map<String, String> map, Map<String, String> map2, Map<String, JSONObject> map3, Map<String, List<String>> map4) {
        Iterator<String> it = map4.keySet().iterator();
        while (it.hasNext()) {
            List<String> list = map4.get(it.next());
            String str = list.get(0);
            String str2 = list.get(1);
            Cell cell = sheet.getRow(Integer.parseInt(str)).getCell(Integer.parseInt(str2));
            String m297a = ExcelUtil.getCellValue(cell);
            if (m297a.contains(CommonConstant.PIPLE)) {
                String str3 = map.get(cell.getRowIndex() + JmConst.COMMA + cell.getColumnIndex());
                String str4 = map2.get(cell.getRowIndex() + JmConst.COMMA + cell.getColumnIndex());
                JSONObject jSONObject = map3.get(cell.getRowIndex() + JmConst.COMMA + cell.getColumnIndex());
                Row row = sheet.getRow(Integer.parseInt(str));
                int columnWidthInPixels = (((int) cell.getSheet().getColumnWidthInPixels(cell.getColumnIndex())) * 3) / 4;
                int heightInPoints = (((int) row.getHeightInPoints()) * 3) / 4;
                if (OkConvertUtils.isNotEmpty(str3)) {
                    int i = 0;
                    int i2 = 0;
                    int parseInt = Integer.parseInt(str);
                    int parseInt2 = Integer.parseInt(str2);
                    if (OkConvertUtils.isNotEmpty(str4)) {
                        String[] split = str4.split(JmConst.COMMA);
                        int parseInt3 = Integer.parseInt(split[0]);
                        int parseInt4 = Integer.parseInt(split[1]);
                        parseInt = parseInt3;
                        parseInt2 = parseInt4;
                        for (int rowNum = row.getRowNum() + 1; rowNum < parseInt3 + 1; rowNum++) {
                            if (sheet.getRow(rowNum) != null) {
                                i2 += (((int) sheet.getRow(rowNum).getHeightInPoints()) * 3) / 4;
                            }
                        }
                        for (int columnIndex = cell.getColumnIndex() + 1; columnIndex < parseInt4 + 1; columnIndex++) {
                            i += (((int) sheet.getColumnWidthInPixels(columnIndex)) * 3) / 4;
                        }
                    }
                    int i3 = columnWidthInPixels + i;
                    int i4 = heightInPoints + i2;
                    cell.setCellValue(JmConst.STRING_EMPTY);
                    if (sheet instanceof SXSSFSheet) {
                        try {
                            byte[] m301a = ExcelUtil.generateImageBytes(m297a, str3, Integer.valueOf(i3), Integer.valueOf(i4), jSONObject);
                            Drawing createDrawingPatriarch = sheet.createDrawingPatriarch();
                            XSSFClientAnchor xSSFClientAnchor = new XSSFClientAnchor(12700, 12700, -12700, -12700, Integer.parseInt(str2), Integer.parseInt(str), parseInt2 + 1, parseInt + 1);
                            xSSFClientAnchor.setAnchorType(ClientAnchor.AnchorType.MOVE_AND_RESIZE);
                            createDrawingPatriarch.createPicture(xSSFClientAnchor, workbook.addPicture(m301a, 5));
                        } catch (IOException e) {
                            e.printStackTrace();
                        }
                    }
                    if (sheet instanceof XSSFSheet) {
                        try {
                            addTextToShape(m297a, workbook, sheet, i3, i4, str3, Integer.parseInt(str), Integer.parseInt(str2), parseInt + 1, parseInt2 + 1, jSONObject);
                        } catch (Exception e2) {
                            e2.printStackTrace();
                        }
                    }
                }
            }
        }
    }

    /* renamed from: a */
    public static void addTextToShape(String str, Workbook workbook, Sheet sheet, int i, int i2, String str2, int i3, int i4, int i5, int i6, JSONObject jSONObject) {
        String[] split = str.split(JmConst.JSON_CELL_TXT_SORT_SUFFIX);
        int length = split.length;
        Cell cell = sheet.getRow(i3).getCell(i4);
        CellStyle cellStyle = cell.getCellStyle();
        cellStyle.setWrapText(true);
        Font fontAt = workbook.getFontAt(cellStyle.getFontIndex());
        fontAt.setFontName("Microsoft YaHei");
        fontAt.setFontHeightInPoints((short) 10);
        CreationHelper creationHelper = workbook.getCreationHelper();
        String str3 = JmConst.STRING_EMPTY;
        if (null != jSONObject && jSONObject.containsKey(JmConst.COLOR)) {
            str3 = jSONObject.getString(JmConst.COLOR);
        }
        if (str2.equals(CommonConstant.LEFT_TOP)) {
            cell.setCellValue(formatTextForLeftTop(split, i, i2));
            Drawing createDrawingPatriarch = sheet.createDrawingPatriarch();
            if (split.length == 2) {
                ExcelUtil.addShapeToDrawing(createDrawingPatriarch, createDrawingPatriarch.createAnchor(0, 0, 0, 0, i4, i3, i6, i5), str2, str3);
            } else if (split.length == 3) {
                ExcelUtil.addShapeToDrawing(createDrawingPatriarch, createDrawingPatriarch.createAnchor(0, 0, 0, (-((int) (i2 / 2.5d))) * 12700, i4, i3, i6, i5), str2, str3);
                ExcelUtil.addShapeToDrawing(createDrawingPatriarch, createDrawingPatriarch.createAnchor(0, 0, ((-i) / 4) * 12700, 0, i4, i3, i6, i5), str2, str3);
            }
        } else {
            cell.setCellValue(formatTextForRightBottom(split, i, i2));
            addShapeToSheet(sheet, creationHelper, i4, i3, i6, i5, i2, i, length - 1, str2, str3);
        }
        cellStyle.setFont(fontAt);
        cell.setCellStyle(cellStyle);
    }

    /* renamed from: a */
    public static String formatTextForLeftTop(String[] strArr, int i, int i2) {
        int length;
        int length2 = strArr.length;
        if (length2 < 1 && length2 > 3) {
            return JmConst.STRING_EMPTY;
        }
        int i3 = i / 4;
        if (length2 == 2) {
            length = i3 - (strArr[1].length() * 2);
            if (i < 150) {
                length -= strArr[1].length() * 3;
            }
        } else {
            if (i < 186) {
                i3 -= strArr[2].length() * 2;
            }
            if (i < 160) {
                if (strArr[2].length() == 2) {
                    i3 -= strArr[2].length() * 2;
                } else if (strArr[2].length() > 2) {
                    i3 -= strArr[2].length();
                }
            }
            length = i3 - (strArr[2].length() * 2);
            if (strArr[2].length() > 3) {
                length -= strArr[2].length();
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i4 = 0; i4 < length; i4++) {
            sb.append(" ");
        }
        int i5 = i2 / 20;
        if (length2 == 2) {
            sb.append(strArr[1]);
        } else {
            sb.append(strArr[2]);
        }
        for (int i6 = 0; i6 < i5; i6++) {
            sb.append("\n");
        }
        if (length2 == 2) {
            sb.append(strArr[0]);
        }
        String sb2 = sb.toString();
        if (length2 == 3) {
            sb.append(strArr[0]);
            int i7 = i / 4;
            if (i < 270) {
                i7 = (i7 - (strArr[0].length() * 2)) - (strArr[1].length() * 2);
            }
            if (i < 160) {
                i7 = (i7 - strArr[0].length()) - strArr[1].length();
            }
            int length3 = (i7 - strArr[0].length()) - strArr[1].length();
            if (strArr[0].length() > 3) {
                length3 -= strArr[0].length();
            }
            if (strArr[1].length() > 3) {
                if (i > 270) {
                    length3 -= strArr[1].length() * 2;
                } else {
                    length3 -= strArr[1].length();
                }
            }
            StringBuilder sb3 = new StringBuilder();
            for (int i8 = 0; i8 < length3; i8++) {
                sb3.append(" ");
            }
            sb2 = sb.toString() + sb3.toString() + strArr[1];
        }
        return sb2;
    }

    /* renamed from: b */
    public static String formatTextForRightBottom(String[] strArr, int i, int i2) {
        int length;
        int length2 = strArr.length;
        if (length2 < 1 && length2 > 3) {
            return JmConst.STRING_EMPTY;
        }
        int i3 = i / 4;
        if (length2 == 2) {
            length = i3 - (strArr[1].length() * 2);
            if (i < 150) {
                length -= strArr[1].length() * 3;
            }
        } else {
            if (i < 240) {
                if (strArr[2].length() > 3) {
                    i3 -= strArr[2].length();
                }
                i3 -= strArr[2].length();
            }
            length = i3 - strArr[2].length();
        }
        int i4 = i2 / 20;
        StringBuilder sb = new StringBuilder();
        sb.append(strArr[0]);
        if (length2 == 2) {
            for (int i5 = 0; i5 < i4; i5++) {
                sb.append("\n");
            }
            for (int i6 = 0; i6 < length; i6++) {
                sb.append(" ");
            }
            sb.append(strArr[1]);
        }
        String sb2 = sb.toString();
        if (length2 == 3) {
            int length3 = ((i / 4) - (strArr[0].length() * 2)) - (strArr[1].length() * 2);
            if (i < 150) {
                length3 = (length3 - (strArr[0].length() * 2)) - (strArr[1].length() * 2);
            }
            if (strArr[1].length() > 2) {
                if (i < 260) {
                    length3 -= strArr[1].length();
                }
                length3 -= strArr[1].length();
            }
            if (strArr[0].length() > 3) {
                length3 -= strArr[0].length();
            }
            StringBuilder sb3 = new StringBuilder();
            for (int i7 = 0; i7 < length3; i7++) {
                sb3.append(" ");
            }
            sb.append(sb3.toString()).append(strArr[1]);
            for (int i8 = 0; i8 < i4; i8++) {
                sb.append("\n");
            }
            for (int i9 = 0; i9 < length3; i9++) {
                sb.append(" ");
            }
            sb2 = sb.toString() + strArr[2];
        }
        return sb2;
    }

    /* renamed from: a */
    public static void addShapeToSheet(Sheet sheet, CreationHelper creationHelper, int i, int i2, int i3, int i4, int i5, int i6, int i7, String str, String str2) {
        if (i7 == 1) {
            Drawing createDrawingPatriarch = sheet.createDrawingPatriarch();
            ClientAnchor createClientAnchor = creationHelper.createClientAnchor();
            createClientAnchor.setCol1(i);
            createClientAnchor.setRow1(i2);
            createClientAnchor.setCol2(i3);
            createClientAnchor.setRow2(i4);
            ExcelUtil.addShapeToDrawing(createDrawingPatriarch, createClientAnchor, str, str2);
            return;
        }
        if (i7 == 2) {
            Drawing createDrawingPatriarch2 = sheet.createDrawingPatriarch();
            ClientAnchor createClientAnchor2 = creationHelper.createClientAnchor();
            createClientAnchor2.setCol1(i);
            createClientAnchor2.setRow1(i2);
            createClientAnchor2.setCol2(i3);
            createClientAnchor2.setRow2(i4);
            createClientAnchor2.setDx2(((-i6) / 4) * 12700);
            ExcelUtil.addShapeToDrawing(createDrawingPatriarch2, createClientAnchor2, str, str2);
            ClientAnchor createClientAnchor3 = creationHelper.createClientAnchor();
            Drawing createDrawingPatriarch3 = sheet.createDrawingPatriarch();
            createClientAnchor3.setCol1(i);
            createClientAnchor3.setRow1(i2);
            createClientAnchor3.setCol2(i3);
            createClientAnchor3.setRow2(i4);
            createClientAnchor3.setDy1(((int) (i5 / 2.5d)) * 12700);
            ExcelUtil.addShapeToDrawing(createDrawingPatriarch3, createClientAnchor3, str, str2);
        }
    }

    /* renamed from: a */
    private void addImagesAndShapesToSheet(Sheet sheet, SXSSFWorkbook sXSSFWorkbook, List<Map<String, Object>> list, Map<String, String> map, Map<String, Object> map2, JSONObject jSONObject) {
        byte[] m324a;
        Drawing createDrawingPatriarch = sheet.createDrawingPatriarch();
        for (int i = 0; i < list.size(); i++) {
            Map<String, Object> map3 = list.get(i);
            int intValue = Integer.valueOf(map3.get(JmConst.JSON_CELL).toString()).intValue();
            int intValue2 = Integer.valueOf(map3.get(JmConst.JSON_ROW).toString()).intValue();
            String obj = map3.get("text").toString();
            String obj2 = map3.get(JmConst.CELL_DISPLAY).toString();
            Map<String, Integer> m1111a = calculateCellDimensions(sheet, map, Integer.valueOf(intValue2), Integer.valueOf(intValue));
            Integer num = m1111a.get(JmConst.CELL_WIDTH);
            Integer valueOf = Integer.valueOf((m1111a.get("height").intValue() * 3) / 4);
            Object obj3 = map2.get((String) map3.get(JmConst.LAYER_ID));
            if (null != obj3) {
                String[] split = String.valueOf(obj3).split(JmConst.COMMA);
                intValue2 = Integer.parseInt(split[0]);
                intValue = Integer.parseInt(split[1]);
            }
            if (OkConvertUtils.isNotEmpty(obj) && OkConvertUtils.isNotEmpty(obj.trim())) {
                if (CommonConstant.IMG.equals(obj2)) {
                    m324a = fetchImageData(obj);
                } else if (CommonConstant.BARCODE.equals(obj2)) {
                    Object obj4 = map3.get("config");
                    JSONObject jSONObject2 = new JSONObject();
                    if (null != obj4) {
                        Object obj5 = jSONObject.get(obj4.toString());
                        if (OkConvertUtils.isNotEmpty(obj5)) {
                            jSONObject2 = JSONObject.parseObject(obj5.toString());
                        }
                    }
                    m324a = GoogleBarCodeUtils.generateBarCodeImage(obj, jSONObject2, valueOf.intValue());
                } else {
                    m324a = GoogleBarCodeUtils.generateQRCodeOrBarCode(obj, obj2, num, valueOf);
                }
                if (null != m324a) {
                    String str = map.get(intValue2 + JmConst.COMMA + intValue);
                    if (OkConvertUtils.isNotEmpty(str)) {
                        String[] split2 = str.split(JmConst.COMMA);
                        createDrawingPatriarch.createPicture(new XSSFClientAnchor(0, 0, num.intValue(), valueOf.intValue(), intValue, intValue2, Integer.parseInt(split2[1]) + 1, Integer.parseInt(split2[0]) + 1), sXSSFWorkbook.addPicture(m324a, 5));
                    } else {
                        createDrawingPatriarch.createPicture(new XSSFClientAnchor(0, 0, num.intValue(), valueOf.intValue(), intValue, intValue2, intValue + 1, intValue2 + 1), sXSSFWorkbook.addPicture(m324a, 5));
                    }
                }
            }
        }
    }

    /* renamed from: b */
    public byte[] fetchImageData(String str) {
        if (str.contains("http")) {
            try {
                URL url = new URL(str);
                if (str.contains(JmConst.HTTPS)) {
                    return HttpsUtils.getBytesFromUrl(str);
                }
                HttpURLConnection httpURLConnection = (HttpURLConnection) url.openConnection();
                httpURLConnection.setRequestMethod("GET");
                httpURLConnection.setConnectTimeout(50000);
                return readInputStream(httpURLConnection.getInputStream());
            } catch (Exception e) {
                e.printStackTrace();
                return null;
            }
        }
        return readImageFile(str);
    }

    /* renamed from: a */
    public Map<String, Integer> calculateCellDimensions(Sheet sheet, Map<String, String> map, Integer num, Integer num2) {
        HashMap hashMap = new HashMap(5);
        String str = map.get(num + JmConst.COMMA + num2);
        Row row = sheet.getRow(num.intValue());
        Cell cell = row.getCell(num2.intValue());
        cell.setCellValue(JmConst.STRING_EMPTY);
        int columnWidthInPixels = (int) cell.getSheet().getColumnWidthInPixels(cell.getColumnIndex());
        int heightInPoints = (int) row.getHeightInPoints();
        int i = 0;
        int i2 = 0;
        num.intValue();
        num2.intValue();
        if (OkConvertUtils.isNotEmpty(str)) {
            String[] split = str.split(JmConst.COMMA);
            int parseInt = Integer.parseInt(split[0]);
            int parseInt2 = Integer.parseInt(split[1]);
            for (int rowNum = row.getRowNum() + 1; rowNum < parseInt + 1; rowNum++) {
                if (sheet.getRow(rowNum) != null) {
                    i2 += (int) sheet.getRow(rowNum).getHeightInPoints();
                }
            }
            for (int columnIndex = cell.getColumnIndex() + 1; columnIndex < parseInt2 + 1; columnIndex++) {
                i += (int) sheet.getColumnWidthInPixels(columnIndex);
            }
        }
        hashMap.put(JmConst.CELL_WIDTH, Integer.valueOf(columnWidthInPixels + i));
        hashMap.put("height", Integer.valueOf(heightInPoints + i2));
        return hashMap;
    }

    /* renamed from: c */
    public XSSFColor getColorFromString(String str) {
        return parseColor(str);
    }

    /* renamed from: a */
    public void applyDataFormatToCell(Integer num, String str, Workbook workbook, Map<String, CellStyle> map, CellStyle cellStyle, String str2, Cell cell) {
        if (OkConvertUtils.isNotEmpty(num)) {
            String str3 = num.toString() + JmConst.COMMA + str;
            CellStyle cellStyle2 = (XSSFCellStyle) workbook.createCellStyle();
            if (!map.containsKey(str3)) {
                cellStyle2.cloneStyleFrom(cellStyle);
                map.put(str3, cellStyle2);
            } else {
                cellStyle2 = map.get(str3);
            }
            setDataFormatForCell(workbook, cellStyle2, str2, cell);
            return;
        }
        setDataFormatForCell(workbook, cellStyle, str2, cell);
    }

    /* renamed from: a */
    public void setDataFormatForCell(Workbook workbook, CellStyle cellStyle, String str, Cell cell) {
        cellStyle.setDataFormat(workbook.createDataFormat().getFormat(str));
        cell.setCellStyle(cellStyle);
    }

    /* renamed from: a */
    public Integer getRowCount(JSONObject jSONObject) {
        JSONObject jSONObject2 = jSONObject.getJSONObject(JmConst.JSON_ROWS);
        if (jSONObject2.containsKey("-1")) {
            jSONObject2.remove("-1");
        }
        if (jSONObject2.containsKey("len")) {
            jSONObject2.remove("len");
        }
        return Integer.valueOf(jSONObject2.size());
    }

    /* renamed from: a */
    public void addImageToSheet(Workbook workbook, Sheet sheet, String str, int i, int i2, JSONArray jSONArray) {
        if (OkConvertUtils.isEmpty(str)) {
            return;
        }
        int i3 = i;
        int i4 = i2;
        if (OkConvertUtils.isNotEmpty(jSONArray)) {
            i4 = i2 + jSONArray.getIntValue(0);
            i3 = i + jSONArray.getIntValue(1);
        }
        sheet.createDrawingPatriarch().createPicture(new XSSFClientAnchor(0, 0, 0, 0, i, i2, i3 + 1, i4 + 1), workbook.addPicture(OkConvertUtils.decodeBase64(str.replace("data:image/png;base64,", JmConst.STRING_EMPTY).replace("data:image/jpeg;base64,", JmConst.STRING_EMPTY)), 5));
    }

    /* renamed from: f */
    private BorderStyle getBorderStyle(String str) {
        if ("thin".equals(str)) {
            return BorderStyle.THIN;
        }
        if (JmConst.JSON_CELL_BORDER_STYLE_MEDIUM.equals(str)) {
            return BorderStyle.MEDIUM;
        }
        if (JmConst.JSON_CELL_BORDER_STYLE_THICK.equals(str)) {
            return BorderStyle.THICK;
        }
        if (JmConst.JSON_CELL_BORDER_STYLE_DASHED.equals(str)) {
            return BorderStyle.DASHED;
        }
        if (JmConst.JSON_CELL_BORDER_STYLE_DOTTED.equals(str)) {
            return BorderStyle.DOTTED;
        }
        return BorderStyle.THIN;
    }
}
