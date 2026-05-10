package com.hoang.lms.service.impl;

import com.hoang.lms.entity.ChatbotKnowledge;
import com.hoang.lms.repository.ChatbotKnowledgeRepository;
import com.hoang.lms.service.GeminiService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class GeminiServiceImpl implements GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    private final ChatbotKnowledgeRepository knowledgeRepository;
    private final RestTemplate restTemplate;

    @Override
    public String askGemini(String userPrompt, String role) {
        // 1. Lấy kiến thức từ DB (Priority)
        List<ChatbotKnowledge> relatedKnowledge = knowledgeRepository.findByQuestionContainingIgnoreCase(userPrompt);

        StringBuilder contextBuilder = new StringBuilder();
        if (!relatedKnowledge.isEmpty()) {
            contextBuilder.append("BTEC FPT ACADEMY DATABASE:\n");
            for (ChatbotKnowledge k : relatedKnowledge) {
                contextBuilder.append(String.format("- Q: %s -> A: %s\n", k.getQuestion(), k.getAnswer()));
            }
        }

        // 2. Prompt tinh gọn, tập trung vào tiếng Anh
        String finalPrompt = String.format(
                "You are the BTEC FPT Academy AI Assistant. User Role: %s.\n" +
                        "Context Info:\n%s\n" +
                        "User Question: %s\n\n" +
                        "Instruction: Answer concisely in English using Markdown formatting.",
                role,
                contextBuilder.length() > 0 ? contextBuilder.toString() : "No internal data.",
                userPrompt
        );

        return callGeminiApi(finalPrompt);
    }

    private String callGeminiApi(String promptText) {
        // 1. URL chuẩn cho Gemini 3 Flash Preview (Dùng v1beta theo tài liệu mới nhất)
        String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=" + apiKey.trim();

        // 2. Cấu trúc Body chuẩn tài liệu Gemini 3 Developer Guide
        // Lưu ý: Field name bây giờ dùng camelCase trong Java Map nhưng phải khớp với JSON
        Map<String, Object> body = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(Map.of("text", promptText)))
                ),
                "generationConfig", Map.of(
                        "thinkingConfig", Map.of(
                                "thinkingLevel", "low" // ⚡ Để 'low' để giảm latency (độ trễ), Bot rep cực nhanh
                        ),
                        "temperature", 0.7,
                        "maxOutputTokens", 2048,
                        "topP", 0.95
                )
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        // Lưu ý: Tài liệu 2026 cho phép dùng key trên URL hoặc Header x-goog-api-key
        // Mình giữ key trên URL cho đơn giản, nếu lỗi 401 thì mới chuyển qua Header.

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        try {
            log.info("--- Activating Gemini 3 Flash (Low-Latency Mode) ---");
            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                return parseGeminiResponse(response.getBody());
            }
            return "BTEC AI is optimizing its thoughts. Please wait a moment!";

        } catch (Exception e) {
            log.error("GEMINI 3.1 DEV ERROR: {}", e.getMessage());
            return "System sync error: " + e.getMessage();
        }
    }

    private String parseGeminiResponse(Map<String, Object> responseBody) {
        try {
            List<?> candidates = (List<?>) responseBody.get("candidates");
            if (candidates == null || candidates.isEmpty()) return "No response.";

            Map<?, ?> firstCandidate = (Map<?, ?>) candidates.get(0);
            Map<?, ?> content = (Map<?, ?>) firstCandidate.get("content");
            List<?> parts = (List<?>) content.get("parts");

            return ((Map<?, ?>) parts.get(0)).get("text").toString();
        } catch (Exception e) {
            return "Error parsing response.";
        }
    }
}