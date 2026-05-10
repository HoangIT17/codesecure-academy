package com.hoang.lms.repository;

import com.hoang.lms.entity.UserLessonProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProgressRepository extends JpaRepository<UserLessonProgress, Long> {

    // Kiểm tra xem User đã hoàn thành bài học này chưa
    boolean existsByUserIdAndLessonId(Long userId, Long lessonId);

    // Đếm số bài đã hoàn thành trong 1 khóa học
    @Query("SELECT COUNT(p) FROM UserLessonProgress p " +
            "WHERE p.user.id = :userId " +
            "AND p.lesson.course.id = :courseId " +
            "AND p.isCompleted = true")
    long countByUserIdAndCourseIdAndIsCompletedTrue(Long userId, Long courseId);
}