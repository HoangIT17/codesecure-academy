package com.hoang.lms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "exams")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Exam {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description; // 🌟 Cần thêm để khớp với DTO

    private LocalDateTime startTime;
    private LocalDateTime endTime;

    private Double passScore; // 🌟 Cần thêm để lưu con số 6.5 (BTEC)

    private boolean useLockdownBrowser;

    // 🌟 THAY ĐỔI 1: Từ 'Long classId' sang 'Classroom classroom'
    // Việc này giúp fix lỗi Cannot resolve method 'setClassroom'
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "class_id")
    private ClassRoom classroom;

    // 🌟 THAY ĐỔI 2: Dùng @ManyToMany thay vì @OneToMany
    // Vì một Câu hỏi có thể nằm trong nhiều Đề thi khác nhau (Ngân hàng câu hỏi)
    @ManyToMany
    @JoinTable(
            name = "exam_questions", // Bảng trung gian
            joinColumns = @JoinColumn(name = "exam_id"),
            inverseJoinColumns = @JoinColumn(name = "question_id")
    )
    private List<Question> questions;


    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}