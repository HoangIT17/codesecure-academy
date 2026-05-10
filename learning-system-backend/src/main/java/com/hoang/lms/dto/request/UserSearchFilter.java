package com.hoang.lms.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserSearchFilter {
    private String role;
    private String status;
    private String keyword;
}
