package org.jeecg.modules.jmreport.desreport.p011b;

import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;

/* compiled from: Layer.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.b.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/b/b.class */
public class Layer {

    /* renamed from: a */
    private int top;

    /* renamed from: b */
    private float left;

    /* renamed from: c */
    private int rowIndex;

    /* renamed from: d */
    private int colIndex;

    /* renamed from: e */
    private boolean leftBorder;

    /* renamed from: f */
    private int width;

    /* renamed from: g */
    private int height;

    /* renamed from: h */
    private int pageNo;

    /* renamed from: i */
    private int colspan;

    /* renamed from: j */
    private int rowspan;

    /* renamed from: k */
    private String virtual;

    /* renamed from: l */
    private boolean success;

    public void setTop(int top) {
        this.top = top;
    }

    public void setLeft(float left) {
        this.left = left;
    }

    public void setRowIndex(int rowIndex) {
        this.rowIndex = rowIndex;
    }

    public void setColIndex(int colIndex) {
        this.colIndex = colIndex;
    }

    public void setLeftBorder(boolean leftBorder) {
        this.leftBorder = leftBorder;
    }

    public void setWidth(int width) {
        this.width = width;
    }

    public void setHeight(int height) {
        this.height = height;
    }

    public void setPageNo(int pageNo) {
        this.pageNo = pageNo;
    }

    public void setColspan(int colspan) {
        this.colspan = colspan;
    }

    public void setRowspan(int rowspan) {
        this.rowspan = rowspan;
    }

    public void setVirtual(String virtual) {
        this.virtual = virtual;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof Layer)) {
            return false;
        }
        Layer layer = (Layer) o;
        if (!layer.m510a(this) || getTop() != layer.getTop() || Float.compare(getLeft(), layer.getLeft()) != 0 || getRowIndex() != layer.getRowIndex() || getColIndex() != layer.getColIndex() || m508b() != layer.m508b() || getWidth() != layer.getWidth() || getHeight() != layer.getHeight() || getPageNo() != layer.getPageNo() || getColspan() != layer.getColspan() || getRowspan() != layer.getRowspan() || m509c() != layer.m509c()) {
            return false;
        }
        String virtual = getVirtual();
        String virtual2 = layer.getVirtual();
        return virtual == null ? virtual2 == null : virtual.equals(virtual2);
    }

    /* renamed from: a */
    protected boolean m510a(Object obj) {
        return obj instanceof Layer;
    }

    public int hashCode() {
        int top = (((((((((((((((((((((1 * 59) + getTop()) * 59) + Float.floatToIntBits(getLeft())) * 59) + getRowIndex()) * 59) + getColIndex()) * 59) + (m508b() ? 79 : 97)) * 59) + getWidth()) * 59) + getHeight()) * 59) + getPageNo()) * 59) + getColspan()) * 59) + getRowspan()) * 59) + (m509c() ? 79 : 97);
        String virtual = getVirtual();
        return (top * 59) + (virtual == null ? 43 : virtual.hashCode());
    }

    public String toString() {
        return "Layer(top=" + getTop() + ", left=" + getLeft() + ", rowIndex=" + getRowIndex() + ", colIndex=" + getColIndex() + ", leftBorder=" + m508b() + ", width=" + getWidth() + ", height=" + getHeight() + ", pageNo=" + getPageNo() + ", colspan=" + getColspan() + ", rowspan=" + getRowspan() + ", virtual=" + getVirtual() + ", success=" + m509c() + JmConst.RIGHT_BRACKET;
    }

    public int getTop() {
        return this.top;
    }

    public float getLeft() {
        return this.left;
    }

    public int getRowIndex() {
        return this.rowIndex;
    }

    public int getColIndex() {
        return this.colIndex;
    }

    /* renamed from: b */
    public boolean m508b() {
        return this.leftBorder;
    }

    public int getWidth() {
        return this.width;
    }

    public int getHeight() {
        return this.height;
    }

    public int getPageNo() {
        return this.pageNo;
    }

    public int getColspan() {
        return this.colspan;
    }

    public int getRowspan() {
        return this.rowspan;
    }

    public String getVirtual() {
        return this.virtual;
    }

    /* renamed from: c */
    public boolean m509c() {
        return this.success;
    }

    public Layer(int i, int i2, int i3, int i4) {
        this.width = i;
        this.height = i2;
        this.rowspan = i3;
        this.colspan = i4;
        this.success = false;
    }

    /* renamed from: a */
    public void m505a(float f, int i, int i2, int i3, int i4) {
        this.top = i;
        this.left = f;
        this.rowIndex = i2;
        this.colIndex = i3;
        this.pageNo = i4;
    }

    public Layer() {
        this.rowIndex = 0;
        this.colIndex = 0;
        this.success = false;
    }

    /* renamed from: a */
    public boolean m506a(int i, int i2, String str) {
        if (this.rowIndex == 0 && this.colIndex == 0 && OkConvertUtils.isNotEmpty(this.virtual) && this.virtual.equals(str)) {
            return false;
        }
        if (this.rowIndex == 0 && this.colIndex == 0) {
            return true;
        }
        return i >= this.rowIndex && i2 <= this.colIndex;
    }

    /* renamed from: a */
    public void m507a() {
        this.pageNo++;
        this.top = 0;
    }
}
