package com.hoang.lms.controller.common;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.response.ChatMessageResponse;
import com.hoang.lms.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/chat")
@RequiredArgsConstructor
public class ChatHistoryController {

    private final ChatService chatService;

    /**
     * Lấy lịch sử chat của một lớp
     * GET /v1/chat/1/history?page=0&size=20
     */
    @GetMapping("/{classId}/history")
    public ResponseEntity<BaseResponse<Page<ChatMessageResponse>>> getChatHistory(
            @PathVariable Long classId,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String type,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {

        Page<ChatMessageResponse> history = chatService.getMessageHistory(classId, keyword, type, page, size);
        return ResponseEntity.ok(BaseResponse.success(history, "Message history successfully downloaded"));
    }
}