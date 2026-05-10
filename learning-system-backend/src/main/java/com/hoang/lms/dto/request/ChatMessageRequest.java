package com.hoang.lms.dto.request;

import lombok.Data;

@Data
public class ChatMessageRequest {
    private Long classId;
    private Long senderId;
    private String content;
    private String type; // "CHAT" hoặc "ANNOUNCEMENT"
}