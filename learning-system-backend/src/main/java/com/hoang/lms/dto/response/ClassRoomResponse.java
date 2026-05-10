package com.hoang.lms.dto.response;

import com.hoang.lms.enums.ClassRoomStatus;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClassRoomResponse {
    private Long id;
    private String name;
    private String description;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer maxStudents;
    private ClassRoomStatus status;
    private LocalDateTime createdAt;

    // --- THÔNG TIN COURSE ---
    private Long courseId;
    private String courseTitle;

    // --- THÔNG TIN TEACHER ---
    private Long teacherId;
    private String teacherName;

    private String meetingUrl;
    private String meetingPassword;

    private Integer currentStudents;

    private List<ClassScheduleResponse> schedules;
}