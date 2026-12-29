package org.jeecg.modules.jmreport.common.util;

import com.alibaba.fastjson2.JSONObject;
import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.MultiFormatWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.oned.Code128Writer;
import com.google.zxing.qrcode.decoder.ErrorCorrectionLevel;
import java.awt.BasicStroke;
import java.awt.Color;
import java.awt.Font;
import java.awt.Graphics2D;
import java.awt.RenderingHints;
import java.awt.image.BufferedImage;
import java.awt.image.ImageObserver;
import java.io.ByteArrayOutputStream;
import java.util.HashMap;
import javax.imageio.ImageIO;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: GoogleBarCodeUtils.java */
/* renamed from: org.jeecg.modules.jmreport.common.util.j */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/j.class */
public class GoogleBarCodeUtils {

    /**
     * 默认的条形码图片边距大小。
     */
    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(GoogleBarCodeUtils.class);

    /**
     * 条形码图片的内边距大小。
     */
    /* renamed from: b */
    private static final int DEFAULT_MARGIN = 75;

    /**
     * 条形码图片的内边距大小。
     */
    /* renamed from: c */
    private static final int PADDING = 20;

    /**
     * 黑色。
     */
    /* renamed from: d */
    private static final int COLOR_BLACK = 0;

    /**
     * 白色。
     */
    /* renamed from: e */
    private static final int COLOR_WHITE = 16777215;

    /* renamed from: a */
    public static byte[] generateBarCodeImage(String str, JSONObject jSONObject, int i) {
        try {
            String trim = str.trim();
            HashMap hashMap = new HashMap(5);
            hashMap.put(EncodeHintType.CHARACTER_SET, "UTF-8");
            hashMap.put(EncodeHintType.ERROR_CORRECTION, ErrorCorrectionLevel.H);
            hashMap.put(EncodeHintType.MARGIN, 0);
            int length = new Code128Writer().encode(trim).length;
            Integer integer = jSONObject.getInteger(JmConst.CELL_WIDTH);
            int intValue = length * Integer.valueOf(integer == null ? 2 : integer.intValue()).intValue();
            Integer integer2 = jSONObject.getInteger("height");
            Integer valueOf = Integer.valueOf(integer2 == null ? i : integer2.intValue());
            Integer integer3 = jSONObject.getInteger("margin");
            Integer valueOf2 = Integer.valueOf(integer3 == null ? 0 : integer3.intValue());
            BitMatrix encode = new MultiFormatWriter().encode(trim, BarcodeFormat.CODE_128, intValue, valueOf.intValue(), hashMap);
            BufferedImage bufferedImage = new BufferedImage(intValue, valueOf.intValue(), 4);
            for (int i2 = 0; i2 < intValue; i2++) {
                for (int i3 = 0; i3 < valueOf.intValue(); i3++) {
                    bufferedImage.setRGB(i2, i3, encode.get(i2, i3) ? 0 : COLOR_WHITE);
                }
            }
            Boolean bool = jSONObject.getBoolean("displayValue");
            if (bool != null && bool.booleanValue()) {
                String string = jSONObject.getString("text");
                if (OkConvertUtils.isNotEmpty(string)) {
                    Integer integer4 = jSONObject.getInteger("textMargin");
                    Integer valueOf3 = Integer.valueOf(integer4 == null ? 0 : integer4.intValue());
                    Integer integer5 = jSONObject.getInteger("fontSize");
                    bufferedImage = addTextToImage(bufferedImage, string, Integer.valueOf(intValue), valueOf, Integer.valueOf(integer5 == null ? 18 : integer5.intValue()).intValue(), valueOf3.intValue(), valueOf2.intValue());
                }
            }
            ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
            ImageIO.write(bufferedImage, "jpg", byteArrayOutputStream);
            byteArrayOutputStream.flush();
            byte[] byteArray = byteArrayOutputStream.toByteArray();
            byteArrayOutputStream.close();
            return byteArray;
        } catch (Exception e) {
            return null;
        }
    }

    /* renamed from: a */
    public static byte[] generateQRCodeOrBarCode(String str, String str2, Integer num, Integer num2) {
        int intValue;
        try {
            String trim = str.trim();
            HashMap hashMap = new HashMap(5);
            hashMap.put(EncodeHintType.CHARACTER_SET, "UTF-8");
            hashMap.put(EncodeHintType.ERROR_CORRECTION, ErrorCorrectionLevel.H);
            hashMap.put(EncodeHintType.MARGIN, 0);
            BitMatrix bitMatrix = null;
            if (str2.equals(CommonConstant.QRCODE)) {
                MultiFormatWriter multiFormatWriter = new MultiFormatWriter();
                if (num.intValue() > num2.intValue()) {
                    intValue = num.intValue();
                } else {
                    intValue = num2.intValue();
                }
                bitMatrix = cropBitMatrix(multiFormatWriter.encode(trim, BarcodeFormat.QR_CODE, intValue, intValue, hashMap));
                num = Integer.valueOf(bitMatrix.getWidth());
                num2 = Integer.valueOf(bitMatrix.getHeight());
            } else if (str2.equals(CommonConstant.BARCODE)) {
                num = Integer.valueOf(new Code128Writer().encode(trim).length);
                int intValue2 = num.intValue() * 1;
                bitMatrix = new MultiFormatWriter().encode(trim, BarcodeFormat.CODE_128, num.intValue(), num2.intValue(), hashMap);
            }
            BufferedImage bufferedImage = new BufferedImage(num.intValue(), num2.intValue(), 4);
            for (int i = 0; i < num.intValue(); i++) {
                for (int i2 = 0; i2 < num2.intValue(); i2++) {
                    bufferedImage.setRGB(i, i2, bitMatrix.get(i, i2) ? 0 : COLOR_WHITE);
                }
            }
            ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
            ImageIO.write(bufferedImage, "jpg", byteArrayOutputStream);
            byteArrayOutputStream.flush();
            byte[] byteArray = byteArrayOutputStream.toByteArray();
            byteArrayOutputStream.close();
            return byteArray;
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    /* renamed from: a */
    public static BufferedImage addTextToImage(BufferedImage bufferedImage, String str, Integer num, Integer num2, int i, int i2, int i3) {
        int intValue = num2.intValue() + (2 * i3) + i2 + i;
        int intValue2 = num.intValue() + (2 * i3);
        BufferedImage bufferedImage2 = new BufferedImage(intValue2, intValue, 1);
        Graphics2D createGraphics = bufferedImage2.createGraphics();
        setGraphics2D(createGraphics);
        drawBackground(createGraphics, Integer.valueOf(intValue2), Integer.valueOf(intValue));
        createGraphics.drawImage(bufferedImage, i3, i3, num.intValue(), num2.intValue(), (ImageObserver) null);
        createGraphics.setColor(new Color(0, 0, 0));
        createGraphics.setFont(new Font("微软雅黑", 0, i));
        createGraphics.drawString(str, (intValue2 - createGraphics.getFontMetrics().stringWidth(str)) / 2, intValue - i3);
        createGraphics.dispose();
        bufferedImage2.flush();
        return bufferedImage2;
    }

    private static void setGraphics2D(Graphics2D g2d) {
        g2d.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        g2d.setRenderingHint(RenderingHints.KEY_STROKE_CONTROL, RenderingHints.VALUE_STROKE_DEFAULT);
        g2d.setStroke(new BasicStroke(1.0f, 1, 0));
    }

    /* renamed from: a */
    private static void drawBackground(Graphics2D graphics2D, Integer num, Integer num2) {
        graphics2D.setColor(new Color(255, 255, 255));
        graphics2D.fillRect(0, 0, num.intValue() + PADDING, num2.intValue() + DEFAULT_MARGIN);
        graphics2D.setColor(new Color(255, 255, 255));
    }

    /* renamed from: a */
    public static BitMatrix cropBitMatrix(BitMatrix bitMatrix) {
        int[] enclosingRectangle = bitMatrix.getEnclosingRectangle();
        int i = enclosingRectangle[2] + 1;
        int i2 = enclosingRectangle[3] + 1;
        BitMatrix bitMatrix2 = new BitMatrix(i, i2);
        bitMatrix2.clear();
        for (int i3 = 0; i3 < i; i3++) {
            for (int i4 = 0; i4 < i2; i4++) {
                try {
                    if (bitMatrix.get(i3 + enclosingRectangle[0], i4 + enclosingRectangle[1])) {
                        bitMatrix2.set(i3, i4);
                    }
                } catch (ArrayIndexOutOfBoundsException e) {
                    e.printStackTrace();
                }
            }
        }
        return bitMatrix2;
    }
}
