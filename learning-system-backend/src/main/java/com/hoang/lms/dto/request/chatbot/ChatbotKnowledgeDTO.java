package com.hoang.lms.dto.request.chatbot;

import lombok.Data;

@Data
public class ChatbotKnowledgeDTO {
    private Long id;
    private String question;
    private String answer;
}
