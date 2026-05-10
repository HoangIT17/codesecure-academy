package com.hoang.lms.controller.admin;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.request.CertificateVerifyRequest;
import com.hoang.lms.dto.request.LessonRequest;
import com.hoang.lms.dto.response.LessonResponse;
import com.hoang.lms.entity.UserLessonProgress;
import com.hoang.lms.enums.LessonStatus;
import com.hoang.lms.repository.LessonRepository;
import com.hoang.lms.repository.ProgressRepository;
import com.hoang.lms.repository.UserRepository;
import com.hoang.lms.service.CertificateService;
import com.hoang.lms.service.LessonService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.security.PublicKey;
import java.time.LocalDateTime;
import java.util.List;

@RestController("adminLessonController")
@RequestMapping("/v1/lessons")
@RequiredArgsConstructor
public class LessonController {

    private final LessonService lessonService;
    private final ProgressRepository progressRepository;
    private final UserRepository userRepository;
    private final LessonRepository lessonRepository;
    private final PublicKey systemPublicKey;
    private final CertificateService certificateService;

    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<BaseResponse<LessonResponse>> createLesson(
            @Valid @ModelAttribute LessonRequest request,
            @RequestParam(value = "file", required = false) MultipartFile file) {

        LessonResponse data = lessonService.createForCourse(request, file);
        return ResponseEntity.ok(BaseResponse.success(data, "Lesson created successfully"));
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<BaseResponse<List<LessonResponse>>> getLessons(
            @PathVariable Long courseId,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) LessonStatus status) {

        List<LessonResponse> data = lessonService.getLessonsByCourse(courseId, keyword, status);
        return ResponseEntity.ok(BaseResponse.success(data, "Fetched lessons with filter"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BaseResponse<LessonResponse>> getLessonById(@PathVariable Long id) {
        LessonResponse data = lessonService.getById(id);
        return ResponseEntity.ok(BaseResponse.success(data, "Fetched lesson detail successfully"));
    }

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BaseResponse<LessonResponse>> updateLesson(
            @PathVariable Long id,
            @Valid @ModelAttribute LessonRequest request, 
            @RequestParam(value = "file", required = false) MultipartFile file) {

        LessonResponse data = lessonService.updateLesson(id, request, file);
        return ResponseEntity.ok(BaseResponse.success(data, "Lesson updated successfully"));
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<BaseResponse<Void>> deleteLesson(@PathVariable Long id) {
        lessonService.deleteLesson(id);
        return ResponseEntity.ok(BaseResponse.success(null, "Lesson deleted successfully"));
    }

    @PostMapping("/{id}/complete")
    public ResponseEntity<BaseResponse<Void>> markAsComplete(@PathVariable Long id, @RequestParam Long userId) {
        // Logic: Tạo progress mới cho user
        UserLessonProgress progress = UserLessonProgress.builder()
                .user(userRepository.findById(userId)
                        .orElseThrow(() -> new RuntimeException("User not found")))
                .lesson(lessonRepository.findById(id)
                        .orElseThrow(() -> new RuntimeException("Lesson not found")))
                .isCompleted(true)
                .completedAt(LocalDateTime.now())
                .build();

        progressRepository.save(progress);

        return ResponseEntity.ok(BaseResponse.success(null, "Congratulations! You have completed this lesson."));
    }

    @PostMapping("/verify-certificate")
    public ResponseEntity<BaseResponse<Boolean>> verify(@RequestBody CertificateVerifyRequest request) {
        try {
            String payload = "USER:" + request.getUserId() + "|COURSE:" + request.getCourseId();

            boolean isValid = certificateService.verifyCertificate(
                    payload,
                    request.getSignature(),
                    systemPublicKey
            );

            return ResponseEntity.ok(BaseResponse.success(isValid, "Verification completed"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(BaseResponse.error(400, "Verify failed: " + e.getMessage()));
        }
    }
}