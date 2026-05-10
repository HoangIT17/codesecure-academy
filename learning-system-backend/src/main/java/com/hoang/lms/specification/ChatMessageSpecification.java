package com.hoang.lms.specification;

import com.hoang.lms.entity.ChatMessage;
import org.springframework.data.jpa.domain.Specification;

public class ChatMessageSpecification {

    public static Specification<ChatMessage> hasClassId(Long classId) {
        return (root, query, cb) -> cb.equal(root.get("classRoom").get("id"), classId);
    }

    public static Specification<ChatMessage> hasKeyword(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isBlank()) return null;
            return cb.like(cb.lower(root.get("content")), "%" + keyword.toLowerCase() + "%");
        };
    }

    public static Specification<ChatMessage> hasType(String type) {
        return (root, query, cb) -> {
            if (type == null || type.isBlank()) return null;
            return cb.equal(root.get("type"), type);
        };
    }
}