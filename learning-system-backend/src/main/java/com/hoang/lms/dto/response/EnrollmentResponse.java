package com.hoang.lms.dto.response;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class EnrollmentResponse {
    private Long id;
    private Long studentId;
    private String studentFullName;
    private String studentEmail;
    private String studentUsername;
    private String status;
    private LocalDateTime enrolledAt;
}
