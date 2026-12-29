package org.jeecg.modules.jmreport.desreport.render.p021b;

import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: DynamicColumn.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.render.b.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/b/a.class */
public class DynamicColumn {

    /* renamed from: a */
    private String name;

    /* renamed from: b */
    private String style;

    public void setName(String name) {
        this.name = name;
    }

    public void setStyle(String style) {
        this.style = style;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof DynamicColumn)) {
            return false;
        }
        DynamicColumn dynamicColumn = (DynamicColumn) o;
        if (!dynamicColumn.m779a(this)) {
            return false;
        }
        String name = getName();
        String name2 = dynamicColumn.getName();
        if (name == null) {
            if (name2 != null) {
                return false;
            }
        } else if (!name.equals(name2)) {
            return false;
        }
        String style = getStyle();
        String style2 = dynamicColumn.getStyle();
        return style == null ? style2 == null : style.equals(style2);
    }

    /* renamed from: a */
    protected boolean m779a(Object obj) {
        return obj instanceof DynamicColumn;
    }

    public int hashCode() {
        String name = getName();
        int hashCode = (1 * 59) + (name == null ? 43 : name.hashCode());
        String style = getStyle();
        return (hashCode * 59) + (style == null ? 43 : style.hashCode());
    }

    public String toString() {
        return "DynamicColumn(name=" + getName() + ", style=" + getStyle() + JmConst.RIGHT_BRACKET;
    }

    public String getName() {
        return this.name;
    }

    public String getStyle() {
        return this.style;
    }
}
