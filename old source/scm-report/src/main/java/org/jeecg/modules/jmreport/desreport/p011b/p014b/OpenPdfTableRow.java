package org.jeecg.modules.jmreport.desreport.p011b.p014b;

import com.lowagie.text.pdf.PdfPCell;
import java.util.ArrayList;
import java.util.List;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: OpenPdfTableRow.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.b.b.d */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/b/b/d.class */
public class OpenPdfTableRow {

    /* renamed from: a */
    private List<PdfPCell> cellList;

    /* renamed from: b */
    private int height;

    /* renamed from: c */
    private int mergeHeight;

    /* renamed from: d */
    private boolean hasBorder;

    /* renamed from: e */
    private boolean hasTextWrapCell = false;

    /* renamed from: f */
    private Boolean heightExceedsPaper;

    public void setCellList(List<PdfPCell> cellList) {
        this.cellList = cellList;
    }

    public void setHeight(int height) {
        this.height = height;
    }

    public void setMergeHeight(int mergeHeight) {
        this.mergeHeight = mergeHeight;
    }

    public void setHasBorder(boolean hasBorder) {
        this.hasBorder = hasBorder;
    }

    public void setHasTextWarpCell(boolean hasTextWarpCell) {
        this.hasTextWrapCell = hasTextWarpCell;
    }

    public void setIzHeightPaper(Boolean izHeightPaper) {
        this.heightExceedsPaper = izHeightPaper;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof OpenPdfTableRow)) {
            return false;
        }
        OpenPdfTableRow openPdfTableRow = (OpenPdfTableRow) o;
        if (!openPdfTableRow.m585a(this) || getHeight() != openPdfTableRow.getHeight() || getMergeHeight() != openPdfTableRow.getMergeHeight() || m583a() != openPdfTableRow.m583a() || m584b() != openPdfTableRow.m584b()) {
            return false;
        }
        Boolean izHeightPaper = getIzHeightPaper();
        Boolean izHeightPaper2 = openPdfTableRow.getIzHeightPaper();
        if (izHeightPaper == null) {
            if (izHeightPaper2 != null) {
                return false;
            }
        } else if (!izHeightPaper.equals(izHeightPaper2)) {
            return false;
        }
        List<PdfPCell> cellList = getCellList();
        List<PdfPCell> cellList2 = openPdfTableRow.getCellList();
        return cellList == null ? cellList2 == null : cellList.equals(cellList2);
    }

    /* renamed from: a */
    protected boolean m585a(Object obj) {
        return obj instanceof OpenPdfTableRow;
    }

    public int hashCode() {
        int height = (((((((1 * 59) + getHeight()) * 59) + getMergeHeight()) * 59) + (m583a() ? 79 : 97)) * 59) + (m584b() ? 79 : 97);
        Boolean izHeightPaper = getIzHeightPaper();
        int hashCode = (height * 59) + (izHeightPaper == null ? 43 : izHeightPaper.hashCode());
        List<PdfPCell> cellList = getCellList();
        return (hashCode * 59) + (cellList == null ? 43 : cellList.hashCode());
    }

    public String toString() {
        return "OpenPdfTableRow(cellList=" + getCellList() + ", height=" + getHeight() + ", mergeHeight=" + getMergeHeight() + ", hasBorder=" + m583a() + ", hasTextWarpCell=" + m584b() + ", izHeightPaper=" + getIzHeightPaper() + JmConst.RIGHT_BRACKET;
    }

    public List<PdfPCell> getCellList() {
        return this.cellList;
    }

    public int getHeight() {
        return this.height;
    }

    public int getMergeHeight() {
        return this.mergeHeight;
    }

    /* renamed from: a */
    public boolean m583a() {
        return this.hasBorder;
    }

    /* renamed from: b */
    public boolean m584b() {
        return this.hasTextWrapCell;
    }

    public Boolean getIzHeightPaper() {
        return this.heightExceedsPaper;
    }

    public OpenPdfTableRow(List<PdfPCell> list, int i, int i2, boolean z, boolean z2) {
        this.cellList = new ArrayList();
        this.cellList = list;
        this.height = i;
        this.mergeHeight = i2;
        this.hasBorder = z;
        this.heightExceedsPaper = Boolean.valueOf(z2);
    }

    public int getRealRowHeight() {
        if (this.hasTextWrapCell) {
            return this.mergeHeight;
        }
        return this.height;
    }
}
