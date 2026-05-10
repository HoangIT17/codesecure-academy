package com.hoang.lms.service.impl;

import com.hoang.lms.dto.request.MaterialRequest;
import com.hoang.lms.dto.response.MaterialResponse;
import com.hoang.lms.entity.ClassMaterial;
import com.hoang.lms.entity.ClassRoom;
import com.hoang.lms.mapper.ClassMaterialConverter;
import com.hoang.lms.repository.ClassMaterialRepository;
import com.hoang.lms.repository.ClassRoomRepository;
import com.hoang.lms.service.MaterialService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class MaterialServiceImpl implements MaterialService {

    private final ClassMaterialRepository materialRepository;
    private final ClassRoomRepository classRoomRepository;
    private final ClassMaterialConverter classMaterialConverterImpl;

    @Override
    public MaterialResponse addMaterial(Long classId, MaterialRequest dto, MultipartFile file) {
        ClassRoom classRoom = classRoomRepository.findById(classId)
                .orElseThrow(() -> new RuntimeException("Class not found with ID: " + classId));

        ClassMaterial material = classMaterialConverterImpl.toEntity(dto);

        // 🌟 LOGIC PHÂN LOẠI FILE VÀ LINK (Không được bỏ quên)
        if (file != null && !file.isEmpty()) {
            material.setFileUrl(handleFileUpload(file));
            material.setExternalLink(null); // Đảm bảo link ngoài bị trống
        } else {
            material.setExternalLink(dto.getExternalLink()); // Lấy link DTO gán vào
            material.setFileUrl(null); // Đảm bảo file bị trống
        }

        material.setClassRoom(classRoom);
        material.setCreatedAt(LocalDateTime.now());

        return classMaterialConverterImpl.toResponse(materialRepository.save(material));
    }

    @Override
    public MaterialResponse updateMaterial(Long materialId, MaterialRequest dto, MultipartFile file) {
        ClassMaterial material = materialRepository.findById(materialId)
                .orElseThrow(() -> new RuntimeException("Material not found with ID: " + materialId));

        // MapStruct cập nhật title, description từ DTO
        classMaterialConverterImpl.updateEntityFromDto(dto, material);

        // 🌟 LOGIC PHÂN LOẠI KHI CẬP NHẬT
        if (file != null && !file.isEmpty()) {
            // Nếu up file mới -> Lưu file, xóa link
            material.setFileUrl(handleFileUpload(file));
            material.setExternalLink(null);
        } else if (dto.getExternalLink() != null && !dto.getExternalLink().isEmpty()) {
            // Nếu nhập link mới -> Lưu link, xóa file
            material.setExternalLink(dto.getExternalLink());
            material.setFileUrl(null);
        }

        return classMaterialConverterImpl.toResponse(materialRepository.save(material));
    }

    @Override
    public void deleteMaterial(Long materialId) {
        if (!materialRepository.existsById(materialId)) {
            throw new RuntimeException("Material not found");
        }
        materialRepository.deleteById(materialId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MaterialResponse> getMaterialsByClass(Long classId) {
        return materialRepository.findByClassRoomId(classId).stream()
                .map(classMaterialConverterImpl::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public MaterialResponse getById(Long id) {
        return materialRepository.findById(id)
                .map(classMaterialConverterImpl::toResponse)
                .orElseThrow(() -> new RuntimeException("Material not found"));
    }

    /**
     * Helper method xử lý upload
     */
    private String handleFileUpload(MultipartFile file) {
        // Ví dụ: Trả về tên file hoặc đường dẫn lưu trữ
        return "storage/materials/" + System.currentTimeMillis() + "_" + file.getOriginalFilename();
    }
}