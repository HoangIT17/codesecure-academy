package com.hoang.lms.service;

import com.hoang.lms.dto.request.ForgotPasswordRequest;
import com.hoang.lms.dto.request.ResetPasswordRequest;
import com.hoang.lms.dto.request.auth.*;
import com.hoang.lms.dto.response.auth.*;


public interface AuthService {
    LoginResponse login(LoginRequest request);
    void firstLogin(String email, FirstLoginRequest request);
    void changePassword(String email, ChangePasswordRequest request);
    TokenResponse refreshToken(RefreshTokenRequest request);
    void logout(String token);
    void forgotPassword(ForgotPasswordRequest request);
    void resetPassword(ResetPasswordRequest request);
    void changePassword(String username, com.hoang.lms.dto.request.ChangePasswordRequest request);
}