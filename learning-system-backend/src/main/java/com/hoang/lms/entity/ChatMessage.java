package com.hoang.lms.entity;


import com.hoang.lms.utils.AesEncryptor;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "chat_messages")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
@EntityListeners(AuditingEntityListener.class)
public class ChatMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Lớp học chứa tin nhắn này
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "class_room_id", nullable = false)
    private ClassRoom classRoom;

    // Người gửi (Có thể là Teacher hoặc Student)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sender_id", nullable = false)
    private User sender;

    // Nội dung tin nhắn (SẼ ĐƯỢC MÃ HÓA TRƯỚC KHI LƯU)
    @Column(columnDefinition = "TEXT", nullable = false)
    @Convert(converter = AesEncryptor.class) // <-- PHÉP THUẬT Ở ĐÂY
    private String content;

    // Loại tin nhắn: "CHAT" (nhắn bình thường) hoặc "ANNOUNCEMENT" (thông báo toàn lớp)
    @Column(nullable = false)
    private String type;

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime timestamp;
}