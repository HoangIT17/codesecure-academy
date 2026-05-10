package com.hoang.lms.service;

import com.hoang.lms.dto.request.LessonRequest;
import com.hoang.lms.dto.response.LessonResponse;
import com.hoang.lms.enums.LessonStatus;
import org.springframework.web.multipart.MultipartFile; // ⬅️ Nhớ import cái này

import java.util.List;

public interface LessonService {

    LessonResponse createForCourse(LessonRequest request, MultipartFile file);

    LessonResponse updateLesson(Long id, LessonRequest request, MultipartFile file);

    List<LessonResponse> getLessonsByCourse(Long courseId, String keyword, LessonStatus status);

    LessonResponse getById(Long id);

    void deleteLesson(Long id);
}