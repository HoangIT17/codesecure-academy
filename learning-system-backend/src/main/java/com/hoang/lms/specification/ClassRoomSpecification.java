package com.hoang.lms.specification;

import com.hoang.lms.entity.ClassRoom;
import com.hoang.lms.enums.ClassRoomStatus;
import org.springframework.data.jpa.domain.Specification;

public class ClassRoomSpecification {

    public static Specification<ClassRoom> hasKeyword(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isEmpty()) return null;
            String likePattern = "%" + keyword.toLowerCase() + "%";
            // Lọc ra các lớp có tên HOẶC mô tả chứa từ khóa
            return cb.or(
                    cb.like(cb.lower(root.get("name")), likePattern),
                    cb.like(cb.lower(root.get("description")), likePattern)
            );
        };
    }

    public static Specification<ClassRoom> hasStatus(String status) {
        return (root, query, cb) -> {
            if (status == null || status.trim().isEmpty()) return null;
            try {
                // Tự convert String sang Enum ngay tại đây
                ClassRoomStatus enumStatus = ClassRoomStatus.valueOf(status.toUpperCase());
                return cb.equal(root.get("status"), enumStatus);
            } catch (IllegalArgumentException e) {
                return null; // Nếu truyền status bậy thì bỏ qua filter này
            }
        };
    }
}