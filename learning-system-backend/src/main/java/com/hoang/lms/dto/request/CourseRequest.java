package com.hoang.lms.dto.request;

import com.hoang.lms.enums.CourseStatus;
import lombok.*;
import org.springframework.web.multipart.MultipartFile; // Nhớ import cái này
import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CourseRequest {
    private String title;
    private String description;
    private BigDecimal price;
    private CourseStatus status;

    private MultipartFile thumbnailFile;
    private String thumbnailUrl;
}