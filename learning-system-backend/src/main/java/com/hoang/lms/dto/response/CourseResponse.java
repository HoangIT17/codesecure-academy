package com.hoang.lms.dto.response;

import com.hoang.lms.enums.CourseStatus;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CourseResponse {
    private Long id;
    private String title;
    private String description;
    private String thumbnail;
    private BigDecimal price;
    private CourseStatus status;
    private String creatorName;
    private int totalLessons;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}