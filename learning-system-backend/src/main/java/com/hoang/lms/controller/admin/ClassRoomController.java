package com.hoang.lms.controller.admin;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.request.ClassRoomRequest;
import com.hoang.lms.dto.response.ClassRoomResponse;
import com.hoang.lms.dto.response.EnrollmentResponse;
import com.hoang.lms.service.ClassRoomService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/class-rooms")
@RequiredArgsConstructor
public class ClassRoomController {

    private final ClassRoomService classRoomService;

    // 1. GET ALL (Có Search theo tên/mô tả và Filter theo trạng thái)
    @GetMapping
    public ResponseEntity<BaseResponse<Page<ClassRoomResponse>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String status
    ) {
        Page<ClassRoomResponse> result = classRoomService.getAllClassRooms(page, size, keyword, status);
        return ResponseEntity.ok(BaseResponse.success(result, "Fetched classrooms successfully"));
    }

    // 2. GET DETAIL
    @GetMapping("/{id}")
    public ResponseEntity<BaseResponse<ClassRoomResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(BaseResponse.success(classRoomService.getClassRoomById(id), "Fetched classroom detail"));
    }

    // 3. CREATE
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<ClassRoomResponse>> create(
            @Valid @RequestBody ClassRoomRequest request
    ) {
        return ResponseEntity.ok(BaseResponse.success(classRoomService.createClassRoom(request), "Classroom created successfully"));
    }

    // 4. UPDATE
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<ClassRoomResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody ClassRoomRequest request
    ) {
        return ResponseEntity.ok(BaseResponse.success(classRoomService.updateClassRoom(id, request), "Classroom updated successfully"));
    }

    // 5. DELETE
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> delete(@PathVariable Long id) {
        classRoomService.deleteClassRoom(id);
        return ResponseEntity.ok(BaseResponse.success(null, "Classroom deleted successfully"));
    }

    // 6. LẤY DANH SÁCH HỌC VIÊN (Truyền classId trước)
    @GetMapping("/{classId}/students")
    public ResponseEntity<BaseResponse<Page<EnrollmentResponse>>> getStudentsInClass(
            @PathVariable Long classId,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return ResponseEntity.ok(BaseResponse.success(
                classRoomService.getStudentsInClass(classId, keyword, status, page, size)
        ));
    }

    // 7. THÊM HỌC VIÊN (Truyền classId trước)
    @PostMapping("/{classId}/students")
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> addStudentToClass(
            @PathVariable Long classId,
            @RequestBody Long studentId
    ) {
        classRoomService.addStudentToClass(classId, studentId);
        return ResponseEntity.ok(BaseResponse.success(null, "Added successfully"));
    }

    // 8. XÓA HỌC VIÊN (Cấu trúc phân cấp: Lớp -> Học sinh)
    @DeleteMapping("/{classId}/students/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> removeStudentFromClass(
            @PathVariable Long classId,
            @PathVariable Long studentId
    ) {
        classRoomService.removeStudentFromClass(classId, studentId);
        return ResponseEntity.ok(BaseResponse.success(null, "Removed successfully"));
    }





}