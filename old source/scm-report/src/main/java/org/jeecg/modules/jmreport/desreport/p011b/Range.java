package org.jeecg.modules.jmreport.desreport.p011b;

import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: Range.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.b.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/b/c.class */
public class Range {

    /* renamed from: a */
    private int startRow;

    /* renamed from: b */
    private int endRow;

    /* renamed from: c */
    private int startCol;

    /* renamed from: d */
    private int endCol;

    public void setSri(int sri) {
        this.startRow = sri;
    }

    public void setEri(int eri) {
        this.endRow = eri;
    }

    public void setSci(int sci) {
        this.startCol = sci;
    }

    public void setEci(int eci) {
        this.endCol = eci;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof Range)) {
            return false;
        }
        Range range = (Range) o;
        return range.m586a(this) && getSri() == range.getSri() && getEri() == range.getEri() && getSci() == range.getSci() && getEci() == range.getEci();
    }

    /* renamed from: a */
    protected boolean m586a(Object obj) {
        return obj instanceof Range;
    }

    public int hashCode() {
        return (((((((1 * 59) + getSri()) * 59) + getEri()) * 59) + getSci()) * 59) + getEci();
    }

    public String toString() {
        return "Range(sri=" + getSri() + ", eri=" + getEri() + ", sci=" + getSci() + ", eci=" + getEci() + JmConst.RIGHT_BRACKET;
    }

    public int getSri() {
        return this.startRow;
    }

    public int getEri() {
        return this.endRow;
    }

    public int getSci() {
        return this.startCol;
    }

    public int getEci() {
        return this.endCol;
    }

    public Range(int i, int i2, int i3, int i4) {
        this.startRow = i;
        this.endRow = i2;
        this.startCol = i3;
        this.endCol = i4;
    }
}
