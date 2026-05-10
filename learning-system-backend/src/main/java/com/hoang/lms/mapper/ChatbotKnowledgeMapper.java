package com.hoang.lms.mapper;

import com.hoang.lms.dto.request.chatbot.ChatbotKnowledgeDTO;
import com.hoang.lms.entity.ChatbotKnowledge;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget; // Import thêm cái này

import java.util.List;

@Mapper(componentModel = "spring")
public interface ChatbotKnowledgeMapper {

    ChatbotKnowledgeDTO toDto(ChatbotKnowledge entity);

    ChatbotKnowledge toEntity(ChatbotKnowledgeDTO dto);

    List<ChatbotKnowledgeDTO> toDtoList(List<ChatbotKnowledge> entities);

    void updateFromDto(ChatbotKnowledgeDTO dto, @MappingTarget ChatbotKnowledge entity);
}