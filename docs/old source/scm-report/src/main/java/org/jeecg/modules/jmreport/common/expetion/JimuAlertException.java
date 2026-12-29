package org.jeecg.modules.jmreport.common.expetion;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/expetion/JimuAlertException.class */
public class JimuAlertException extends JimuOpenException {

    /* renamed from: a */
    private static final long serialVersionUID = 4908906410210213271L;

    public JimuAlertException() {
    }

    public JimuAlertException(String msg) {
        super(msg);
    }

    public JimuAlertException(int code, String msg) {
        super(code, msg);
    }

    public JimuAlertException(int code, String msg, Throwable cause) {
        super(code, msg, cause);
    }
}
