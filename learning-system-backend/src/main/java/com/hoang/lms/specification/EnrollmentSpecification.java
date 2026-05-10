package com.hoang.lms.specification;

import com.hoang.lms.entity.Enrollment;
import com.hoang.lms.enums.EnrollmentStatus;
import org.springframework.data.jpa.domain.Specification;

public class EnrollmentSpecification {

    // 1. Lọc theo ID lớp học
    public static Specification<Enrollment> hasClassId(Long classId) {
        return (root, query, cb) -> cb.equal(root.get("classRoom").get("id"), classId);
    }

    // 2. Search theo tên hoặc email học sinh
    public static Specification<Enrollment> hasKeyword(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.trim().isEmpty()) return null;
            String pattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                    cb.like(cb.lower(root.get("student").get("fullName")), pattern),
                    cb.like(cb.lower(root.get("student").get("email")), pattern)
            );
        };
    }

    public static Specification<Enrollment> hasStatus(String status) {
        return (root, query, cb) -> {
            if (status == null || status.trim().isEmpty()) return null;
            try {
                // Convert String từ Frontend sang Enum để so khớp với Database
                EnrollmentStatus enumStatus = EnrollmentStatus.valueOf(status.toUpperCase());
                return cb.equal(root.get("status"), enumStatus);
            } catch (IllegalArgumentException e) {
                // Nếu FE truyền status không tồn tại trong Enum thì bỏ qua filter này
                return null;
            }
        };
    }
}