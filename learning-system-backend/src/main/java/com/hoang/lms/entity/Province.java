package com.hoang.lms.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "provinces")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Province {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "code", unique = true)
    private String code;

    @Column(name = "name")
    private String name;

    @Column(name = "type")
    private String type;
}
