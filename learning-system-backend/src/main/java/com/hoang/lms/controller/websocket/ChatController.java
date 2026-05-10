package com.hoang.lms.controller.websocket;

import com.hoang.lms.dto.request.ChatMessageRequest;
import com.hoang.lms.dto.response.ChatMessageResponse;
import com.hoang.lms.service.ChatService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
@Slf4j
public class ChatController {

    private final ChatService chatService;
    private final SimpMessagingTemplate messagingTemplate;

    /**
     * Nhận tin nhắn từ FE. Kênh gửi: /app/chat.sendMessage
     */
    @MessageMapping("/chat.sendMessage")
    public void handleSendMessage(@Payload ChatMessageRequest request) {
        log.info("Receive new messages from users {} for the class {}", request.getSenderId(), request.getClassId());

        // 1. Lưu vào DB (JPA tự mã hóa nội dung qua AesEncryptor)
        ChatMessageResponse response = chatService.saveMessage(request);

        // 2. Điều hướng tin nhắn dựa trên TYPE
        if ("ANNOUNCEMENT".equals(request.getType())) {
            // Nếu là thông báo khẩn từ giảng viên, bắn vào kênh announcement
            messagingTemplate.convertAndSend("/topic/classes/" + request.getClassId() + "/announcements", response);
        } else {
            // Nhắn tin nhóm bình thường
            messagingTemplate.convertAndSend("/topic/classes/" + request.getClassId() + "/chat", response);
        }
    }
}