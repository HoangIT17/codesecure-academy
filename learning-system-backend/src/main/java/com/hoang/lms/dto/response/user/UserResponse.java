package com.hoang.lms.dto.response.user;

import com.hoang.lms.enums.Role;
import com.hoang.lms.enums.UserStatus;
import lombok.*;

import java.time.LocalDateTime;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class UserResponse {
    private Long id;
    private String username;
    private String email;
    private String fullName;
    private String phone;
    private Role role;
    private UserStatus status;
    private Boolean isFirstLogin;
    private LocalDateTime createdAt;
}
