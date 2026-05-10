package com.hoang.lms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "exam_violations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExamViolation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Loại vi phạm (VD: "Chuyển tab", "Rời khỏi màn hình", "Copy/Paste")
    @Column(name = "violation_type", nullable = false, length = 100)
    private String violationType;

    // Thời gian ghi nhận vi phạm (bằng chứng thép)
    @Column(name = "violation_time", nullable = false)
    private LocalDateTime violationTime;

    // Khóa ngoại liên kết tới bài thi của học sinh
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_exam_id", nullable = false)
    private StudentExam studentExam;
}