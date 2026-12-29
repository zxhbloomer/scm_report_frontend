package org.jeecg.modules.jmreport.common.expetion;

import org.jeecg.modules.jmreport.common.constant.ErrorCode;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/expetion/JimuOpenException.class */
public class JimuOpenException extends RuntimeException {

    /* renamed from: a */
    private static final long serialVersionUID = 3655050728585279326L;

    /* renamed from: b */
    private int errorCode;

    public JimuOpenException() {
        this.errorCode = ErrorCode.ERROR.getCode();
    }

    public JimuOpenException(String msg) {
        super(msg);
        this.errorCode = ErrorCode.ERROR.getCode();
    }

    public JimuOpenException(int code, String msg) {
        super(msg);
        this.errorCode = ErrorCode.ERROR.getCode();
        this.errorCode = code;
    }

    public JimuOpenException(int code, String msg, Throwable cause) {
        super(msg, cause);
        this.errorCode = ErrorCode.ERROR.getCode();
        this.errorCode = code;
    }

    public int getCode() {
        return this.errorCode;
    }

    public void setCode(int code) {
        this.errorCode = code;
    }
}
