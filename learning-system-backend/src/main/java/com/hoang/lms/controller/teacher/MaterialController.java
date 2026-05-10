package com.hoang.lms.controller.teacher;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.request.MaterialRequest;
import com.hoang.lms.dto.response.MaterialResponse;
import com.hoang.lms.service.MaterialService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/v1/teacher/materials")
@RequiredArgsConstructor
public class MaterialController {

    private final MaterialService materialService;

    // SỬA API THÊM TÀI LIỆU
    @PostMapping("/class/{classId}")
    public ResponseEntity<BaseResponse<MaterialResponse>> addMaterial(
            @PathVariable Long classId,
            @ModelAttribute MaterialRequest dto, // 🌟 PHẢI LÀ @ModelAttribute
            @RequestParam(value = "file", required = false) MultipartFile file) { // 🌟 HỨNG FILE RIÊNG

        MaterialResponse data = materialService.addMaterial(classId, dto, file);
        return ResponseEntity.ok(BaseResponse.success(data, "Material added successfully"));
    }

    // SỬA API CẬP NHẬT TÀI LIỆU
    @PutMapping("/{id}")
    public ResponseEntity<BaseResponse<MaterialResponse>> updateMaterial(
            @PathVariable Long id,
            @ModelAttribute MaterialRequest dto, // 🌟 PHẢI LÀ @ModelAttribute
            @RequestParam(value = "file", required = false) MultipartFile file) { // 🌟 HỨNG FILE RIÊNG

        MaterialResponse data = materialService.updateMaterial(id, dto, file);
        return ResponseEntity.ok(BaseResponse.success(data, "Material updated successfully"));
    }

    /**
     * API: Xóa tài liệu
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<BaseResponse<Void>> deleteMaterial(@PathVariable Long id) {
        materialService.deleteMaterial(id);
        return ResponseEntity.ok(BaseResponse.success(null, "Material deleted successfully"));
    }

    /**
     * API: Lấy danh sách tài liệu của một lớp học
     */
    @GetMapping("/class/{classId}")
    public ResponseEntity<BaseResponse<List<MaterialResponse>>> getMaterials(@PathVariable Long classId) {
        List<MaterialResponse> data = materialService.getMaterialsByClass(classId);
        return ResponseEntity.ok(BaseResponse.success(data, "Materials retrieved successfully"));
    }

    /**
     * API: Xem chi tiết một tài liệu
     */
    @GetMapping("/{id}")
    public ResponseEntity<BaseResponse<MaterialResponse>> getDetail(@PathVariable Long id) {
        MaterialResponse data = materialService.getById(id);
        return ResponseEntity.ok(BaseResponse.success(data, "Material detail retrieved successfully"));
    }
}