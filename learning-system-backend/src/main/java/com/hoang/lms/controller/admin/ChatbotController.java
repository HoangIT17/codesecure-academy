package com.hoang.lms.controller.admin;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.request.chatbot.ChatbotKnowledgeDTO;
import com.hoang.lms.service.ChatbotService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/v1/admin/chatbot")
@RequiredArgsConstructor
public class ChatbotController {

    private final ChatbotService chatbotService;

    @GetMapping("/knowledge")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<List<ChatbotKnowledgeDTO>>> getKnowledge(
            @RequestParam(required = false) String keyword) {
        List<ChatbotKnowledgeDTO> data = chatbotService.getAllKnowledge(keyword);
        return ResponseEntity.ok(BaseResponse.success(data, "Fetched knowledge list"));
    }

    @GetMapping("/knowledge/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<ChatbotKnowledgeDTO>> getDetails(@PathVariable Long id) {
        return ResponseEntity.ok(BaseResponse.success(chatbotService.getById(id), "Fetched details"));
    }

    @PostMapping("/train")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<ChatbotKnowledgeDTO>> train(@RequestBody ChatbotKnowledgeDTO dto) {
        return ResponseEntity.ok(BaseResponse.success(chatbotService.trainBot(dto), "Trained successfully"));
    }


    @PutMapping("/knowledge/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<ChatbotKnowledgeDTO>> update(
            @PathVariable Long id,
            @RequestBody ChatbotKnowledgeDTO dto) {
        ChatbotKnowledgeDTO updated = chatbotService.updateKnowledge(id, dto);
        return ResponseEntity.ok(BaseResponse.success(updated, "Updated successfully"));
    }

    @DeleteMapping("/knowledge/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> delete(@PathVariable Long id) {
        chatbotService.deleteKnowledge(id);
        return ResponseEntity.ok(BaseResponse.success(null, "Deleted successfully"));
    }
}