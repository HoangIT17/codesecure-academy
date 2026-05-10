package com.hoang.lms.repository;

import com.hoang.lms.entity.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LessonRepository extends JpaRepository<Lesson, Long>, JpaSpecificationExecutor<Lesson> {
    // Lấy tất cả bài học của Course để tính tổng số bài cần hoàn thành

    // Đếm tổng số bài học trong một Course
    long countByCourseId(Long courseId);
}
