package com.hoang.lms.entity;

import com.hoang.lms.enums.LessonStatus;
import com.hoang.lms.enums.LessonType;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "lessons")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
@EntityListeners(AuditingEntityListener.class)
public class Lesson {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String content; // Nội dung văn bản hoặc hướng dẫn

    @Column(name = "video_url")
    private String videoUrl; // URL Video từ Youtube/S3/Cloudinary

    @Column(name = "attachment_url")
    private String attachmentUrl; // Tài liệu đính kèm (PDF, Slide, Bài tập)

    @Column(name = "order_index")
    private Integer orderIndex; // Thứ tự bài học 1, 2, 3...

    @Column(name = "duration")
    private Integer duration; // Thời lượng phút (cho video)

    @Enumerated(EnumType.STRING)
    private LessonType type; // VIDEO, DOCUMENT, QUIZ, ASSIGNMENT

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private LessonStatus status = LessonStatus.DRAFT;

    // --- MỐI QUAN HỆ QUAN TRỌNG ---

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id")
    private Course course;
    /** * Nếu course_id != null: Đây là bài học gốc để BÁN.
     * Chỉ ADMIN mới có quyền chỉnh sửa.
     * Hoàn thành hết đống này mới được ký RSA cấp chứng chỉ.
     */

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "classroom_id")
    private ClassRoom classRoom;
    /** * Nếu classroom_id != null: Đây là tài liệu/bài giảng bổ sung của TEACHER.
     * Chỉ TEACHER của lớp này mới có quyền quản lý.
     */

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}