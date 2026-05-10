package com.hoang.lms.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ViolationCountResponse {
    private Integer currentWarningCount;
    private Boolean isForcedSubmit; // Báo cho FE biết có bị ép nộp bài chưa
}