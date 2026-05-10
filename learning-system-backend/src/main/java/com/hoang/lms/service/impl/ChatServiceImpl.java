package com.hoang.lms.service.impl;

import com.hoang.lms.dto.request.ChatMessageRequest;
import com.hoang.lms.dto.response.ChatMessageResponse;
import com.hoang.lms.entity.ChatMessage;
import com.hoang.lms.entity.ClassRoom;
import com.hoang.lms.entity.User;
import com.hoang.lms.exception.AppException;
import com.hoang.lms.exception.ErrorCode;
import com.hoang.lms.mapper.ChatMessageMapper;
import com.hoang.lms.repository.ChatMessageRepository;
import com.hoang.lms.repository.ClassRoomRepository;
import com.hoang.lms.repository.UserRepository;
import com.hoang.lms.service.ChatService;
import com.hoang.lms.specification.ChatMessageSpecification;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;



@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ChatServiceImpl implements ChatService {

    private final ChatMessageRepository chatMessageRepository;
    private final ClassRoomRepository classRoomRepository;
    private final UserRepository userRepository;
    private final ChatMessageMapper chatMessageMapper;

    @Override
    @Transactional
    public ChatMessageResponse saveMessage(ChatMessageRequest request) {
        // 1. Tìm Class và User "chính chủ" trong DB
        ClassRoom classRoom = classRoomRepository.findById(request.getClassId())
                .orElseThrow(() -> new AppException(ErrorCode.CLASS_NOT_FOUND));

        User sender = userRepository.findById(request.getSenderId())
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        // 2. Lưu tin nhắn
        ChatMessage message = ChatMessage.builder()
                .classRoom(classRoom)
                .sender(sender)
                .content(request.getContent())
                .type(request.getType())
                .build();

        ChatMessage savedMessage = chatMessageRepository.save(message);

        // 3. Mapping ra Response
        ChatMessageResponse response = chatMessageMapper.toResponse(savedMessage);

        // 🌟 FIX Ở ĐÂY: Ép tên và Role từ User trong DB vào Response
        response.setSenderName(sender.getFullName());
        response.setSenderId(sender.getId());
        // Nếu DTO có trường role, hãy gán luôn để FE dễ xử lý
        // response.setSenderRole(sender.getRole().getName());

        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ChatMessageResponse> getMessageHistory(Long classId, String keyword, String type, int page, int size) {
        // 1. Kiểm tra lại tên trường trong Entity của Hoàng.
        // Nếu trong Entity là private LocalDateTime createdAt; thì chỗ này phải là "createdAt"
        // Thường dùng "createdAt" hoặc "id" để sắp xếp chính xác nhất.
        String sortField = "timestamp";
        // 2. Dùng Ascending để tin nhắn cũ ở trên, tin nhắn mới ở dưới (đúng luồng chat)
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortField).ascending());

        // 3. Log ra để kiểm tra xem classId truyền vào có đúng là 7, 8, 9 không
        log.info("LMS_DEBUG: Fetching history for classId: {}, page: {}, size: {}", classId, page, size);

        Specification<ChatMessage> spec = Specification.where(ChatMessageSpecification.hasClassId(classId));

        if (keyword != null && !keyword.isEmpty()) {
            spec = spec.and(ChatMessageSpecification.hasKeyword(keyword));
        }

        if (type != null && !type.isEmpty()) {
            spec = spec.and(ChatMessageSpecification.hasType(type));
        }

        return chatMessageRepository.findAll(spec, pageable).map(chatMessageMapper::toResponse);
    }
}
