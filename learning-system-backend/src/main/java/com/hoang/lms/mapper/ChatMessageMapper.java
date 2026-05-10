package com.hoang.lms.mapper;

import com.hoang.lms.dto.response.ChatMessageResponse;
import com.hoang.lms.entity.ChatMessage;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ChatMessageMapper {

    @Mapping(source = "id", target = "messageId")
    @Mapping(source = "classRoom.id", target = "classId")
    @Mapping(source = "sender.id", target = "senderId")
    @Mapping(source = "sender.fullName", target = "senderName")
    @Mapping(source = "sender.role", target = "senderRole")
    ChatMessageResponse toResponse(ChatMessage entity);
}