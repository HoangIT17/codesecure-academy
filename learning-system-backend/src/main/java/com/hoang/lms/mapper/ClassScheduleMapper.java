package com.hoang.lms.mapper;

import com.hoang.lms.dto.response.ClassScheduleResponse;
import com.hoang.lms.dto.response.StudentScheduleResponse; // 🌟 Nhớ import DTO mới
import com.hoang.lms.dto.response.TeacherScheduleResponse;
import com.hoang.lms.entity.ClassSchedule;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ClassScheduleMapper {

    // 1. DÀNH CHO ADMIN (Dữ liệu cơ bản)
    @Mapping(source = "dayOfWeek", target = "dayOfWeek")
    @Mapping(source = "slot", target = "slotName")
    @Mapping(target = "timeRange", expression = "java(entity.getSlot().getTimeRange())")
    ClassScheduleResponse toResponse(ClassSchedule entity);

    // 2. DÀNH CHO TEACHER (Dữ liệu phục vụ giảng dạy)
    @Mapping(source = "id", target = "scheduleId")
    @Mapping(source = "classRoom.id", target = "classId")
    @Mapping(source = "classRoom.name", target = "className")
    @Mapping(source = "classRoom.course.title", target = "courseName")
    @Mapping(source = "dayOfWeek", target = "dayOfWeek")
    @Mapping(source = "slot", target = "slotName")
    @Mapping(target = "timeRange", expression = "java(entity.getSlot().getTimeRange())")
    TeacherScheduleResponse toTeacherResponse(ClassSchedule entity);

    // 3. 🌟 DÀNH CHO STUDENT (Lịch học cá nhân - Flattened Data)
    @Mapping(source = "classRoom.id", target = "classId")
    @Mapping(source = "classRoom.name", target = "className")
    @Mapping(source = "dayOfWeek", target = "dayOfWeek")
    @Mapping(source = "slot", target = "slotName")
    @Mapping(target = "timeRange", expression = "java(entity.getSlot().getTimeRange())")
    @Mapping(source = "classRoom.teacher.fullName", target = "teacherName")
    @Mapping(source = "classRoom.meetingUrl", target = "meetingUrl")
    StudentScheduleResponse toStudentResponse(ClassSchedule entity);

    // 🌟 Hàm map danh sách để dùng trong ServiceImpl cho gọn
    List<StudentScheduleResponse> toStudentResponseList(List<ClassSchedule> entities);
}