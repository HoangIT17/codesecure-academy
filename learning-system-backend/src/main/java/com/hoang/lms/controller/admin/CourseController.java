package com.hoang.lms.controller.admin;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.request.CourseRequest;
import com.hoang.lms.dto.response.CourseResponse;
import com.hoang.lms.enums.CourseStatus;
import com.hoang.lms.service.CourseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.io.InputStream;
import java.nio.file.Path;
import java.nio.file.Paths;

@RestController
@RequestMapping("/v1/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    @GetMapping
    public ResponseEntity<BaseResponse<Page<CourseResponse>>> getAllCourses(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) CourseStatus status,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String direction
    ) {
        Sort sort = direction.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<CourseResponse> courses = courseService.getAllCourses(keyword, status, minPrice, maxPrice, pageable);
        return ResponseEntity.ok(BaseResponse.success(courses, "Courses retrieved successfully"));
    }

    // 2. GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<BaseResponse<CourseResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(BaseResponse.success(courseService.getCourseById(id), "Course detail retrieved"));
    }

    // 3. CREATE COURSE
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<CourseResponse>> create(
            @Valid @ModelAttribute CourseRequest request
    ) {
        return ResponseEntity.ok(BaseResponse.success(courseService.createCourse(request), "Course created successfully"));
    }

    // 4. UPDATE COURSE
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<CourseResponse>> update(
            @PathVariable Long id,
            @Valid @ModelAttribute CourseRequest request
    ) {
        return ResponseEntity.ok(BaseResponse.success(courseService.updateCourse(id, request), "Course updated successfully"));
    }

    // 5. DELETE COURSE
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> delete(@PathVariable Long id) {
        courseService.deleteCourse(id);
        return ResponseEntity.ok(BaseResponse.success(null, "Course deleted successfully"));
    }

    //
    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<String> uploadThumbnail(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("File is empty");
        }

        try {
            // 1. Tạo đường dẫn thư mục lưu trữ (Nằm ngoài folder src để không bị reload server)
            String uploadDir = "uploads/thumbnails/";
            Path uploadPath = Paths.get(uploadDir);

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            // 2. Tạo tên file duy nhất để không bị trùng
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path filePath = uploadPath.resolve(fileName); // Dùng resolve thay vì nối chuỗi thủ công

            // 3. Thực hiện lưu file
            try (InputStream inputStream = file.getInputStream()) {
                Files.copy(inputStream, filePath, StandardCopyOption.REPLACE_EXISTING);
            }

            // 4. Trả về đường dẫn để Frontend truy cập
            // Ví dụ: /uploads/thumbnails/1711580000_image.jpg
            return ResponseEntity.ok("/" + uploadDir + fileName);

        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Could not upload file: " + e.getMessage());
        }
    }
}