package org.jeecg.modules.jmreport.desreport.model;

import org.jeecg.modules.jmreport.common.constant.JmConst;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/model/ReportRow.class */
public class ReportRow {
    private String index;
    private Object content;

    public void setIndex(String index) {
        this.index = index;
    }

    public void setContent(Object content) {
        this.content = content;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof ReportRow)) {
            return false;
        }
        ReportRow reportRow = (ReportRow) o;
        if (!reportRow.canEqual(this)) {
            return false;
        }
        String index = getIndex();
        String index2 = reportRow.getIndex();
        if (index == null) {
            if (index2 != null) {
                return false;
            }
        } else if (!index.equals(index2)) {
            return false;
        }
        Object content = getContent();
        Object content2 = reportRow.getContent();
        return content == null ? content2 == null : content.equals(content2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof ReportRow;
    }

    public int hashCode() {
        String index = getIndex();
        int hashCode = (1 * 59) + (index == null ? 43 : index.hashCode());
        Object content = getContent();
        return (hashCode * 59) + (content == null ? 43 : content.hashCode());
    }

    public String toString() {
        return "ReportRow(index=" + getIndex() + ", content=" + getContent() + JmConst.RIGHT_BRACKET;
    }

    public String getIndex() {
        return this.index;
    }

    public Object getContent() {
        return this.content;
    }

    public ReportRow() {
    }

    public ReportRow(String index, Object content) {
        this.index = index;
        this.content = content;
    }
}
