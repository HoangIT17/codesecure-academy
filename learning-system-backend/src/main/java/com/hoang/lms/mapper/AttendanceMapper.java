package com.hoang.lms.mapper;

import com.hoang.lms.dto.response.AttendanceResponseDTO;
import com.hoang.lms.entity.Attendance;
import com.hoang.lms.repository.AttendanceRepository;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface AttendanceMapper {

    @Mapping(target = "studentName", source = "student.fullName")
    @Mapping(target = "studentId", source = "student.id")
    @Mapping(target = "studentCode", source = "student.studentCode")
    AttendanceResponseDTO toResponse(Attendance entity);

    // Hàm này MapStruct tự động map dựa theo tên Getter trong Projection
    @Mapping(source = "studentId", target = "studentId")
    @Mapping(source = "studentName", target = "studentName")
    AttendanceResponseDTO toResponseFromProjection(AttendanceRepository.AttendanceUIProjection projection);
}