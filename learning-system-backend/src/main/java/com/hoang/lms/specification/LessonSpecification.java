package com.hoang.lms.specification;

import com.hoang.lms.entity.Lesson;
import com.hoang.lms.enums.LessonStatus;
import org.springframework.data.jpa.domain.Specification;

public class LessonSpecification {
    public static Specification<Lesson> hasCourseId(Long courseId) {
        return (root, query, cb) -> cb.equal(root.get("course").get("id"), courseId);
    }

    public static Specification<Lesson> hasTitle(String title) {
        return (root, query, cb) -> (title == null || title.isEmpty())
                ? null
                : cb.like(cb.lower(root.get("title")), "%" + title.toLowerCase() + "%");
    }

    public static Specification<Lesson> hasStatus(LessonStatus status) {
        return (root, query, cb) -> (status == null)
                ? null
                : cb.equal(root.get("status"), status);
    }
}
