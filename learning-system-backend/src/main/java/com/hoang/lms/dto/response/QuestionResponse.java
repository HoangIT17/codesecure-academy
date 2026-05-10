package com.hoang.lms.dto.response;

import lombok.Data;
import java.util.List;

@Data
public class QuestionResponse {
    private Long id;
    private String content;
    private String type;
    private Double points;

    private List<AnswerOptionResponse> options;
}