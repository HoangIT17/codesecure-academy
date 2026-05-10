package com.hoang.lms.controller.student;
import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.response.ClassRoomResponse;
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
@RequestMapping("/v1/student/classrooms")
@RequiredArgsConstructor
@Slf4j
public class StudentClassRoomController {

    private final ClassRoomService classRoomService;
    private final UserRepository userRepository;

    @GetMapping("/joined")
    public ResponseEntity<BaseResponse<List<ClassRoomResponse>>> getMyClasses(Authentication authentication) {
        // 1. Lấy email từ Token (Ví dụ: "student@lms.com")
        String email = authentication.getName();

        // 2. Tra cứu ID từ Email trong DB
        Long currentUserId = userRepository.findByEmail(email)
                .map(User::getId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 3. Bây giờ mới truyền ID (kiểu Long) vào Service
        List<ClassRoomResponse> response = classRoomService.getJoinedClasses(currentUserId);

        return ResponseEntity.ok(BaseResponse.success(response, "Class list downloaded successfully!"));
    }
}