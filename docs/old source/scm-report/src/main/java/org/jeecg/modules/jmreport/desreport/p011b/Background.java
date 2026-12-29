package org.jeecg.modules.jmreport.desreport.p011b;

import com.alibaba.fastjson2.JSONObject;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* compiled from: Background.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.b.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/b/a.class */
public class Background {

    /* renamed from: a */
    private String path;

    /* renamed from: b */
    private Integer width;

    /* renamed from: c */
    private Integer height;

    /* renamed from: d */
    private boolean isBackend;

    /* renamed from: e */
    private String repeat;

    public void setPath(String path) {
        this.path = path;
    }

    public void setWidth(Integer width) {
        this.width = width;
    }

    public void setHeight(Integer height) {
        this.height = height;
    }

    public void setBackend(boolean isBackend) {
        this.isBackend = isBackend;
    }

    public void setRepeat(String repeat) {
        this.repeat = repeat;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof Background)) {
            return false;
        }
        Background background = (Background) o;
        if (!background.m503a(this) || m502a() != background.m502a()) {
            return false;
        }
        Integer width = getWidth();
        Integer width2 = background.getWidth();
        if (width == null) {
            if (width2 != null) {
                return false;
            }
        } else if (!width.equals(width2)) {
            return false;
        }
        Integer height = getHeight();
        Integer height2 = background.getHeight();
        if (height == null) {
            if (height2 != null) {
                return false;
            }
        } else if (!height.equals(height2)) {
            return false;
        }
        String path = getPath();
        String path2 = background.getPath();
        if (path == null) {
            if (path2 != null) {
                return false;
            }
        } else if (!path.equals(path2)) {
            return false;
        }
        String repeat = getRepeat();
        String repeat2 = background.getRepeat();
        return repeat == null ? repeat2 == null : repeat.equals(repeat2);
    }

    /* renamed from: a */
    protected boolean m503a(Object obj) {
        return obj instanceof Background;
    }

    public int hashCode() {
        int i = (1 * 59) + (m502a() ? 79 : 97);
        Integer width = getWidth();
        int hashCode = (i * 59) + (width == null ? 43 : width.hashCode());
        Integer height = getHeight();
        int hashCode2 = (hashCode * 59) + (height == null ? 43 : height.hashCode());
        String path = getPath();
        int hashCode3 = (hashCode2 * 59) + (path == null ? 43 : path.hashCode());
        String repeat = getRepeat();
        return (hashCode3 * 59) + (repeat == null ? 43 : repeat.hashCode());
    }

    public String toString() {
        return "Background(path=" + getPath() + ", width=" + getWidth() + ", height=" + getHeight() + ", isBackend=" + m502a() + ", repeat=" + getRepeat() + JmConst.RIGHT_BRACKET;
    }

    public String getPath() {
        return this.path;
    }

    public Integer getWidth() {
        return this.width;
    }

    public Integer getHeight() {
        return this.height;
    }

    /* renamed from: a */
    public boolean m502a() {
        return this.isBackend;
    }

    public String getRepeat() {
        return this.repeat;
    }

    public Background() {
    }

    public Background(JSONObject jSONObject) {
        this.path = jSONObject.getString("path");
        this.width = jSONObject.getInteger(JmConst.CELL_WIDTH);
        this.height = jSONObject.getInteger("height");
        this.repeat = jSONObject.getString("repeat");
        this.isBackend = false;
    }

    public Background(JSONObject jSONObject, boolean z) {
        this(jSONObject);
        this.isBackend = z;
    }
}
