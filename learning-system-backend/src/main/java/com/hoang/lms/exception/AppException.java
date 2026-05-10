package com.hoang.lms.exception;

import lombok.Getter;

@Getter
public class AppException extends RuntimeException {
    private final ErrorCode errorCode;

    public AppException(ErrorCode errorCode) {
        super(errorCode.getMessage());
        this.errorCode = errorCode;
    }

    public AppException(ErrorCode errorCode, String customMessage) {
        super(customMessage);
        this.errorCode = errorCode;
    }


    public AppException(String message) {
        super(message);
        // Ta vẫn gắn nó vào ErrorCode mặc định là RESOURCE_NOT_FOUND để lấy status 404
        this.errorCode = ErrorCode.RESOURCE_NOT_FOUND;
    }
}