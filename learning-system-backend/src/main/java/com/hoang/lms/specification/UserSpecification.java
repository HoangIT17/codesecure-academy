package com.hoang.lms.specification;

import com.hoang.lms.entity.User;
import com.hoang.lms.enums.Role;
import com.hoang.lms.enums.UserStatus;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.util.StringUtils;



public class UserSpecification {

    public static Specification<User> hasKeyword(String keyword) {
        return (root, query, cb) -> {
            if (!StringUtils.hasText(keyword)) return null;
            String pattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                    cb.like(cb.lower(root.get("fullName")), pattern),
                    cb.like(cb.lower(root.get("email")), pattern)
            );
        };
    }

    public static Specification<User> hasRole(String role) {
        return (root, query, cb) -> {
            if (!StringUtils.hasText(role)) return null;
            try {
                return cb.equal(root.get("role"), Role.valueOf(role.toUpperCase()));
            } catch (Exception e) { return null; }
        };
    }

    public static Specification<User> hasStatus(String status) {
        return (root, query, cb) -> {
            if (!StringUtils.hasText(status)) return null;
            try {
                return cb.equal(root.get("status"), UserStatus.valueOf(status.toUpperCase()));
            } catch (Exception e) { return null; }
        };
    }
}