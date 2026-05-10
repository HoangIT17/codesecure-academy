package com.hoang.lms.entity;

import com.hoang.lms.enums.AnswerLabel;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "answer_options")
@Data
public class AnswerOption {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String optionText;

    @Enumerated(EnumType.STRING)
    private AnswerLabel label;

    private boolean isCorrect;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_id")
    private Question question;
}