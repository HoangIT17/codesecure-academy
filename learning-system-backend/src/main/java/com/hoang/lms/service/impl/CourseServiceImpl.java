package com.hoang.lms.service.impl;

import com.hoang.lms.dto.request.CourseRequest;
import com.hoang.lms.dto.response.CourseResponse;
import com.hoang.lms.entity.Course;
import com.hoang.lms.entity.User;
import com.hoang.lms.enums.CourseStatus;
import com.hoang.lms.exception.AppException;
import com.hoang.lms.exception.ErrorCode;
import com.hoang.lms.mapper.CourseMapper;
import com.hoang.lms.repository.CourseRepository;
import com.hoang.lms.repository.UserRepository;
import com.hoang.lms.service.CourseService;
import com.hoang.lms.specification.CourseSpecification;
import com.hoang.lms.utils.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class CourseServiceImpl implements CourseService {
    private final CourseRepository courseRepository;
    private final CourseMapper courseMapper;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public CourseResponse createCourse(CourseRequest request) {
        Course course = courseMapper.toEntity(request);

        Long currentUserId = SecurityUtil.getCurrentUserId();

        User creator = userRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));
        course.setCreator(creator);


        if (request.getThumbnailFile() != null && !request.getThumbnailFile().isEmpty()) {

        }
        else if (request.getThumbnailUrl() != null && !request.getThumbnailUrl().isEmpty()) {
            course.setThumbnail(request.getThumbnailUrl());
        }

        return courseMapper.toResponse(courseRepository.save(course));
    }

    @Override
    public Page<CourseResponse> getAllCourses(String keyword, CourseStatus status,
                                              BigDecimal minPrice, BigDecimal maxPrice, Pageable pageable) {

        // Khởi tạo Specification trống
        Specification<Course> spec = Specification.where(null);

        // 1. Search theo title (nếu có keyword)
        if (keyword != null && !keyword.isEmpty()) {
            spec = spec.and(CourseSpecification.hasTitle(keyword));
        }

        // 2. Filter theo status (nếu Admin chọn lọc)
        if (status != null) {
            spec = spec.and(CourseSpecification.hasStatus(status));
        }

        // 3. Filter theo khoảng giá (nếu có)
        if (minPrice != null || maxPrice != null) {
            spec = spec.and(CourseSpecification.hasPriceBetween(minPrice, maxPrice));
        }

        // Thực hiện truy vấn kèm Phân trang và Mapping qua DTO bằng MapStruct
        return courseRepository.findAll(spec, pageable)
                .map(courseMapper::toResponse);
    }

    @Override
    @Transactional
    public CourseResponse updateCourse(Long id, CourseRequest request) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.COURSE_NOT_FOUND));

        courseMapper.updateEntityFromRequest(request, course);

        if (request.getThumbnailFile() != null && !request.getThumbnailFile().isEmpty()) {
        } else if (request.getThumbnailUrl() != null && !request.getThumbnailUrl().isEmpty()) {
            course.setThumbnail(request.getThumbnailUrl());
        }

        return courseMapper.toResponse(courseRepository.save(course));
    }

    @Override
    @Transactional
    public void deleteCourse(Long id) {
        if (!courseRepository.existsById(id)) {
            throw new AppException(ErrorCode.COURSE_NOT_FOUND);
        }
        courseRepository.deleteById(id);
    }

    @Override
    public CourseResponse getCourseById(Long id) {
        return courseRepository.findById(id)
                .map(courseMapper::toResponse)
                .orElseThrow(() -> new RuntimeException("Course not found"));
    }
}
