package com.hoang.lms.dto.request;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class AttendanceBatchRequest {

    // 1. Phải khớp chữ "scheduleId" từ React gửi lên
    private Long scheduleId;

    // 2. Định dạng ngày tháng CỰC KỲ QUAN TRỌNG (React đang gửi "2026-04-13")
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate date;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate attendanceDate; // Phải viết đúng chữ a thường, D hoa

    private List<AttendanceRecordDTO> records; // Phải viết đúng chữ records
}