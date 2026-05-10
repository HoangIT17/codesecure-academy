package com.hoang.lms.dto.response;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class ChatMessageResponse {
    private Long messageId;
    private Long classId;
    private Long senderId;
    private String senderName; // Để FE hiện tên người chat
    private String senderRole; // Để FE hiện tag "Giảng viên" cạnh tên
    private String content;    // Nội dung đã ĐƯỢC GIẢI MÃ
    private String type;
    private LocalDateTime timestamp;
}