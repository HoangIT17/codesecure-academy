package com.hoang.lms.dto.response;

import lombok.*;
import java.util.List;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExamResultDetailResponse {
    private Long id;
    private String studentName;
    private String examTitle;
    private Double score;
    private Integer correctAnswers;
    private Integer totalQuestions;
    private LocalDateTime submitTime;

    // Sử dụng cái class ở dưới làm kiểu dữ liệu cho List
    private List<QuestionResultDTO> details;

    // --- ĐÂY LÀ CÁCH ĐỂ CHUNG VÀO ---
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class QuestionResultDTO {
        private String questionContent;
        private String studentChoice;
        private String correctChoice;
        private boolean isCorrect;
    }
}