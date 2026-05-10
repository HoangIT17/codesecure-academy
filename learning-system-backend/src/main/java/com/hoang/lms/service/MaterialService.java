package com.hoang.lms.service;

import com.hoang.lms.dto.request.MaterialRequest;
import com.hoang.lms.dto.response.MaterialResponse;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

public interface MaterialService {
    MaterialResponse addMaterial(Long classId, MaterialRequest dto, MultipartFile file);
    MaterialResponse updateMaterial(Long materialId, MaterialRequest dto, MultipartFile file);
    void deleteMaterial(Long materialId);
    List<MaterialResponse> getMaterialsByClass(Long classId);
    MaterialResponse getById(Long id);
}