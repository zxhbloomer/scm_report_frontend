package org.jeecg.modules.drag.config.common;

import com.fasterxml.jackson.annotation.JsonIgnore;
import java.io.Serializable;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/common/Result.class */
public class Result<T> implements Serializable {
    private static final long serialVersionUID = 1;
    private boolean success;
    private String message;
    private Integer code;
    private T result;
    private long timestamp;

    @JsonIgnore
    private String onlTable;

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public void setCode(Integer code) {
        this.code = code;
    }

    public void setResult(T result) {
        this.result = result;
    }

    public void setTimestamp(long timestamp) {
        this.timestamp = timestamp;
    }

    @JsonIgnore
    public void setOnlTable(String onlTable) {
        this.onlTable = onlTable;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof Result)) {
            return false;
        }
        Result result = (Result) o;
        if (!result.canEqual(this) || isSuccess() != result.isSuccess() || getTimestamp() != result.getTimestamp()) {
            return false;
        }
        Integer code = getCode();
        Integer code2 = result.getCode();
        if (code == null) {
            if (code2 != null) {
                return false;
            }
        } else if (!code.equals(code2)) {
            return false;
        }
        String message = getMessage();
        String message2 = result.getMessage();
        if (message == null) {
            if (message2 != null) {
                return false;
            }
        } else if (!message.equals(message2)) {
            return false;
        }
        T result2 = getResult();
        Object result3 = result.getResult();
        if (result2 == null) {
            if (result3 != null) {
                return false;
            }
        } else if (!result2.equals(result3)) {
            return false;
        }
        String onlTable = getOnlTable();
        String onlTable2 = result.getOnlTable();
        return onlTable == null ? onlTable2 == null : onlTable.equals(onlTable2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof Result;
    }

    public int hashCode() {
        int i = (1 * 59) + (isSuccess() ? 79 : 97);
        long timestamp = getTimestamp();
        int i2 = (i * 59) + ((int) ((timestamp >>> 32) ^ timestamp));
        Integer code = getCode();
        int hashCode = (i2 * 59) + (code == null ? 43 : code.hashCode());
        String message = getMessage();
        int hashCode2 = (hashCode * 59) + (message == null ? 43 : message.hashCode());
        T result = getResult();
        int hashCode3 = (hashCode2 * 59) + (result == null ? 43 : result.hashCode());
        String onlTable = getOnlTable();
        return (hashCode3 * 59) + (onlTable == null ? 43 : onlTable.hashCode());
    }

    public String toString() {
        return "Result(success=" + isSuccess() + ", message=" + getMessage() + ", code=" + getCode() + ", result=" + getResult() + ", timestamp=" + getTimestamp() + ", onlTable=" + getOnlTable() + ")";
    }

    public boolean isSuccess() {
        return this.success;
    }

    public String getMessage() {
        return this.message;
    }

    public Integer getCode() {
        return this.code;
    }

    public T getResult() {
        return this.result;
    }

    public long getTimestamp() {
        return this.timestamp;
    }

    public Result() {
        this.success = true;
        this.message = OnlDragConstant.f114v;
        this.code = 0;
        this.timestamp = System.currentTimeMillis();
    }

    public Result(Integer code, String message) {
        this.success = true;
        this.message = OnlDragConstant.f114v;
        this.code = 0;
        this.timestamp = System.currentTimeMillis();
        this.code = code;
        this.message = message;
    }

    public Result<T> success(String message) {
        this.message = message;
        this.code = CommonConstant.f10e;
        this.success = true;
        return this;
    }

    /* renamed from: ok */
    public static <T> Result<T> m157ok() {
        Result<T> result = new Result<>();
        result.setSuccess(true);
        result.setCode(CommonConstant.f10e);
        return result;
    }

    /* renamed from: ok */
    public static Result<String> m158ok(String msg) {
        Result<String> result = new Result<>();
        result.setSuccess(true);
        result.setCode(CommonConstant.f10e);
        result.setResult(msg); // 这里不再报错
        result.setMessage(msg);
        return result;
    }

    /* renamed from: ok */
    public static <T> Result<T> m159ok(T data) {
        Result<T> result = new Result<>();
        result.setSuccess(true);
        result.setCode(CommonConstant.f10e);
        result.setResult(data);
        return result;
    }

    /* renamed from: OK */
    public static <T> Result<T> m160OK() {
        Result<T> result = new Result<>();
        result.setSuccess(true);
        result.setCode(CommonConstant.f10e);
        return result;
    }

    /* renamed from: OK */
    public static Result<String> m161OK(String msg) {
        Result<String> result = new Result<>();
        result.setSuccess(true);
        result.setCode(CommonConstant.f10e);
        result.setMessage(msg);
        result.setResult(msg); // 此时 T 是 String，类型匹配
        return result;
    }

    /* renamed from: OK */
    public static <T> Result<T> m162OK(T data) {
        Result<T> result = new Result<>();
        result.setSuccess(true);
        result.setCode(CommonConstant.f10e);
        result.setResult(data);
        return result;
    }

    /* renamed from: OK */
    public static <T> Result<T> m163OK(String msg, T data) {
        Result<T> result = new Result<>();
        result.setSuccess(true);
        result.setCode(CommonConstant.f10e);
        result.setMessage(msg);
        result.setResult(data);
        return result;
    }

    public static <T> Result<T> error(String msg, T data) {
        Result<T> result = new Result<>();
        result.setSuccess(false);
        result.setCode(CommonConstant.f8c);
        result.setMessage(msg);
        result.setResult(data);
        return result;
    }

    public static <T> Result<T> error(String msg) {
        return error(CommonConstant.f8c.intValue(), msg);
    }

    public static <T> Result<T> error(int code, String msg) {
        Result<T> result = new Result<>();
        result.setCode(Integer.valueOf(code));
        result.setMessage(msg);
        result.setSuccess(false);
        return result;
    }

    public Result<T> error500(String message) {
        this.message = message;
        this.code = CommonConstant.f8c;
        this.success = false;
        return this;
    }

    public static <T> Result<T> noauth(String msg) {
        return error(CommonConstant.f11f.intValue(), msg);
    }

    public String getOnlTable() {
        return this.onlTable;
    }
}
