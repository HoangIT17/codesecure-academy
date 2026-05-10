package com.hoang.lms.mapper;

import com.hoang.lms.dto.request.MaterialRequest;
import com.hoang.lms.dto.response.MaterialResponse;
import com.hoang.lms.entity.ClassMaterial;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface ClassMaterialConverter  {
    // Từ Request DTO sang Entity để lưu DB
    ClassMaterial toEntity(MaterialRequest dto);

    // Từ Entity sang Response DTO để trả về Client
    MaterialResponse toResponse(ClassMaterial entity);

    // Cập nhật Entity hiện có từ Request DTO (cho hàm Edit)
    void updateEntityFromDto(MaterialRequest dto, @MappingTarget ClassMaterial entity);
}
