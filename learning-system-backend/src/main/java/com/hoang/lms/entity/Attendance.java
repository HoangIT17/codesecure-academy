package com.hoang.lms.entity;

import com.hoang.lms.enums.AttendanceStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;


@Entity @Table(name = "attendances")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Attendance {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id")
    private User student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "schedule_id")
    private ClassSchedule schedule;

    private String note;

    // THÊM 2 DÒNG NÀY:
    private LocalDate attendanceDate; // Ngày điểm danh (mặc định là ngày của buổi học)

    @Column(name = "checked_at")
    private LocalDateTime checkedAt; // Thời gian thực tế lúc giáo viên tích chọn


    @Enumerated(EnumType.STRING)
    @Column(name = "status", length = 20, nullable = false)
    @Builder.Default
    private AttendanceStatus status = AttendanceStatus.PRESENT; // Mặc định là PRESENT
}