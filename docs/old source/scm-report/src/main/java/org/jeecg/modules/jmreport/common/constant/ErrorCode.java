package org.jeecg.modules.jmreport.common.constant;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/constant/ErrorCode.class */
public enum ErrorCode {
    OK(100, "操作成功"),
    FAIL(101, "操作失败"),
    ALERT(102, "alert"),
    ERROR(5000, "error");


    /* renamed from: e */
    private int code;

    /* renamed from: f */
    private String message;

    ErrorCode(int code, String message) {
        this.code = code;
        this.message = message;
    }

//    /* renamed from: a */
//    public static ErrorCode m67a(int i) {
//        for (ErrorCode errorCode : values()) {
//            if (errorCode.getCode() == i) {
//                return errorCode;
//            }
//        }
//        return ERROR;
//    }

//    /* renamed from: b */
//    public static ErrorCode m68b(String str) {
//        for (ErrorCode errorCode : values()) {
//            if (errorCode.getMessage().equals(str)) {
//                return errorCode;
//            }
//        }
//        return ERROR;
//    }

    public int getCode() {
        return this.code;
    }

    public String getMessage() {
        return this.message;
    }
}
