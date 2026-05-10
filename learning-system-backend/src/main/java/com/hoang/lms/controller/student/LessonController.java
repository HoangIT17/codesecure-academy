package com.hoang.lms.controller.student;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.service.ProgressService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController("studentLessonController")
@RequestMapping("/v1/student/lessons")
@RequiredArgsConstructor
public class LessonController {

    private final ProgressService progressService;

    /**
     * API dành cho Student bấm "Hoàn thành bài học"
     * Trả về:
     * - Nếu chưa xong khóa: Data = null, Message cổ vũ.
     * - Nếu xong bài cuối: Data = Chuỗi RSA Signature, Message chúc mừng.
     */
    @PostMapping("/{lessonId}/complete")
    public ResponseEntity<BaseResponse<String>> completeLesson(
            @PathVariable Long lessonId,
            @RequestParam Long userId) {

        // Gọi Service xử lý logic Progress + RSA tự động
        BaseResponse<String> result = progressService.completeLesson(userId, lessonId);

        return ResponseEntity.ok(result);
    }
}