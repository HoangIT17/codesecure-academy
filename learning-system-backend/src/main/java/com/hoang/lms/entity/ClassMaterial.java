package com.hoang.lms.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;

import java.time.LocalDateTime;


@Entity @Table(name = "class_materials")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ClassMaterial {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;

    @Column(name = "file_url")
    private String fileUrl; // file pdf, excel, word tu may tinh

    @Column(name = "external_link")
    private String externalLink; // Link Drive hoặc Youtube

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "classroom_id")
    private ClassRoom classRoom;

    @CreatedDate
    private LocalDateTime createdAt;
}
