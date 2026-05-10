package com.hoang.lms.service.impl;

import com.hoang.lms.dto.request.LessonRequest;
import com.hoang.lms.dto.response.LessonResponse;
import com.hoang.lms.entity.Course;
import com.hoang.lms.entity.Lesson;
import com.hoang.lms.enums.LessonStatus;
import com.hoang.lms.mapper.LessonMapper;
import com.hoang.lms.repository.CourseRepository;
import com.hoang.lms.repository.LessonRepository;
import com.hoang.lms.service.LessonService;
import com.hoang.lms.specification.LessonSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class LessonServiceImpl implements LessonService {

    private final LessonRepository lessonRepository;
    private final CourseRepository courseRepository;
    private final LessonMapper lessonMapper;

    @Override
    public LessonResponse createForCourse(LessonRequest request, MultipartFile file) {
        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Lesson lesson = lessonMapper.toEntity(request);

        // Nếu có file đính kèm, lưu file và set URL
        if (file != null && !file.isEmpty()) {
            lesson.setAttachmentUrl(handleUploadFile(file));
        }

        lesson.setCourse(course);
        return lessonMapper.toResponse(lessonRepository.save(lesson));
    }

    @Override
    public LessonResponse updateLesson(Long id, LessonRequest request, MultipartFile file) {
        Lesson lesson = lessonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));

        lessonMapper.updateLessonFromRequest(request, lesson);

        // Nếu có file mới, xóa file cũ (tùy chọn) và lưu file mới
        if (file != null && !file.isEmpty()) {
            lesson.setAttachmentUrl(handleUploadFile(file));
        } else if (request.getAttachmentUrl() != null) {
            // Nếu không gửi file mà chỉ gửi URL (dán link drive), vẫn cập nhật link drive
            lesson.setAttachmentUrl(request.getAttachmentUrl());
        }

        if (request.getCourseId() != null && (lesson.getCourse() == null || !request.getCourseId().equals(lesson.getCourse().getId()))) {
            Course course = courseRepository.findById(request.getCourseId())
                    .orElseThrow(() -> new RuntimeException("Course not found"));
            lesson.setCourse(course);
        }

        return lessonMapper.toResponse(lessonRepository.save(lesson));
    }

    // Hàm hỗ trợ lưu file vào thư mục uploads
    private String handleUploadFile(MultipartFile file) {
        try {
            String uploadDir = "uploads/";
            String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            Path uploadPath = Paths.get(uploadDir);

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            return "/uploads/" + fileName;
        } catch (IOException e) {
            throw new RuntimeException("Could not store file. Error: " + e.getMessage());
        }
    }

    @Override
    @Transactional(readOnly = true)
    public List<LessonResponse> getLessonsByCourse(Long courseId, String keyword, LessonStatus status) {
        // Gộp các điều kiện lại: BẮT BUỘC phải theo courseId, còn lại là tùy chọn
        Specification<Lesson> spec = Specification.where(LessonSpecification.hasCourseId(courseId))
                .and(LessonSpecification.hasTitle(keyword))
                .and(LessonSpecification.hasStatus(status));

        // Thêm Sort theo orderIndex
        Sort sort = Sort.by(Sort.Direction.ASC, "orderIndex");

        return lessonRepository.findAll(spec, sort)
                .stream()
                .map(lessonMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public LessonResponse getById(Long id) {
        Lesson lesson = lessonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found with id: " + id));
        return lessonMapper.toResponse(lesson);
    }



    @Override
    public void deleteLesson(Long id) {
        if (!lessonRepository.existsById(id)) {
            throw new RuntimeException("Lesson not found to delete");
        }
        lessonRepository.deleteById(id);
    }
}