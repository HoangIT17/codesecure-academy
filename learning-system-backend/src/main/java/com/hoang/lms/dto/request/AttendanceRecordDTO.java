package com.hoang.lms.dto.request;

import com.hoang.lms.enums.AttendanceStatus;
import lombok.Data;

@Data
public class AttendanceRecordDTO {
    private Long studentId;
    private String studentName;
    private String studentCode; // Đảm bảo trường này ĐÃ tồn tại
    private AttendanceStatus status; // Đã đổi từ String sang Enum
    private String note;
}
