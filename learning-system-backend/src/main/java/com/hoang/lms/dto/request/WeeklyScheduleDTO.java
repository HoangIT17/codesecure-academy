package com.hoang.lms.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class WeeklyScheduleDTO {
    private Long id;
    private String dayOfWeek;  // MONDAY, TUESDAY...
    private String actualDate; // 2026-04-13
    private String className;
    private String courseName;
    private String slotName;   // SLOT_1, SLOT_2...
}
