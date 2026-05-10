package com.hoang.lms.mapper;

import com.hoang.lms.dto.request.UserCreateRequest;
import com.hoang.lms.dto.request.user.UserImportRequest;
import com.hoang.lms.dto.response.auth.LoginResponse;
import com.hoang.lms.dto.response.user.UserResponse;
import com.hoang.lms.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "password", ignore = true)
    @Mapping(target = "id", ignore = true)
    User toUser(com.hoang.lms.dto.request.user.UserImportRequest request);

    @Mapping(target = "password", ignore = true)
    @Mapping(target = "id", ignore = true)
    User toUser(UserCreateRequest request);

    UserResponse toUserResponse(User user);

    @Mapping(target = "userId", source = "user.id")
    @Mapping(target = "tokenType", constant = "Bearer")
    LoginResponse toLoginResponse(User user, String accessToken, String refreshToken);
}