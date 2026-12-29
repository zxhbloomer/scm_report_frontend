package org.jeecg.modules.drag.exception;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/exception/OnlDragException.class */
public class OnlDragException extends RuntimeException {
    private static final long serialVersionUID = 1;
    private int exceptionCode;

    public OnlDragException(String message) {
        super(message);
    }

    public OnlDragException(int exceptionCode, String message) {
        super(message);
        this.exceptionCode = exceptionCode;
    }

    public OnlDragException(Throwable cause) {
        super(cause);
    }

    public OnlDragException(String message, Throwable cause) {
        super(message, cause);
    }

    public int getExceptionCode() {
        return this.exceptionCode;
    }

    public void setExceptionCode(int exceptionCode) {
        this.exceptionCode = exceptionCode;
    }
}
