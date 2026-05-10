package com.hoang.lms.repository;

import com.hoang.lms.entity.ClassMaterial;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClassMaterialRepository extends JpaRepository<ClassMaterial, Long>, JpaSpecificationExecutor<ClassMaterial> {

    // Tìm tất cả tài liệu thuộc về một lớp học cụ thể
    List<ClassMaterial> findByClassRoomId(Long classRoomId);
}