package com.hoang.lms.dto.response;

import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class ExamDetailResponse {
    private Long id;
    private String title;
    private String description;
    private Double passScore;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private boolean useLockdownBrowser;
    private Long classId;

    // 🌟 Danh sách ID dùng cho Modal Edit của Giáo viên
    private List<Long> questionIds;

    // 🌟 Dùng QuestionResponse (chuyên dùng để trả dữ liệu về)
    private List<QuestionResponse> questions;
}