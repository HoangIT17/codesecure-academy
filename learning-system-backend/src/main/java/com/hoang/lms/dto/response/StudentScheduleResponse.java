package com.hoang.lms.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentScheduleResponse {
    private Long classId;
    private String className;
    private String dayOfWeek;
    private String slotName;
    private String timeRange;
    private String teacherName;
    private String meetingUrl;
}