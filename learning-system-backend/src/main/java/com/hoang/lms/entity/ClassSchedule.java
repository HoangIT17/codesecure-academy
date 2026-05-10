package com.hoang.lms.entity;

import com.hoang.lms.enums.Slot;
import jakarta.persistence.*;
import lombok.*;
import java.time.DayOfWeek;
import java.time.LocalDateTime;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@Table(name = "class_schedules")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
@EntityListeners(AuditingEntityListener.class)
public class ClassSchedule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // QUAN HỆ N-1: Nhiều lịch học thuộc về 1 Lớp học
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "class_room_id", nullable = false)
    private ClassRoom classRoom;

    @ManyToOne
    @JoinColumn(name = "course_id")
    private Course course;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "teacher_id") // Tên cột trong DB sẽ là teacher_id
    private User teacher;



    // THỨ TRONG TUẦN: Tận dụng luôn Enum DayOfWeek của Java (MONDAY, TUESDAY...)
    @Enumerated(EnumType.STRING)
    @Column(name = "day_of_week", nullable = false)
    private DayOfWeek dayOfWeek;

    @Enumerated(EnumType.STRING)
    @Column(name = "slot_number", nullable = false)
    private Slot slot;

    // THỜI GIAN TẠO (Đồng bộ với ClassRoom)
    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdAt;
}