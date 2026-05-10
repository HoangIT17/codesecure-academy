package com.hoang.lms.dto.request;

import com.hoang.lms.enums.ClassRoomStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClassRoomRequest {
    @NotBlank(message = "Class name is required")
    private String name;

    private String description;

    @NotNull(message = "Start date is required")
    private LocalDate startDate;

    @NotNull(message = "End date is required")
    private LocalDate endDate;

    private Integer maxStudents;

    private ClassRoomStatus status;

    @NotNull(message = "Course ID is required")
    private Long courseId;

    @NotNull(message = "Teacher ID is required")
    private Long teacherId;

    @NotBlank(message = "Meeting URL is required")
    private String meetingUrl;

    private String meetingPassword;

    @NotEmpty(message = "Class must have at least one schedule slot")
    private List<ClassScheduleRequest> schedules;
}