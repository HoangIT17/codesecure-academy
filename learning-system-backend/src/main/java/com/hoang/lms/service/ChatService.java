package com.hoang.lms.service;

import com.hoang.lms.dto.request.ChatMessageRequest;
import com.hoang.lms.dto.response.ChatMessageResponse;
import org.springframework.data.domain.Page;

public interface ChatService {
    ChatMessageResponse saveMessage(ChatMessageRequest request);
    Page<ChatMessageResponse> getMessageHistory(Long classId, String keyword, String type, int page, int size);
}
