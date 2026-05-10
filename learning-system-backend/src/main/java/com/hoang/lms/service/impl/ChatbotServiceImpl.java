package com.hoang.lms.service.impl;

import com.hoang.lms.dto.request.chatbot.ChatbotKnowledgeDTO;
import com.hoang.lms.entity.ChatbotKnowledge;
import com.hoang.lms.mapper.ChatbotKnowledgeMapper;
import com.hoang.lms.repository.ChatbotKnowledgeRepository;
import com.hoang.lms.service.ChatbotService;
import com.hoang.lms.specification.ChatbotKnowledgeSpecification;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.mapstruct.Qualifier;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ChatbotServiceImpl implements ChatbotService {

    private final ChatbotKnowledgeRepository repository;

    private final ChatbotKnowledgeMapper chatbotKnowledgeMapperImpl;

    @Override
    public List<ChatbotKnowledgeDTO> getAllKnowledge(String keyword) {
        // Sử dụng Specification để lọc dữ liệu
        List<ChatbotKnowledge> entities = repository.findAll(ChatbotKnowledgeSpecification.hasKeyword(keyword));
        return chatbotKnowledgeMapperImpl.toDtoList(entities);
    }

    @Override
    public ChatbotKnowledgeDTO getById(Long id) {
        ChatbotKnowledge entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Knowledge not found with id: " + id));
        return chatbotKnowledgeMapperImpl.toDto(entity);
    }

    @Override
    public ChatbotKnowledgeDTO updateKnowledge(Long id, ChatbotKnowledgeDTO dto) {
        ChatbotKnowledge entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Knowledge not found with id: " + id));

        // Cập nhật dữ liệu từ DTO vào Entity
        entity.setQuestion(dto.getQuestion());
        entity.setAnswer(dto.getAnswer());

        return chatbotKnowledgeMapperImpl.toDto(repository.save(entity));
    }

    @Override
    @Transactional
    public ChatbotKnowledgeDTO trainBot(ChatbotKnowledgeDTO dto) {
        log.info("Training chatbot with new question: {}", dto.getQuestion());
        ChatbotKnowledge entity = chatbotKnowledgeMapperImpl.toEntity(dto);
        ChatbotKnowledge savedEntity = repository.save(entity);
        return chatbotKnowledgeMapperImpl.toDto(savedEntity);
    }

    @Override
    @Transactional
    public void deleteKnowledge(Long id) {
        log.info("Deleting knowledge item with ID: {}", id);
        if (repository.existsById(id)) {
            repository.deleteById(id);
        } else {
            log.error("Knowledge item not found with ID: {}", id);
            throw new RuntimeException("Knowledge item not found");
        }
    }
}