package com.hoang.lms.mapper;

import com.hoang.lms.dto.request.CourseRequest;
import com.hoang.lms.dto.response.CourseResponse;
import com.hoang.lms.entity.Course;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface CourseMapper {

    Course toEntity(CourseRequest request);

    @Mapping(source = "creator.fullName", target = "creatorName")
    @Mapping(target = "totalLessons", expression = "java(course.getLessons() != null ? course.getLessons().size() : 0)")
    CourseResponse toResponse(Course course);

    // Update Entity từ Request (Dùng khi Update)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntityFromRequest(CourseRequest request, @MappingTarget Course course);
}