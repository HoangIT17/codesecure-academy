package com.hoang.lms.dto.request;

import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class ExamConfigDTO {
    private String title;
    private String description; // Nên có để mô tả đề thi cho SV thấy
    private LocalDateTime startTime;
    private LocalDateTime endTime;

    // 🌟 1. Để tên này cho khớp với JSON hoặc dùng @JsonProperty
    private boolean useLockdownBrowser;

    // 🌟 2. Đổi thành List<Long> để khớp với mảng ID [11, 12...] từ Postman
    private List<Long> questionIds;

    private Double passScore; // Đừng quên con số 6.5 huyền thoại của BTEC nhé!
}