package com.hoang.lms.mapper;

import com.hoang.lms.dto.request.ClassRoomRequest;
import com.hoang.lms.dto.response.ClassRoomResponse;
import com.hoang.lms.entity.ClassRoom;
import org.mapstruct.*;

import java.util.List;

@Mapper(componentModel = "spring", uses = {ClassScheduleMapper.class})
public interface ClassRoomMapper {

    @Mapping(target = "course", ignore = true)
    @Mapping(target = "teacher", ignore = true)
    @Mapping(target = "schedules", ignore = true)
    @Mapping(target = "enrollments", ignore = true)
    ClassRoom toEntity(ClassRoomRequest request);

    @Mapping(source = "course.id", target = "courseId")
    @Mapping(source = "course.title", target = "courseTitle")
    @Mapping(source = "teacher.id", target = "teacherId")
    @Mapping(source = "teacher.fullName", target = "teacherName")
    // ✅ Expression này của Hoàng rất chuẩn!
    @Mapping(target = "currentStudents", expression = "java(classRoom.getEnrollments() != null ? classRoom.getEnrollments().size() : 0)")
    // ✅ Nhờ có 'uses' ở trên, dòng này sẽ tự động chạy ClassScheduleMapper
    @Mapping(source = "schedules", target = "schedules")
    ClassRoomResponse toResponse(ClassRoom classRoom);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "course", ignore = true)
    @Mapping(target = "teacher", ignore = true)
    @Mapping(target = "schedules", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntityFromRequest(ClassRoomRequest request, @MappingTarget ClassRoom classRoom);


    List<ClassRoomResponse> toResponseList(List<ClassRoom> classRooms);
}

