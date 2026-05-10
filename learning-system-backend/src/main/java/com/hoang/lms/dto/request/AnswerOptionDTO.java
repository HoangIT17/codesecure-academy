package com.hoang.lms.dto.request;
import lombok.*;

@Data
public class AnswerOptionDTO {
    private Long id;
    private String optionText;
    private String label;
    private boolean isCorrect;
}
