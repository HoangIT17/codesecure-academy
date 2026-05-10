package com.hoang.lms.specification;

import com.hoang.lms.entity.Question;
import com.hoang.lms.enums.QuestionType;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import java.util.ArrayList;
import java.util.List;

public class QuestionSpecification {

    public static Specification<Question> filter(String keyword, QuestionType type, Long examId) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            // Lọc theo nội dung (Like ignore case)
            if (keyword != null && !keyword.isEmpty()) {
                predicates.add(cb.like(cb.lower(root.get("content")), "%" + keyword.toLowerCase() + "%"));
            }

            // Lọc theo loại câu hỏi (Multiple Choice / Essay)
            if (type != null) {
                predicates.add(cb.equal(root.get("type"), type));
            }

            // Lọc theo bài thi cụ thể (Join qua bảng Exam)
            if (examId != null) {
                predicates.add(cb.equal(root.get("exam").get("id"), examId));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}