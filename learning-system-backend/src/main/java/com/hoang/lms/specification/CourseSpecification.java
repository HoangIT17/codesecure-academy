package com.hoang.lms.specification;

import com.hoang.lms.entity.Course;
import com.hoang.lms.enums.CourseStatus;
import org.springframework.data.jpa.domain.Specification;
import java.math.BigDecimal;

public class CourseSpecification {

    public static Specification<Course> hasTitle(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isEmpty()) return null;
            return cb.like(cb.lower(root.get("title")), "%" + keyword.toLowerCase() + "%");
        };
    }

    // Lọc theo trạng thái khóa học
    public static Specification<Course> hasStatus(CourseStatus status) {
        return (root, query, cb) ->
                status == null ? null : cb.equal(root.get("status"), status);
    }

    // Lọc theo khoảng giá (Min - Max)
    public static Specification<Course> hasPriceBetween(BigDecimal minPrice, BigDecimal maxPrice) {
        return (root, query, cb) -> {
            if (minPrice == null && maxPrice == null) return null;
            if (minPrice != null && maxPrice != null) return cb.between(root.get("price"), minPrice, maxPrice);
            if (minPrice != null) return cb.greaterThanOrEqualTo(root.get("price"), minPrice);
            return cb.lessThanOrEqualTo(root.get("price"), maxPrice);
        };
    }
}