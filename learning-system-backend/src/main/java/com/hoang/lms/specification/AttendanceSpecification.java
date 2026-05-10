package com.hoang.lms.specification;

import com.hoang.lms.entity.Attendance;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDate;

public class AttendanceSpecification {
    public static Specification<Attendance> hasStatus(Boolean isPresent) {
        return (root, query, cb) -> isPresent == null ? null : cb.equal(root.get("isPresent"), isPresent);
    }

    public static Specification<Attendance> onDate(LocalDate date) {
        return (root, query, cb) -> date == null ? null : cb.equal(root.get("attendanceDate"), date);
    }
}