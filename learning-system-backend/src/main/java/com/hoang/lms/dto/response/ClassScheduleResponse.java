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
public class ClassScheduleResponse {
    private String dayOfWeek;
    private String slotName;    // SLOT_1
    private String timeRange;   // 07:30 - 09:30
}