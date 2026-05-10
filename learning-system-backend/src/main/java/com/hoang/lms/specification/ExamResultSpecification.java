package com.hoang.lms.repository.specification;

import com.hoang.lms.entity.ExamResult;
import org.springframework.data.jpa.domain.Specification;

public class ExamResultSpecification {

    public static Specification<ExamResult> hasStudentName(String name) {
        return (root, query, cb) -> name == null ? null :
                cb.like(root.get("student").get("fullName"), "%" + name + "%");
    }

    public static Specification<ExamResult> hasScoreGreaterEqual(Double minScore) {
        return (root, query, cb) -> minScore == null ? null :
                cb.ge(root.get("score"), minScore);
    }

    public static Specification<ExamResult> hasExamId(Long examId) {
        return (root, query, cb) -> examId == null ? null :
                cb.equal(root.get("exam").get("id"), examId);
    }
}