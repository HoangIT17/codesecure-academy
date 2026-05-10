package com.hoang.lms.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.DayOfWeek;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TeacherScheduleResponse {
    private Long scheduleId;
    private Long classId;
    private String className;
    private String courseName;
    private DayOfWeek dayOfWeek;
    private String slotName;
    private String timeRange;
}