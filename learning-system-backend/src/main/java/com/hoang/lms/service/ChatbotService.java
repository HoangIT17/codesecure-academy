package com.hoang.lms.service;

import com.hoang.lms.dto.request.chatbot.ChatbotKnowledgeDTO;

import java.util.List;

public interface ChatbotService {
    // Thêm keyword vào hàm lấy danh sách
    List<ChatbotKnowledgeDTO> getAllKnowledge(String keyword);

    // Lấy chi tiết 1 câu
    ChatbotKnowledgeDTO getById(Long id);

    ChatbotKnowledgeDTO trainBot(ChatbotKnowledgeDTO dto);

    // Cập nhật câu hỏi
    ChatbotKnowledgeDTO updateKnowledge(Long id, ChatbotKnowledgeDTO dto);

    void deleteKnowledge(Long id);
}