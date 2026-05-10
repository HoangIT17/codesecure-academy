package com.hoang.lms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "student_exams")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentExam {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Quan hệ với sinh viên
    @Column(name = "student_id")
    private Long studentId;

    // Quan hệ với bài thi gốc
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "exam_id")
    private Exam exam;

    // Mối quan hệ 1-N với bảng vi phạm (Cực kỳ quan trọng)
    @OneToMany(mappedBy = "studentExam", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ExamViolation> violations = new ArrayList<>();

    // --- CÁC TRƯỜNG THÔNG TIN ---

    private Double score = 0.0; // Lưu điểm số, mặc định 0.0

    private String status; // PENDING, IN_PROGRESS, COMPLETED, FAILED_DUE_TO_CHEAT

    private String evidenceImage; // Lưu tên file hoặc URL ảnh chụp bằng chứng

    // --- THÔNG TIN THỜI GIAN ---
    private LocalDateTime startTime;

    private LocalDateTime endTime;

    @Column(name = "submit_time")
    private LocalDateTime submitTime;
}