package com.hoang.lms.entity;

import com.hoang.lms.enums.ClassRoomStatus;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity @Table(name = "class_rooms")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
@EntityListeners(AuditingEntityListener.class)
public class ClassRoom {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String description;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "max_students")
    private Integer maxStudents;

    @Enumerated(EnumType.STRING)
    private ClassRoomStatus status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id")
    private Course course; // Học theo nội dung của Course nào

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "teacher_id")
    private User teacher; // Giảng viên trực tiếp đứng lớp

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdAt;

    // THÊM 2 CỘT NÀY CHO HỌC ONLINE:
    @Column(name = "meeting_url")
    private String meetingUrl; // Link Zoom hoặc Google Meet

    @Column(name = "meeting_password")
    private String meetingPassword; // Passcode để vào phòng

    // 1. LIÊN KẾT TỚI BẢNG ENROLLMENT (Danh sách học viên của lớp)
    @OneToMany(mappedBy = "classRoom", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Enrollment> enrollments;

    // 2. LIÊN KẾT TỚI BẢNG SCHEDULE (Danh sách lịch học của lớp)
    @OneToMany(mappedBy = "classRoom", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ClassSchedule> schedules;

    @ManyToMany
    @JoinTable(
            name = "classroom_students", // Tên bảng trung gian trong DB
            joinColumns = @JoinColumn(name = "classroom_id"),
            inverseJoinColumns = @JoinColumn(name = "student_id")
    )
    private List<User> students = new ArrayList<>(); // Khởi tạo mảng rỗng để tránh NullPointer
}