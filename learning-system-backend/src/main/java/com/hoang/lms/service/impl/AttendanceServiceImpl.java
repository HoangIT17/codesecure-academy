package com.hoang.lms.service.impl;

import com.hoang.lms.dto.request.AttendanceBatchRequest;
import com.hoang.lms.dto.request.AttendanceRecordDTO;
import com.hoang.lms.dto.request.WeeklyScheduleDTO;
import com.hoang.lms.dto.response.AttendanceResponseDTO;
import com.hoang.lms.entity.Attendance;
import com.hoang.lms.entity.ClassSchedule;
import com.hoang.lms.entity.User;
import com.hoang.lms.enums.AttendanceStatus; // Import Enum
import com.hoang.lms.mapper.AttendanceMapper;
import com.hoang.lms.repository.AttendanceRepository;
import com.hoang.lms.repository.ClassScheduleRepository;
import com.hoang.lms.repository.UserRepository;
import com.hoang.lms.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import java.util.Comparator;


@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class AttendanceServiceImpl implements AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final ClassScheduleRepository scheduleRepository;
    private final UserRepository userRepository;
    private final AttendanceMapper attendanceMapper;

    @Override
    public void saveOrUpdateAttendance(AttendanceBatchRequest request) {
        ClassSchedule schedule = scheduleRepository.findById(request.getScheduleId())
                .orElseThrow(() -> new RuntimeException("Schedule not found"));

        LocalDateTime now = LocalDateTime.now();

        for (AttendanceRecordDTO record : request.getRecords()) {
            Attendance attendance = attendanceRepository
                    .findByScheduleIdAndStudentIdAndAttendanceDate(
                            request.getScheduleId(),
                            record.getStudentId(),
                            request.getAttendanceDate())
                    .orElseGet(() -> {
                        User student = userRepository.findById(record.getStudentId())
                                .orElseThrow(() -> new RuntimeException("Student not found"));
                        return Attendance.builder()
                                .student(student)
                                .schedule(schedule)
                                .attendanceDate(request.getAttendanceDate())
                                .status(AttendanceStatus.PRESENT) // Mặc định Enum buổi đầu
                                .build();
                    });

            // Cập nhật trạng thái dùng Enum (Jackson tự map từ String sang Enum cho bạn)
            attendance.setStatus(record.getStatus());
            attendance.setNote(record.getNote());
            attendance.setCheckedAt(now);

            attendanceRepository.save(attendance);
        }
        log.info("Batch attendance processed for schedule ID: {}", request.getScheduleId());
    }

    @Override
    public List<AttendanceResponseDTO> getAttendanceHistory(Long scheduleId, LocalDate date) {
        List<AttendanceResponseDTO> history = attendanceRepository.getAttendanceHistoryForUI(scheduleId, date);

        return history;
    }

    @Override
    public List<WeeklyScheduleDTO> getSchedulesByUsername(String username) {
        // 1. Tìm User từ username
        User user = userRepository.findByEmail(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 2. Lấy tất cả lịch dạy của giảng viên này
        List<ClassSchedule> allSchedules = scheduleRepository.findAllByTeacherId(user.getId());

        // 3. Map trực tiếp sang DTO (Không còn actualDate nữa)
        return allSchedules.stream()
                .map(cs -> WeeklyScheduleDTO.builder()
                        .id(cs.getId())
                        .dayOfWeek(cs.getDayOfWeek().name())
                        .className(cs.getClassRoom().getName())
                        .courseName(cs.getCourse().getTitle())
                        .slotName(cs.getSlot().name())
                        .build())
                .sorted(Comparator.comparing(WeeklyScheduleDTO::getDayOfWeek)) // Sắp xếp theo Thứ
                .collect(Collectors.toList());
    }
}


