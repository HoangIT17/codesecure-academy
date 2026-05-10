package com.hoang.lms.service;

import com.hoang.lms.dto.request.UserCreateRequest;
import com.hoang.lms.dto.request.UserSearchFilter;
import com.hoang.lms.dto.request.UserUpdateRequest;
import com.hoang.lms.dto.response.user.UserResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface UserService {
    UserResponse createUser(UserCreateRequest request);
    UserResponse updateUser(Long id, UserUpdateRequest request);
    void deleteUser(Long id);
    UserResponse getUserById(Long id);
    Page<UserResponse> getAllUsers(Pageable pageable, UserSearchFilter filter);
    void importUsersFromExcel(MultipartFile file) throws IOException;
}
