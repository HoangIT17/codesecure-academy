package com.hoang.lms.dto.request;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;

@Data
public class ViolationReportRequest {
    @NotBlank(message = "Loại vi phạm không được để trống")
    private String violationType;
}