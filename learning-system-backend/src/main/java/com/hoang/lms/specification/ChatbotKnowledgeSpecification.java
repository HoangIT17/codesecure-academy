package com.hoang.lms.specification;

import com.hoang.lms.entity.ChatbotKnowledge;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.util.StringUtils;

public class ChatbotKnowledgeSpecification {

    public static Specification<ChatbotKnowledge> hasKeyword(String keyword) {
        return (root, query, cb) -> {
            if (!StringUtils.hasText(keyword)) return null;

            // Search trong cả Question và Answer (không phân biệt hoa thường)
            String pattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                    cb.like(cb.lower(root.get("question")), pattern),
                    cb.like(cb.lower(root.get("answer")), pattern)
            );
        };
    }
}