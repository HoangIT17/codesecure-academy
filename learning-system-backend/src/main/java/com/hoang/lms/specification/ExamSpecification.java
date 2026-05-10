package com.hoang.lms.specification;

import com.hoang.lms.entity.Exam;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;
import jakarta.persistence.criteria.Predicate;
public class ExamSpecification {
    public static Specification<Exam> filterExams(String keyword, Long classId, Boolean useLockdownBrowser) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            // Lọc theo từ khóa (Tiêu đề hoặc Mô tả)
            if (keyword != null && !keyword.isEmpty()) {
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("title")), "%" + keyword.toLowerCase() + "%"),
                        cb.like(cb.lower(root.get("description")), "%" + keyword.toLowerCase() + "%")
                ));
            }

            // Lọc theo Class ID
            if (classId != null) {
                predicates.add(cb.equal(root.get("classroom").get("id"), classId));
            }

            // Lọc theo trạng thái Lockdown Browser
            if (useLockdownBrowser != null) {
                predicates.add(cb.equal(root.get("useLockdownBrowser"), useLockdownBrowser));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
