package org.jeecg.modules.jmreport.common.interceptor;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.jeecg.modules.jmreport.common.constant.ErrorCode;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuAlertException;
import org.jeecg.modules.jmreport.common.expetion.JimuDbConnectException;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.expetion.JimuSqlInjectionException;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

@RestControllerAdvice
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/interceptor/JimuGlobalExceptionHandler.class */
public class JimuGlobalExceptionHandler {
    private static final Logger log = LoggerFactory.getLogger(JimuGlobalExceptionHandler.class);

    @ExceptionHandler({JimuReportException.class})
    public Result<?> handleJimuReportException(JimuReportException e) {
        log.error(e.getMessage(), e);
        return Result.error(e.getMessage());
    }

    @ExceptionHandler({JimuDbConnectException.class})
    public Result<?> handleJimuDbConnectException(JimuDbConnectException e) {
        log.error("数据库连接失败： {}", e.getMessage());
        return Result.error(e.getMessage());
    }

    @ExceptionHandler({JimuSqlInjectionException.class})
    public Result<?> handleJimuSqlInjectionException(JimuSqlInjectionException e) {
        log.error("SQL执行失败，存在注入风险： {}", e.getMessage());
        return Result.error(e.getMessage());
    }

    @ExceptionHandler({JimuAlertException.class})
    public static Result openException(Exception ex, HttpServletRequest request, HttpServletResponse response) {
        response.setContentType("application/json; charset=utf-8");
        Result resolveException = resolveException(ex, request.getRequestURI());
        response.setStatus(resolveException.getCode().intValue());
        return resolveException;
    }

    @ExceptionHandler({MaxUploadSizeExceededException.class})
    public static Result fileSizeException(MaxUploadSizeExceededException ex, HttpServletRequest request, HttpServletResponse response) {
        response.setContentType("application/json; charset=utf-8");
        return Result.error("上传文件过大，请确保文件小于配置的大小限制！");
    }

    private static Result resolveException(Exception ex, String path) {
        ErrorCode errorCode = ErrorCode.ERROR;
        int value = HttpStatus.INTERNAL_SERVER_ERROR.value();
        ex.getMessage();
        ex.getClass().getSuperclass().getName();
        if (ex.getClass().getName().contains(JmConst.JI_MU_ALERT_EXCEPTION)) {
            value = HttpStatus.OK.value();
            errorCode = ErrorCode.ALERT;
        }
        return buildBody(ex, errorCode, path, value);
    }

    private static Result buildBody(Exception exception, ErrorCode resultCode, String path, int httpStatus) {
        String message = exception.getMessage();
        if (resultCode == null) {
            resultCode = ErrorCode.ERROR;
        }
        Result<Object> error = Result.error(resultCode.getCode(), message);
        log.error("==> 错误:{} exception: {}", error, exception);
        return error;
    }
}
