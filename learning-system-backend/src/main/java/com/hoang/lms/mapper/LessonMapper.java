package com.hoang.lms.mapper;

import com.hoang.lms.dto.request.LessonRequest;
import com.hoang.lms.dto.response.LessonResponse;
import com.hoang.lms.entity.Lesson;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface LessonMapper {

    @Mapping(target = "course", ignore = true)
    Lesson toEntity(LessonRequest request);

    // Map từ Entity sang Response (Dùng cho Detail/List)
    @Mapping(source = "course.id", target = "courseId")
    @Mapping(source = "course.title", target = "courseTitle")
    LessonResponse toResponse(Lesson entity);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    @Mapping(target = "course", ignore = true)
    void updateLessonFromRequest(LessonRequest request, @MappingTarget Lesson lesson);
}