package com.hoang.lms.dto.response;
import lombok.*;
import java.time.LocalDateTime;


@Data
@Builder
public class ExamResultSummaryResponse {
    private Long resultId;
    private String studentName;
    private String studentCode;
    private Double score;
    private LocalDateTime submitTime;
    private Long durationMinutes; // Tính toán thời gian làm bài
}
