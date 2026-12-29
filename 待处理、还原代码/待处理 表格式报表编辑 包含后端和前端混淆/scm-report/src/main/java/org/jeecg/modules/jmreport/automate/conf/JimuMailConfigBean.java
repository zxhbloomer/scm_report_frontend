package org.jeecg.modules.jmreport.automate.conf;

import java.io.Serializable;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@ConfigurationProperties(JimuMailConfigBean.MAIL_CONFIG_PREFIX)
@Component("jimuMailConfigBean")
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/conf/JimuMailConfigBean.class */
public class JimuMailConfigBean implements Serializable {

    /* renamed from: a */
    public static final String MAIL_CONFIG_PREFIX = "jeecg.jmreport.mail";

    /* renamed from: b */
    private static final long serialVersionUID = 2818668721910899116L;

    /* renamed from: c */
    private Boolean enabled;

    /* renamed from: d */
    private String sender;

    /* renamed from: e */
    private String username;

    /* renamed from: f */
    private String password;

    /* renamed from: g */
    private String host;

    public void setEnabled(Boolean enabled) {
        this.enabled = enabled;
    }

    public void setSender(String sender) {
        this.sender = sender;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public void setHost(String host) {
        this.host = host;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof JimuMailConfigBean)) {
            return false;
        }
        JimuMailConfigBean jimuMailConfigBean = (JimuMailConfigBean) o;
        if (!jimuMailConfigBean.isMailConfigBeanClass(this)) {
            return false;
        }
        Boolean enabled = getEnabled();
        Boolean enabled2 = jimuMailConfigBean.getEnabled();
        if (enabled == null) {
            if (enabled2 != null) {
                return false;
            }
        } else if (!enabled.equals(enabled2)) {
            return false;
        }
        String sender = getSender();
        String sender2 = jimuMailConfigBean.getSender();
        if (sender == null) {
            if (sender2 != null) {
                return false;
            }
        } else if (!sender.equals(sender2)) {
            return false;
        }
        String username = getUsername();
        String username2 = jimuMailConfigBean.getUsername();
        if (username == null) {
            if (username2 != null) {
                return false;
            }
        } else if (!username.equals(username2)) {
            return false;
        }
        String password = getPassword();
        String password2 = jimuMailConfigBean.getPassword();
        if (password == null) {
            if (password2 != null) {
                return false;
            }
        } else if (!password.equals(password2)) {
            return false;
        }
        String host = getHost();
        String host2 = jimuMailConfigBean.getHost();
        return host == null ? host2 == null : host.equals(host2);
    }

    /* renamed from: a */
    protected boolean isMailConfigBeanClass(Object obj) {
        return obj instanceof JimuMailConfigBean;
    }

    public int hashCode() {
        Boolean enabled = getEnabled();
        int hashCode = (1 * 59) + (enabled == null ? 43 : enabled.hashCode());
        String sender = getSender();
        int hashCode2 = (hashCode * 59) + (sender == null ? 43 : sender.hashCode());
        String username = getUsername();
        int hashCode3 = (hashCode2 * 59) + (username == null ? 43 : username.hashCode());
        String password = getPassword();
        int hashCode4 = (hashCode3 * 59) + (password == null ? 43 : password.hashCode());
        String host = getHost();
        return (hashCode4 * 59) + (host == null ? 43 : host.hashCode());
    }

    public String toString() {
        return "JimuMailConfigBean(enabled=" + getEnabled() + ", sender=" + getSender() + ", username=" + getUsername() + ", password=" + getPassword() + ", host=" + getHost() + JmConst.RIGHT_BRACKET;
    }

    public Boolean getEnabled() {
        return this.enabled;
    }

    public String getSender() {
        return this.sender;
    }

    public String getUsername() {
        return this.username;
    }

    public String getPassword() {
        return this.password;
    }

    public String getHost() {
        return this.host;
    }
}
