package org.jeecg.modules.jmreport.desreport.model;

import org.jeecg.modules.jmreport.common.constant.JmConst;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/model/JmExpBacker.class */
public class JmExpBacker {
    private String askey;

    public void setAskey(String askey) {
        this.askey = askey;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof JmExpBacker)) {
            return false;
        }
        JmExpBacker jmExpBacker = (JmExpBacker) o;
        if (!jmExpBacker.canEqual(this)) {
            return false;
        }
        String askey = getAskey();
        String askey2 = jmExpBacker.getAskey();
        return askey == null ? askey2 == null : askey.equals(askey2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof JmExpBacker;
    }

    public int hashCode() {
        String askey = getAskey();
        return (1 * 59) + (askey == null ? 43 : askey.hashCode());
    }

    public String toString() {
        return "JmExpBacker(askey=" + getAskey() + JmConst.RIGHT_BRACKET;
    }

    public String getAskey() {
        return this.askey;
    }
}
