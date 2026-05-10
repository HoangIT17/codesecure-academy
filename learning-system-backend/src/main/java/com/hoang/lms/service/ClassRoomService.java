package com.hoang.lms.service;

import com.hoang.lms.dto.request.ClassRoomRequest;
import com.hoang.lms.dto.response.*;
import org.springframework.data.domain.Page;

import java.util.List;

public interface ClassRoomService {
    Page<ClassRoomResponse> getAllClassRooms(int page, int size, String keyword, String status);
    ClassRoomResponse getClassRoomById(Long id);
    ClassRoomResponse createClassRoom(ClassRoomRequest request);
    ClassRoomResponse updateClassRoom(Long id, ClassRoomRequest request);
    void deleteClassRoom(Long id);
    void addStudentToClass(Long classId, Long studentId);
    void removeStudentFromClass(Long classId, Long studentId);
    Page<EnrollmentResponse> getStudentsInClass(Long classId, String keyword, String status, int page, int size);

    // Teacher
    List<TeacherScheduleResponse> getSchedulesForTeacher(Long teacherId);

    //Student
    List<ClassRoomResponse> getJoinedClasses(Long studentId);
    List<StudentScheduleResponse> getStudentSchedule(Long studentId);

}