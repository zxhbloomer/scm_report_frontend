package org.jeecg.modules.jmreport.common.expetion;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/expetion/JimuReportException.class */
public class JimuReportException extends RuntimeException {

    /* renamed from: a */
    private static final long serialVersionUID = 1;

    /* renamed from: b */
    private int errorCode;

    public JimuReportException(String message) {
        super(message);
        this.errorCode = 1001;
    }

    public JimuReportException(int exceptionCode, String message) {
        super(message);
        this.errorCode = exceptionCode;
    }

    public JimuReportException(Throwable cause) {
        super(cause);
    }

    public JimuReportException(String message, Throwable cause) {
        super(message, cause);
    }

    public int getExceptionCode() {
        return this.errorCode;
    }

    public void setExceptionCode(int exceptionCode) {
        this.errorCode = exceptionCode;
    }
}
