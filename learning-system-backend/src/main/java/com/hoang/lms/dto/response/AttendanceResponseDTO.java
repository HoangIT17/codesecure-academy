package com.hoang.lms.dto.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.hoang.lms.enums.AttendanceStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AttendanceResponseDTO {
    private Long id;
    private Long studentId;
    private String studentName;
    private String studentCode;
    private String note;
    private AttendanceStatus status;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime checkedAt;

    // 🌟 ĐÃ FIX: Thêm String note vào để khớp chuẩn 100% với câu JPQL
    public AttendanceResponseDTO(Long studentId, String studentName, String studentCode, AttendanceStatus status, String note) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.studentCode = studentCode;
        this.status = (status != null) ? status : AttendanceStatus.PRESENT;
        this.note = note; // Hứng note từ Database bỏ vào đây
        // Các trường khác như id, checkedAt sẽ mặc định là null
    }
}