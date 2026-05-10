package com.hoang.lms.dto.request;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class LessonRequest {

    @NotBlank(message = "Title cannot be blank")
    private String title;

    private String content;

    private String videoUrl;

    private String attachmentUrl;

    @NotNull(message = "Order index is required")
    @Min(value = 1, message = "Order index must be at least 1")
    private Integer orderIndex;

    @Min(value = 0, message = "Duration cannot be negative")
    private Integer duration;

    private com.hoang.lms.enums.LessonStatus status;

    private com.hoang.lms.enums.LessonType type;

    @NotNull(message = "Course ID is required")
    private Long courseId;

    private Boolean isPreview = false;
}