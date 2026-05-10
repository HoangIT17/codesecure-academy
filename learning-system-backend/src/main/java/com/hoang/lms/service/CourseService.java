package com.hoang.lms.service;

import com.hoang.lms.dto.request.CourseRequest;
import com.hoang.lms.dto.response.CourseResponse;
import com.hoang.lms.entity.Course;
import com.hoang.lms.enums.CourseStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;

public interface CourseService {
    // Tạo mới
    CourseResponse createCourse(CourseRequest request);

    // Cập nhật
    CourseResponse updateCourse(Long id, CourseRequest request);

    // Xóa
    void deleteCourse(Long id);

    // Lấy chi tiết 1 khóa học
    CourseResponse getCourseById(Long id);

    // Lọc và Sắp xếp (Search, Filter by Status, Price Range, Sort)
    Page<CourseResponse> getAllCourses(
            String keyword,
            CourseStatus status,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Pageable pageable
    );
}