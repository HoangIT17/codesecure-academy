package com.hoang.lms.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public enum ErrorCode {
    // --- AUTH ---
    INVALID_CREDENTIALS(401, "Invalid username or password", HttpStatus.UNAUTHORIZED),
    UNAUTHORIZED(401, "Unauthorized", HttpStatus.UNAUTHORIZED),
    FORBIDDEN(403, "Access denied", HttpStatus.FORBIDDEN),
    TOKEN_INVALID(401, "Token is invalid or expired", HttpStatus.UNAUTHORIZED),
    TOKEN_BLACKLISTED(401, "Token has been revoked", HttpStatus.UNAUTHORIZED),
    WRONG_PASSWORD(400, "Wrong password", HttpStatus.BAD_REQUEST),
    FIRST_LOGIN_REQUIRED(403, "You must change your password before continuing", HttpStatus.FORBIDDEN),
    FIRST_LOGIN_ALREADY_COMPLETED(400, "Your account has already completed the first login", HttpStatus.BAD_REQUEST),

    // --- USER ---
    USER_NOT_FOUND(404, "User not found", HttpStatus.NOT_FOUND),
    EMAIL_ALREADY_EXISTS(409, "Email already exists", HttpStatus.CONFLICT),
    USER_BANNED(403, "Your account has been banned", HttpStatus.FORBIDDEN),
    USER_INACTIVE(403, "Your account is inactive", HttpStatus.FORBIDDEN),

    // --- COURSE ---
    COURSE_NOT_FOUND(404, "Course not found", HttpStatus.NOT_FOUND),
    COURSE_ALREADY_EXISTS(409, "Course title already exists", HttpStatus.CONFLICT),
    COURSE_INACTIVE(403, "This course is currently not available", HttpStatus.FORBIDDEN),

    // --- CLASSROOM (MỚI THÊM) ---
    CLASS_NOT_FOUND(404, "Classroom not found", HttpStatus.NOT_FOUND),
    CLASS_ALREADY_FULL(400, "Classroom has reached its maximum capacity", HttpStatus.BAD_REQUEST),

    // --- LESSON ---
    PAYMENT_NOT_FOUND(404, "Payment transaction not found", HttpStatus.NOT_FOUND),
    LESSON_NOT_FOUND(404, "Lesson not found", HttpStatus.NOT_FOUND),
    RESOURCE_NOT_FOUND(404, "Resource not found", HttpStatus.NOT_FOUND), // Kết thúc danh sách bằng dấu ;
    // --- CHAT & MESSAGE (DỰ PHÒNG) ---
    MESSAGE_NOT_FOUND(404, "Message not found", HttpStatus.NOT_FOUND),
    CHAT_ACCESS_DENIED(403, "You are not a member of this class chat", HttpStatus.FORBIDDEN),

    // --- COMMON ---
    VALIDATION_FAILED(400, "Validation failed", HttpStatus.BAD_REQUEST),
    INTERNAL_SERVER_ERROR(500, "Internal server error", HttpStatus.INTERNAL_SERVER_ERROR),
    ACCESS_DENIED(403, "You do not have permission to perform this action", HttpStatus.FORBIDDEN);


    private final int code;
    private final String message;
    private final HttpStatus httpStatus;

    ErrorCode(int code, String message, HttpStatus httpStatus) {
        this.code = code;
        this.message = message;
        this.httpStatus = httpStatus;
    }
}