package com.hoang.lms.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExamResponse {
    private Long id;
    private String title;
    private String description;
    private Double passScore;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private boolean useLockdownBrowser;

    // 🌟 Chỉ cần ID lớp và tổng số câu hỏi để hiển thị ngoài bảng
    private Long classId;
    private Integer totalQuestions;
}