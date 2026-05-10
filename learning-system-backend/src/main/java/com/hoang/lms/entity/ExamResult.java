package com.hoang.lms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;


@Entity @Table(name = "exam_results")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ExamResult {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne @JoinColumn(name = "student_id")
    private User student;

    @ManyToOne @JoinColumn(name = "exam_id")
    private Exam exam;

    private Double score;      // Điểm tổng
    private Integer correctAnswers; // Số câu đúng
    private Integer totalQuestions; // Tổng số câu trong đề

    private LocalDateTime startTime;
    private LocalDateTime submitTime;

    @Column(columnDefinition = "TEXT")
    private String studentAnswers; // Lưu dạng JSON: {"questionId": choiceId, ...}
}
