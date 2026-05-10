package com.hoang.lms.controller.student;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.response.StudentScheduleResponse;
import com.hoang.lms.entity.User;
import com.hoang.lms.repository.UserRepository;
import com.hoang.lms.service.ClassRoomService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/v1/student/schedules")
@RequiredArgsConstructor
@Slf4j
public class StudentScheduleController {

    private final ClassRoomService classRoomService;
    private final UserRepository userRepository;

    /**
     * API: Lấy thời khóa biểu cá nhân của Student
     * Lấy toàn bộ các buổi học từ tất cả các lớp mà Student đã tham gia
     */
    @GetMapping("/my-schedule")
    public ResponseEntity<BaseResponse<List<StudentScheduleResponse>>> getMySchedule(Authentication authentication) {
        log.info("Student đang truy vấn lịch học cá nhân");

        // 1. Lấy email từ Token (Tránh lỗi NumberFormatException)
        String email = authentication.getName();

        // 2. Tìm ID người dùng từ Email
        Long currentUserId = userRepository.findByEmail(email)
                .map(User::getId)
                .orElseThrow(() -> new RuntimeException("User information with email address not found: " + email));

        // 3. Gọi Service để lấy danh sách lịch học đã được flatten (làm phẳng)
        List<StudentScheduleResponse> schedule = classRoomService.getStudentSchedule(currentUserId);

        return ResponseEntity.ok(
                BaseResponse.success(schedule, "Downloaded your personal study schedule successfully!")
        );
    }
}