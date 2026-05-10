package com.hoang.lms.specification;

import com.hoang.lms.entity.ClassMaterial;
import org.springframework.data.jpa.domain.Specification;

public class ClassMaterialSpecification {

    public static Specification<ClassMaterial> hasTitle(String title) {
        return (root, query, cb) -> {
            if (title == null || title.isEmpty()) return null;
            return cb.like(cb.lower(root.get("title")), "%" + title.toLowerCase() + "%");
        };
    }

    public static Specification<ClassMaterial> belongsToClass(Long classId) {
        return (root, query, cb) -> {
            if (classId == null) return null;
            return cb.equal(root.get("classRoom").get("id"), classId);
        };
    }
}