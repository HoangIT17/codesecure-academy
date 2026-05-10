package com.hoang.lms.service.impl;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.entity.Lesson;
import com.hoang.lms.entity.User;
import com.hoang.lms.entity.UserLessonProgress;
import com.hoang.lms.repository.LessonRepository;
import com.hoang.lms.repository.ProgressRepository;
import com.hoang.lms.repository.UserRepository;
import com.hoang.lms.service.CertificateService;
import com.hoang.lms.service.ProgressService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Transactional
public class ProgressServiceImpl implements ProgressService {

    private final ProgressRepository progressRepository;
    private final LessonRepository lessonRepository;
    private final UserRepository userRepository;
    private final CertificateService certificateService;

    @Override
    @Transactional
    public BaseResponse<String> completeLesson(Long userId, Long lessonId) {
        // 1. Tìm thông tin
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 2. Kiểm tra và lưu tiến độ
        boolean alreadyCompleted = progressRepository.existsByUserIdAndLessonId(userId, lessonId);

        if (!alreadyCompleted) {
            UserLessonProgress progress = UserLessonProgress.builder()
                    .user(user)
                    .lesson(lesson)
                    .isCompleted(true)
                    .completedAt(LocalDateTime.now())
                    .build();
            progressRepository.saveAndFlush(progress);
        }

        // 3. Tính toán tiến độ
        Long courseId = lesson.getCourse().getId();
        long totalLessons = lessonRepository.countByCourseId(courseId);

        // Dùng câu query đếm chuẩn trong Repository
        long completedLessons = progressRepository.countByUserIdAndCourseIdAndIsCompletedTrue(userId, courseId);

        // In ra Console để Hoàng soi lỗi
        System.out.println("---------- DEBUG FOR HOANG ----------");
        System.out.println("User ID: " + userId + " | Course ID: " + courseId);
        System.out.println("Total Lessons in Course: " + totalLessons);
        System.out.println("Completed Lessons Found: " + completedLessons);
        System.out.println("-------------------------------------");

        // 4. So sánh và ký RSA
        if (completedLessons >= totalLessons && totalLessons > 0) {
            try {
                System.out.println(">>> ĐỦ ĐIỀU KIỆN - ĐANG SINH RSA SIGNATURE...");
                String signature = certificateService.generateDigitalSignature(userId, courseId);
                return BaseResponse.success(signature, "Congratulations! Course finished. Your certificate is ready.");
            } catch (Exception e) {
                e.printStackTrace();
                return BaseResponse.error(500, "RSA Signing Error: " + e.getMessage());
            }
        }

        return BaseResponse.success(null, "Lesson marked as completed. Keep going!");
    }
}