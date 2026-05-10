package com.hoang.lms.dto.request;

import lombok.Data;

@Data
public class LessonRequestDTO {
    private String title;
    private String content;

    // Link tài liệu/video từ Storage (S3, Firebase...)
    private String attachmentUrl;

    // Để phân biệt loại tài liệu: "VIDEO", "PDF", "SLIDE"
    private String fileType;

    // Logic đóng dấu email theo yêu cầu của Hoàng
    private boolean isWatermarkEnabled;
}