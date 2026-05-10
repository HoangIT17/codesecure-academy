package com.hoang.lms.dto.request;
import lombok.*;

import java.util.List;


@Data
public class QuestionDTO {
    private Long id;
    private String content;
    private String type;
    private Double points;
    private List<AnswerOptionDTO> options;
}
