package org.jeecg.modules.jmreport.common.util;

import com.alibaba.fastjson2.JSONObject;
import java.awt.AlphaComposite;
import java.awt.BasicStroke;
import java.awt.Color;
import java.awt.Font;
import java.awt.FontFormatException;
import java.awt.FontMetrics;
import java.awt.Graphics2D;
import java.awt.GraphicsEnvironment;
import java.awt.RenderingHints;
import java.awt.image.BufferedImage;
import java.awt.image.ImageObserver;
import java.io.ByteArrayOutputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.imageio.ImageIO;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.ClientAnchor;
import org.apache.poi.ss.usermodel.Drawing;
import org.apache.poi.xssf.usermodel.XSSFClientAnchor;
import org.apache.poi.xssf.usermodel.XSSFDrawing;
import org.apache.poi.xssf.usermodel.XSSFSimpleShape;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.io.ClassPathResource;

/* compiled from: ExcelUtil.java */
/* renamed from: org.jeecg.modules.jmreport.common.util.h */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/h.class */
public class ExcelUtil {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(ExcelUtil.class);

    /* renamed from: a */
    public static boolean containsAny(String[] strArr, String str) {
        for (String str2 : strArr) {
            if (OkConvertUtils.isNotEmpty(str) && str.contains(str2)) {
                return true;
            }
        }
        return false;
    }

    /* renamed from: a */
    public static Map<String, Object> extractDetailsFromList(List<String> list, String[] strArr, String[] strArr2, Integer num) {
        HashMap hashMap = new HashMap(5);
        try {
            String str = list.get(num.intValue());
            String m296c = getEnglishSubstring(strArr, str);
            String m295b = findMatchingElements(strArr2, str);
            if (!OkConvertUtils.isEmpty(m295b) && str.contains(m296c)) {
                String replace = str.replace(m296c, JmConst.STRING_EMPTY);
                for (String str2 : m295b.split("__")) {
                    replace = replace.replace(str2, JmConst.STRING_EMPTY);
                }
                String replaceAll = replace.replaceAll("[^A-Z]", JmConst.STRING_EMPTY);
                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < replaceAll.length(); i++) {
                    sb.append(replaceAll.charAt(i)).append(JmConst.COMMA);
                }
                String sb2 = sb.toString();
                hashMap.put("newFirstWord", sb2.substring(0, sb2.lastIndexOf(JmConst.COMMA)));
                hashMap.put("english", m296c);
                hashMap.put("sysbom", m295b);
                return hashMap;
            }
            return null;
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return null;
        }
    }

    /* renamed from: b */
    public static String findMatchingElements(String[] strArr, String str) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < strArr.length; i++) {
            if (str.contains(strArr[i])) {
                sb.append(strArr[i]).append("__");
            }
        }
        String sb2 = sb.toString();
        if (OkConvertUtils.isNotEmpty(sb2)) {
            sb2 = sb2.substring(0, sb2.lastIndexOf("__"));
        }
        return sb2;
    }

    /* renamed from: c */
    public static String getEnglishSubstring(String[] strArr, String str) {
        for (int i = 0; i < strArr.length; i++) {
            if (str.contains(strArr[i].split("=")[1])) {
                return strArr[i].split("=")[1];
            }
        }
        return JmConst.STRING_EMPTY;
    }

    /* renamed from: a */
    public static String getCellValue(Cell cell) {
        String str;
        if (cell == null || JmConst.STRING_EMPTY.equals(cell.toString().trim())) {
            return JmConst.STRING_EMPTY;
        }
        switch (AnonymousClass1.f315a[cell.getCellType().ordinal()]) {
            case 1:
                str = cell.getStringCellValue();
                break;
            case 2:
                str = String.valueOf(cell.getBooleanCellValue());
                break;
            case 3:
                str = String.valueOf(cell.getNumericCellValue());
                break;
            case 4:
                str = String.valueOf(cell.getCellFormula());
                break;
            default:
                str = JmConst.STRING_EMPTY;
                break;
        }
        return str;
    }

    /* compiled from: ExcelUtil.java */
    /* renamed from: org.jeecg.modules.jmreport.common.util.h$1, reason: invalid class name */
    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/h$1.class */
    static /* synthetic */ class AnonymousClass1 {

        /* renamed from: a */
        static final /* synthetic */ int[] f315a = new int[CellType.values().length];

        static {
            try {
                f315a[CellType.STRING.ordinal()] = 1;
            } catch (NoSuchFieldError e) {
            }
            try {
                f315a[CellType.BOOLEAN.ordinal()] = 2;
            } catch (NoSuchFieldError e2) {
            }
            try {
                f315a[CellType.NUMERIC.ordinal()] = 3;
            } catch (NoSuchFieldError e3) {
            }
            try {
                f315a[CellType.FORMULA.ordinal()] = 4;
            } catch (NoSuchFieldError e4) {
            }
        }
    }

    /* renamed from: d */
    public static String findFirstMatch(String[] strArr, String str) {
        for (int i = 0; i < strArr.length; i++) {
            if (OkConvertUtils.isNotEmpty(str) && str.contains(strArr[i])) {
                return strArr[i];
            }
        }
        return JmConst.STRING_EMPTY;
    }

    /* renamed from: a */
    public static SimpleDateFormat getDateFormat(String str) {
        SimpleDateFormat simpleDateFormat;
        SimpleDateFormat simpleDateFormat2;
        SimpleDateFormat simpleDateFormat3;
        SimpleDateFormat simpleDateFormat4;
        SimpleDateFormat simpleDateFormat5;
        SimpleDateFormat simpleDateFormat6;
        SimpleDateFormat simpleDateFormat7;
        SimpleDateFormat simpleDateFormat8;
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        simpleDateFormat = new SimpleDateFormat("yyyy/MM/dd");
        simpleDateFormat2 = new SimpleDateFormat(DateUtils.YYYY_N_MM_Y_DD_R);
        simpleDateFormat3 = new SimpleDateFormat(DateUtils.HH_MM_SS);
        simpleDateFormat4 = new SimpleDateFormat("yyyy/MM/dd HH:mm:ss");
        simpleDateFormat5 = new SimpleDateFormat("yyyy年");
        simpleDateFormat6 = new SimpleDateFormat("MM月");
        simpleDateFormat7 = new SimpleDateFormat("yyyy年MM月");
        switch (str) {
            case "date":
                simpleDateFormat8 = simpleDateFormat;
                break;
            case "date2":
                simpleDateFormat8 = simpleDateFormat2;
                break;
            case "time":
                simpleDateFormat8 = simpleDateFormat3;
                break;
            case "datetime":
                simpleDateFormat8 = simpleDateFormat4;
                break;
            case "year":
                simpleDateFormat8 = simpleDateFormat5;
                break;
            case "month":
                simpleDateFormat8 = simpleDateFormat6;
                break;
            case "yearMonth":
                simpleDateFormat8 = simpleDateFormat7;
                break;
            default:
                simpleDateFormat8 = null;
                break;
        }
        return simpleDateFormat8;
    }

    /* renamed from: b */
    public static Date parseDate(String str) {
        if (str.endsWith(JmConst.STRING_SPOT_0)) {
            str = str.substring(0, str.length() - 2);
        }
        for (String str2 : JmConst.DATE_FORMATS) {
            str = str.trim();
            if (str2.length() == str.length() && ((!str.contains("-") || str2.contains("-")) && ((!str.contains("/") || str2.contains("/")) && (!str.contains(":") || str2.contains(":"))))) {
                try {
                    return new SimpleDateFormat(str2).parse(str);
                } catch (ParseException e) {
                    log.warn("日期格式化错误" + e.getMessage());
                }
            }
        }
        return null;
    }

    /* renamed from: a */
    public static byte[] generateImageBytes(String str, String str2, Integer num, Integer num2, JSONObject jSONObject) throws FileNotFoundException, IOException {
        String[] split = str.split(JmConst.JSON_CELL_TXT_SORT_SUFFIX);
        if (split.length - 1 > 4) {
            return null;
        }
        String str3 = "#FFFFFF";
        String str4 = "#000000";
        int i = 10;
        String str5 = JmConst.FONT_FAMILY;
        int i2 = 0;
        int i3 = 0;
        if (null != jSONObject && jSONObject.size() > 0) {
            Object obj = jSONObject.get(JmConst.BG_COLOR);
            Object obj2 = jSONObject.get(JmConst.COLOR);
            Object obj3 = jSONObject.get(JmConst.FONT);
            if (OkConvertUtils.isNotEmpty(obj)) {
                str3 = obj.toString();
            }
            if (OkConvertUtils.isNotEmpty(obj2)) {
                str4 = obj2.toString();
            }
            if (OkConvertUtils.isNotEmpty(obj3)) {
                JSONObject jSONObject2 = (JSONObject) obj3;
                Object obj4 = jSONObject2.get(JmConst.SIZE);
                Object obj5 = jSONObject2.get("name");
                Object obj6 = jSONObject2.get(JmConst.BOLD);
                Object obj7 = jSONObject2.get(JmConst.ITALIC);
                if (OkConvertUtils.isNotEmpty(obj4)) {
                    i = new BigDecimal(obj4.toString()).intValue();
                }
                if (OkConvertUtils.isNotEmpty(obj5)) {
                    str5 = obj5.toString();
                }
                if (OkConvertUtils.isNotEmpty(obj6) && ((Boolean) obj6).booleanValue()) {
                    i2 = 1;
                }
                if (OkConvertUtils.isNotEmpty(obj7) && ((Boolean) obj7).booleanValue()) {
                    i3 = 2;
                }
            }
        }
        Integer valueOf = Integer.valueOf(num.intValue() + 20);
        Integer valueOf2 = Integer.valueOf(num2.intValue() + 20);
        int i4 = i + 5;
        BufferedImage bufferedImage = new BufferedImage(valueOf.intValue(), valueOf2.intValue(), 4);
        Graphics2D createGraphics = bufferedImage.createGraphics();
        createGraphics.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        createGraphics.setRenderingHint(RenderingHints.KEY_STROKE_CONTROL, RenderingHints.VALUE_STROKE_DEFAULT);
        createGraphics.setStroke(new BasicStroke(1.0f, 1, 0));
        String m1194k = JmReportUtil.getColorValue(str3);
        if (OkConvertUtils.isNotEmpty(m1194k)) {
            String[] split2 = m1194k.split(JmConst.COMMA);
            createGraphics.setColor(new Color(Integer.parseInt(split2[0]), Integer.parseInt(split2[1]), Integer.parseInt(split2[2])));
        }
        createGraphics.fillRect(0, 0, bufferedImage.getWidth(), bufferedImage.getHeight());
        createGraphics.drawImage(bufferedImage, 0, 0, bufferedImage.getWidth(), bufferedImage.getHeight(), (ImageObserver) null);
        if (str2.equals(CommonConstant.LEFT_TOP)) {
            drawHorizontalLines(valueOf, valueOf2, split, createGraphics, str4);
            drawTextAlignedLeftTop(valueOf, valueOf2, split, createGraphics, str5, i4, i2, i3, str4);
        } else {
            drawVerticalLines(valueOf, valueOf2, split, createGraphics);
            drawTextAlignedCenter(valueOf, valueOf2, split, createGraphics, str5, i4, i2, i3);
        }
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        ImageIO.write(bufferedImage, "png", byteArrayOutputStream);
        bufferedImage.flush();
        byte[] byteArray = byteArrayOutputStream.toByteArray();
        createGraphics.dispose();
        byteArrayOutputStream.close();
        return byteArray;
    }

    /* renamed from: a */
    public static void drawHorizontalLines(Integer num, Integer num2, String[] strArr, Graphics2D graphics2D, String str) {
        int intValue = num.intValue();
        int length = strArr.length - 1;
        int length2 = strArr.length;
        int intValue2 = num2.intValue() / length;
        int intValue3 = num.intValue() / length2;
        int i = 0;
        String m1194k = JmReportUtil.getColorValue(str);
        if (OkConvertUtils.isNotEmpty(m1194k)) {
            String[] split = m1194k.split(JmConst.COMMA);
            graphics2D.setColor(new Color(Integer.parseInt(split[0]), Integer.parseInt(split[1]), Integer.parseInt(split[2])));
        }
        for (int i2 = 1; i2 < strArr.length; i2++) {
            int i3 = intValue2 * i2;
            if (length2 > 2) {
                i3 = (i3 + (intValue2 / length)) - 10;
            }
            if (i2 > 1) {
                i3 = num2.intValue();
            }
            if (i2 == length2 - 1) {
                intValue = intValue3 * (length2 - i);
            }
            graphics2D.drawLine(0, 0, intValue, i3);
            i++;
        }
    }

    /* renamed from: a */
    public static void drawVerticalLines(Integer num, Integer num2, String[] strArr, Graphics2D graphics2D) {
        int intValue = num2.intValue();
        int intValue2 = num.intValue();
        int length = strArr.length - 1;
        int length2 = strArr.length;
        int intValue3 = num2.intValue() / length;
        int intValue4 = num.intValue() / length2;
        int i = 0;
        int i2 = 0;
        for (int i3 = 1; i3 < strArr.length; i3++) {
            if (length2 > 2) {
                i = (num2.intValue() - intValue3) - (intValue3 / length);
            }
            if (i3 > 1) {
                i = 0;
            }
            if (i3 == length2 - 1) {
                intValue2 = intValue4 * (length2 - i2);
            }
            graphics2D.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            graphics2D.drawLine(0, intValue, intValue2, i);
            i2++;
        }
    }

    /* renamed from: a */
    public static void drawTextAlignedLeftTop(Integer num, Integer num2, String[] strArr, Graphics2D graphics2D, String str, int i, int i2, int i3, String str2) {
        int length = strArr.length - 1;
        int length2 = strArr.length;
        int intValue = num.intValue() / length2;
        String m1194k = JmReportUtil.getColorValue(str2);
        if (OkConvertUtils.isNotEmpty(m1194k)) {
            String[] split = m1194k.split(JmConst.COMMA);
            graphics2D.setColor(new Color(Integer.parseInt(split[0]), Integer.parseInt(split[1]), Integer.parseInt(split[2])));
        }
        if (length2 == 2) {
            graphics2D.setFont(getFont(str, Integer.valueOf(i2 + i3), Integer.valueOf(i)));
            graphics2D.drawString(strArr[1], intValue, (int) (num2.intValue() * 0.3d));
            graphics2D.drawString(strArr[0], 4, (int) (num2.intValue() * 0.8d));
            return;
        }
        if (length2 == 3) {
            graphics2D.setFont(getFont(str, Integer.valueOf(i2 + i3), Integer.valueOf(i)));
            double intValue2 = num.intValue() / 1.5d;
            graphics2D.drawString(strArr[2], (int) intValue2, (int) (num2.intValue() * 0.3d));
            graphics2D.drawString(strArr[1], (int) intValue2, (int) (num2.intValue() * 0.9d));
            graphics2D.drawString(strArr[0], 4, (int) (num2.intValue() * 0.8d));
        }
    }

    /* renamed from: a */
    public static void drawTextAlignedCenter(Integer num, Integer num2, String[] strArr, Graphics2D graphics2D, String str, int i, int i2, int i3) {
        int length = strArr.length - 1;
        int length2 = strArr.length;
        int intValue = num.intValue() / length2;
        if (length2 == 2) {
            graphics2D.setFont(getFont(str, Integer.valueOf(i2 + i3), Integer.valueOf(i)));
            graphics2D.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            graphics2D.drawString(strArr[1], intValue, (int) (num2.intValue() * 0.8d));
            graphics2D.drawString(strArr[0], 4, (int) (num2.intValue() * 0.4d));
            return;
        }
        if (length2 == 3) {
            graphics2D.setFont(getFont(str, Integer.valueOf(i2 + i3), Integer.valueOf(i)));
            graphics2D.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            graphics2D.drawString(strArr[0], 4, (int) (num2.intValue() * 0.4d));
            graphics2D.setColor(Color.BLACK);
            double intValue2 = num.intValue() / 1.5d;
            graphics2D.drawString(strArr[1], (int) intValue2, (int) (num2.intValue() * 0.24d));
            graphics2D.drawString(strArr[2], (int) intValue2, (int) (num2.intValue() * 0.8d));
        }
    }

    /* renamed from: a */
    public static void addShapeToDrawing(Drawing drawing, ClientAnchor clientAnchor, String str, String str2) {
        XSSFSimpleShape createSimpleShape = ((XSSFDrawing) drawing).createSimpleShape((XSSFClientAnchor) clientAnchor);
        createSimpleShape.setShapeType(1);
        createSimpleShape.setFillColor(0, 0, 0);
        createSimpleShape.setLineStyle(0);
        if (OkConvertUtils.isNotEmpty(str2)) {
            String[] split = JmReportUtil.getColorValue(str2).split(JmConst.COMMA);
            createSimpleShape.setLineStyleColor(Integer.parseInt(split[0]), Integer.parseInt(split[1]), Integer.parseInt(split[2]));
        } else {
            createSimpleShape.setLineStyleColor(0, 0, 0);
        }
        if (!str.equals(CommonConstant.LEFT_TOP)) {
            createSimpleShape.getCTShape().getSpPr().getXfrm().setFlipV(true);
        }
        createSimpleShape.setLineWidth(1.0d);
    }

    /* renamed from: a */
    public static String formatDate(Date date, String str) {
        return new SimpleDateFormat(str).format(date);
    }

    /* renamed from: a */
    public static int countOccurrences(String str, String str2) {
        int i = 0;
        for (int i2 = 0; i2 < str.length(); i2++) {
            if (i2 == str.indexOf(str2, i2)) {
                i++;
            }
        }
        return i;
    }

    /* renamed from: a */
    private static Font getFont(String str, Integer num, Integer num2) {
        String[] availableFontFamilyNames = GraphicsEnvironment.getLocalGraphicsEnvironment().getAvailableFontFamilyNames();
        log.debug("获取本地字体库： " + Arrays.toString(availableFontFamilyNames));
        for (String str2 : availableFontFamilyNames) {
            boolean z = JmConst.FONT_FAMILY.equals(str) && "微软雅黑".equals(str2);
            if (str.equals(str2) || z) {
                Font font = new Font(str, num.intValue(), num2.intValue());
                log.debug("获取系统字体： " + font.getFontName());
                return font;
            }
        }
        Font font2 = new Font(JmConst.FONT_SONG, num.intValue(), num2.intValue());
        log.debug(font2.getFontName());
        if (!JmConst.FONT_SONG.equals(font2.getFontName())) {
            String substring = JmConst.FONT_PATH.substring(0, JmConst.FONT_PATH.length() - 2);
            log.debug("fontPath： " + substring);
            try {
                InputStream inputStream = new ClassPathResource(substring).getInputStream();
                if (inputStream != null) {
                    Font font3 = null;
                    try {
                        font3 = Font.createFont(0, inputStream);
                    } catch (FontFormatException e) {
                        log.warn("字体导入失败，可能原因压缩文件损坏");
                    }
                    log.debug("初始化字体名称:" + font3.getFontName());
                    log.debug("初始化字体:" + font3.getFamily());
                    return font3.deriveFont(num.intValue(), num2.intValue());
                }
                log.warn("获取不到中文字体：" + substring);
                log.warn("请引入jimureport-font jar包：\n<dependency>\n  <groupId>org.jeecgframework.jimureport</groupId>\n  <artifactId>jimureport-font</artifactId>\n  <version>1.1.0</version>\n</dependency>");
                Font font4 = new Font(str, num.intValue(), num2.intValue());
                log.warn("获取系统默认fontName:" + font4.getFontName());
                return font4;
            } catch (IOException e2) {
                log.warn(e2.getMessage(), e2);
                log.warn("请引入jimureport-font jar包：\n<dependency>\n  <groupId>org.jeecgframework.jimureport</groupId>\n  <artifactId>jimureport-font</artifactId>\n  <version>1.1.0</version>\n</dependency>");
                Font font5 = new Font(str, num.intValue(), num2.intValue());
                log.warn("获取系统默认fontName:" + font5.getFontName());
                return font5;
            } catch (NullPointerException e3) {
                log.warn(e3.getMessage(), e3);
                log.warn("请引入jimureport-font jar包：\n<dependency>\n  <groupId>org.jeecgframework.jimureport</groupId>\n  <artifactId>jimureport-font</artifactId>\n  <version>1.1.0</version>\n</dependency>");
                Font font6 = new Font(str, num.intValue(), num2.intValue());
                log.warn("获取系统默认fontName:" + font6.getFontName());
                return font6;
            }
        }
        return font2;
    }

    /* renamed from: a */
    public static String formatDecimalPlaces(Integer num, String str, String str2) {
        if (OkConvertUtils.isNotEmpty(num)) {
            return appendZeroesToDecimal(num, str);
        }
        if (str2.indexOf(JmConst.DIAN) != -1) {
            str = appendZeroesToDecimal(Integer.valueOf(str2.substring(str2.indexOf(JmConst.DIAN) + 1, str2.length()).length()), str);
        }
        return str;
    }

    /* renamed from: a */
    private static String appendZeroesToDecimal(Integer num, String str) {
        if (num.intValue() > 0) {
            StringBuilder sb = new StringBuilder();
            sb.append(str).append(JmConst.DIAN);
            for (int i = 0; i < num.intValue(); i++) {
                sb.append("0");
            }
            str = sb.toString();
        }
        return str;
    }

    /* renamed from: a */
    public static BufferedImage createWatermarkedImage(String str, int i, String str2, int i2) {
        String[] split = str.split("\n");
        BufferedImage bufferedImage = new BufferedImage(300, 200, 1);
        Font m309a = getFont(JmConst.FONT_SONG, (Integer) 0, Integer.valueOf(i));
        Graphics2D createGraphics = bufferedImage.createGraphics();
        createGraphics.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        BufferedImage createCompatibleImage = createGraphics.getDeviceConfiguration().createCompatibleImage(300, 200, 3);
        createGraphics.dispose();
        Graphics2D createGraphics2 = createCompatibleImage.createGraphics();
        String m1194k = JmReportUtil.getColorValue(str2);
        if (OkConvertUtils.isNotEmpty(m1194k)) {
            String[] split2 = m1194k.split(JmConst.COMMA);
            createGraphics2.setColor(new Color(Integer.parseInt(split2[0]), Integer.parseInt(split2[1]), Integer.parseInt(split2[2])));
        } else {
            createGraphics2.setColor(new Color(128, 128, 128));
        }
        createGraphics2.setComposite(AlphaComposite.getInstance(3, 0.5f));
        createGraphics2.setFont(m309a);
        FontMetrics fontMetrics = createGraphics2.getFontMetrics(m309a);
        int i3 = 300 / 2;
        int i4 = 200 / 2;
        createGraphics2.rotate(Math.toRadians(i2), i3, i4);
        for (String str3 : split) {
            createGraphics2.drawString(str3, i3 - (fontMetrics.stringWidth(str3) / 2), i4);
            i4 += m309a.getSize();
        }
        createGraphics2.dispose();
        return createCompatibleImage;
    }

    /* renamed from: c */
    public static String getDateFormatPattern(String str) {
        String str2;
        if (OkConvertUtils.isEmpty(str)) {
            return null;
        }
        switch (str) {
            case "date":
                str2 = "yyyy/MM/dd";
                break;
            case "date2":
                str2 = DateUtils.YYYY_N_MM_Y_DD_R;
                break;
            case "time":
                str2 = DateUtils.HH_MM_SS;
                break;
            case "datetime":
                str2 = "yyyy/MM/dd HH:mm:ss";
                break;
            case "year":
                str2 = "yyyy年";
                break;
            case "month":
                str2 = "MM月";
                break;
            case "yearMonth":
                str2 = "yyyy年MM月";
                break;
            default:
                str2 = null;
                break;
        }
        return str2;
    }
}
