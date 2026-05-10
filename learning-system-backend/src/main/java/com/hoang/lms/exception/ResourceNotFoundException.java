package com.hoang.lms.exception;

import lombok.Getter;

@Getter
public class ResourceNotFoundException extends AppException {

    // 🌟 Constructor này giúp bạn truyền được message tùy ý ("Exam not found", "Class not found"...)
    public ResourceNotFoundException(String message) {
        // Ta truyền message này lên cho AppException xử lý
        super(message);
    }

    // 🌟 (Tùy chọn) Constructor mặc định nếu không muốn truyền message
    public ResourceNotFoundException() {
        super(ErrorCode.RESOURCE_NOT_FOUND);
    }
}