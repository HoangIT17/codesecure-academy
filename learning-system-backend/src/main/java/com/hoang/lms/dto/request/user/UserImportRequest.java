package com.hoang.lms.dto.request.user;

import lombok.Data;

@Data
public class UserImportRequest {
    private String username;
    private String fullName;
    private String email;
    private String role;
}