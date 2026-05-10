package com.hoang.lms.controller.chatbot;

import com.hoang.lms.service.GeminiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/v1/chatbot") // Đường dẫn này rất chuẩn rồi Hoàng nhé!
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // Thêm cái này để React gọi API không bị lỗi CORS
public class ChatBotController {

    private final GeminiService geminiService;

    @PostMapping("/ask")
    public ResponseEntity<Map<String, String>> askChatbot(@RequestBody Map<String, String> request) {
        String question = request.get("question");
        String role = request.get("role"); // Lấy role từ Frontend (STUDENT/TEACHER)

        if (role == null || role.isEmpty()) {
            role = "STUDENT";
        }

        String answer = geminiService.askGemini(question, role);

        return ResponseEntity.ok(Map.of("answer", answer));
    }
}