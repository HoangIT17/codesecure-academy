package com.hoang.lms.mapper;

import com.hoang.lms.dto.response.EnrollmentResponse;
import com.hoang.lms.entity.Enrollment;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface EnrollmentMapper {
    @Mapping(source = "student.id", target = "studentId")
    @Mapping(source = "student.fullName", target = "studentFullName")
    @Mapping(source = "student.email", target = "studentEmail")
    @Mapping(source = "student.username", target = "studentUsername")
    EnrollmentResponse toResponse(Enrollment enrollment);
}
