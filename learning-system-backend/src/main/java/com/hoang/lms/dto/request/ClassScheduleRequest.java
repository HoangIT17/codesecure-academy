package com.hoang.lms.dto.request;

import com.hoang.lms.enums.Slot;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.DayOfWeek;

@Data
public class ClassScheduleRequest {

    @NotNull(message = "Day of week is required")
    private DayOfWeek dayOfWeek;

    @NotNull(message = "Slot is required")
    private Slot slot;

}