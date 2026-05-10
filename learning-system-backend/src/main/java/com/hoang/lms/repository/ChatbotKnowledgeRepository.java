package com.hoang.lms.repository;

import com.hoang.lms.entity.ChatbotKnowledge;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatbotKnowledgeRepository extends
        JpaRepository<ChatbotKnowledge, Long>,
        JpaSpecificationExecutor<ChatbotKnowledge> {
    List<ChatbotKnowledge> findByQuestionContainingIgnoreCase(String question);
}