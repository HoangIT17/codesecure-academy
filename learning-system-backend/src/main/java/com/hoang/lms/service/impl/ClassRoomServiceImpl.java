package com.hoang.lms.service.impl;

import com.hoang.lms.dto.request.ClassRoomRequest;
import com.hoang.lms.dto.request.ClassScheduleRequest;
import com.hoang.lms.dto.response.*;
import com.hoang.lms.entity.*;
import com.hoang.lms.enums.ClassRoomStatus;
import com.hoang.lms.enums.EnrollmentStatus;
import com.hoang.lms.mapper.ClassRoomMapper;
import com.hoang.lms.mapper.ClassScheduleMapper;
import com.hoang.lms.mapper.EnrollmentMapper;
import com.hoang.lms.repository.*;
import com.hoang.lms.service.ClassRoomService;
import com.hoang.lms.specification.ClassRoomSpecification;
import com.hoang.lms.specification.EnrollmentSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class ClassRoomServiceImpl implements ClassRoomService {

    private final ClassRoomRepository classRoomRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;
    private final ClassRoomMapper classRoomMapper;
    private final ClassScheduleRepository classScheduleRepository;
    private final EnrollmentRepository enrollmentRepository;

    private final EnrollmentMapper enrollmentMapper;
    private final ClassScheduleMapper classScheduleMapper;

    // Student
    @Override
    public List<ClassRoomResponse> getJoinedClasses(Long studentId) {
        log.info("Querying for classes Student ID: {}", studentId);

        // 1. Gọi hàm @Query vừa tạo
        List<ClassRoom> entities = classRoomRepository.findJoinedClasses(studentId);

        // 2. Map sang Response (Dùng hàm toResponseList mà mình đã thêm ở Mapper trước đó)
        return classRoomMapper.toResponseList(entities);
    }

    @Override
    public List<StudentScheduleResponse> getStudentSchedule(Long studentId) {
        log.info("LMS_LOG: Compiling class schedules for Student ID: {}", studentId);

        // 1. Gọi Repo lấy danh sách buổi học thông qua JOIN FETCH (Đã viết ở bước trước)
        List<ClassSchedule> schedules = classScheduleRepository.findSchedulesByStudentId(studentId);

        // 2. Dùng MapStruct để biến List Entity thành List Response trong 1 dòng nhạc
        return classScheduleMapper.toStudentResponseList(schedules);
    }


    @Override
    @Transactional(readOnly = true)
    public Page<ClassRoomResponse> getAllClassRooms(int page, int size, String keyword, String status) {
        // Sắp xếp lớp học mới tạo lên đầu
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());

        // Sử dụng Specification để Search và Filter Status lớp học
        Specification<ClassRoom> spec = Specification.where(ClassRoomSpecification.hasKeyword(keyword))
                .and(ClassRoomSpecification.hasStatus(status));

        return classRoomRepository.findAll(spec, pageable)
                .map(classRoomMapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public ClassRoomResponse getClassRoomById(Long id) {
        return classRoomRepository.findById(id)
                .map(classRoomMapper::toResponse)
                .orElseThrow(() -> new RuntimeException("CLASS NOT FOUND"));
    }

    @Override
    public ClassRoomResponse createClassRoom(ClassRoomRequest request) {
        // 1. Map thông tin cơ bản
        ClassRoom classRoom = classRoomMapper.toEntity(request);

        // 2. Tìm Course & Teacher
        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new RuntimeException("COURSE NOT FOUND"));
        User teacher = userRepository.findById(request.getTeacherId())
                .orElseThrow(() -> new RuntimeException("TEACHER NOT FOUND"));

        classRoom.setCourse(course);
        classRoom.setTeacher(teacher);

        // 3. Xử lý Lịch học (Schedules)
        if (request.getSchedules() != null && !request.getSchedules().isEmpty()) {
            List<ClassSchedule> schedules = request.getSchedules().stream().map(sReq -> {

                java.time.DayOfWeek day = sReq.getDayOfWeek();
                com.hoang.lms.enums.Slot slot = sReq.getSlot();

                // 3. Check conflict (Phần này Hoàng làm rất tốt)
                if (classScheduleRepository.existsConflict(teacher.getId(), day, slot)) {
                    throw new RuntimeException("The lecturer has a scheduled on " + day + " time slot " + slot.getTimeRange());
                }

                // 4. Build Entity ClassSchedule
                // CHỖ NÀY PHẢI CÓ TEACHER THÌ DB MỚI KHÔNG BỊ NULL NÈ HOÀNG!
                return ClassSchedule.builder()
                        .classRoom(classRoom)
                        .teacher(teacher) // 🌟 DÒNG QUYẾT ĐỊNH: Gán ông thầy vào buổi học
                        .course(course)  // 🌟 THÊM LUÔN: Để sau này truy vấn theo môn cho dễ
                        .dayOfWeek(day)
                        .slot(slot)
                        .build();
            }).collect(Collectors.toList());

            classRoom.setSchedules(schedules);
        }

        // Lưu ClassRoom và các Schedule liên quan (Cascade)
        return classRoomMapper.toResponse(classRoomRepository.save(classRoom));
    }

    @Override
    public ClassRoomResponse updateClassRoom(Long id, ClassRoomRequest request) {
        // 1. Tìm lớp cũ
        ClassRoom classRoom = classRoomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("CLASS NOT FOUND"));

        // 2. Map các thông tin cơ bản từ Request (Status, Dates, Name...)
        classRoomMapper.updateEntityFromRequest(request, classRoom);

        // 3. Cập nhật Course & Teacher nếu có thay đổi ID
        if (!classRoom.getCourse().getId().equals(request.getCourseId())) {
            Course course = courseRepository.findById(request.getCourseId())
                    .orElseThrow(() -> new RuntimeException("COURSE NOT FOUND"));
            classRoom.setCourse(course);
        }

        if (!classRoom.getTeacher().getId().equals(request.getTeacherId())) {
            User teacher = userRepository.findById(request.getTeacherId())
                    .orElseThrow(() -> new RuntimeException("TEACHER NOT FOUND"));
            classRoom.setTeacher(teacher);
        }

        // 4. Xử lý lại Lịch học
        if (request.getSchedules() != null) {
            // ✅ Xóa lịch cũ (Nhờ orphanRemoval = true nên sẽ tự xóa trong DB khi save)
            classRoom.getSchedules().clear();

            for (var sReq : request.getSchedules()) {
                java.time.DayOfWeek day = sReq.getDayOfWeek();
                com.hoang.lms.enums.Slot slot = sReq.getSlot();

                // ✅ CHECK CONFLICT (Né ID lớp hiện tại ra để có thể lưu lại lịch cũ của chính mình)
                if (classScheduleRepository.existsConflictExcludingSelf(
                        classRoom.getTeacher().getId(),
                        day,
                        slot,
                        id)) {
                    throw new RuntimeException("TEACHER IS BUSY ON " + day + " AT " + slot.getTimeRange());
                }

                classRoom.getSchedules().add(ClassSchedule.builder()
                        .classRoom(classRoom)
                        .dayOfWeek(day)
                        .slot(slot)
                        .build());
            }
        }

        return classRoomMapper.toResponse(classRoomRepository.save(classRoom));
    }

    @Override
    @Transactional
    public void deleteClassRoom(Long id) {
        ClassRoom classRoom = classRoomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("CLASS NOT FOUND"));


        if (classRoom.getStudents() != null && !classRoom.getStudents().isEmpty()) {
            throw new RuntimeException("CANNOT DELETE: CLASS HAS ENROLLED STUDENTS!");
        }

        classRoomRepository.delete(classRoom);
    }

    @Override
    public void addStudentToClass(Long classId, Long studentId) {
        ClassRoom classRoom = classRoomRepository.findById(classId)
                .orElseThrow(() -> new RuntimeException("CLASS NOT FOUND"));

        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("STUDENT NOT FOUND"));

        if (enrollmentRepository.existsByClassRoomIdAndStudentId(classId, studentId)) {
            throw new RuntimeException("STUDENT IS ALREADY IN THIS CLASS");
        }

        if (classRoom.getEnrollments().size() >= classRoom.getMaxStudents()) {
            throw new RuntimeException("CLASS IS FULL");
        }

        Enrollment enrollment = Enrollment.builder()
                .student(student)
                .classRoom(classRoom)
                .course(classRoom.getCourse())
                .status(EnrollmentStatus.ACTIVE)
                .enrolledAt(LocalDateTime.now())
                .build();

        enrollmentRepository.save(enrollment);
    }

    @Override
    public void removeStudentFromClass(Long classId, Long studentId) {
        Enrollment enrollment = enrollmentRepository.findByClassRoomIdAndStudentId(classId, studentId)
                .orElseThrow(() -> new RuntimeException("STUDENT ENROLLMENT NOT FOUND"));

        enrollmentRepository.delete(enrollment);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<EnrollmentResponse> getStudentsInClass(Long classId, String keyword, String status, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("enrolledAt").descending());

        Specification<Enrollment> spec = Specification.where(EnrollmentSpecification.hasClassId(classId))
                .and(EnrollmentSpecification.hasKeyword(keyword))
                .and(EnrollmentSpecification.hasStatus(status));

        return enrollmentRepository.findAll(spec, pageable)
                .map(enrollmentMapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TeacherScheduleResponse> getSchedulesForTeacher(Long teacherId) {
        // 1. Lấy dữ liệu (Đã dùng FETCH JOIN ở Repos để tránh N+1)
        List<ClassSchedule> schedules = classScheduleRepository.findAllByTeacherId(teacherId);

        // 2. Trả về list rỗng nếu không có lịch (Tránh NullPointerException)
        if (schedules == null) return Collections.emptyList();

        // 3. Stream: Sắp xếp -> Map sang DTO -> Trả về
        return schedules.stream()
                .sorted(Comparator.comparing(ClassSchedule::getDayOfWeek)
                        .thenComparing(ClassSchedule::getSlot))
                .map(classScheduleMapper::toTeacherResponse)
                .collect(Collectors.toList());
    }
}