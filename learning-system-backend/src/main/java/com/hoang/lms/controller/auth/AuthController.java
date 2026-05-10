package com.hoang.lms.controller.auth;

import com.hoang.lms.common.ApiResponse;
import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.request.ForgotPasswordRequest;
import com.hoang.lms.dto.request.ResetPasswordRequest;
import com.hoang.lms.dto.request.auth.*;
import com.hoang.lms.dto.response.auth.*;
import com.hoang.lms.security.CustomUserDetails;
import com.hoang.lms.security.JwtService;
import com.hoang.lms.security.LogoutService;
import com.hoang.lms.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final LogoutService logoutService;

    @PostMapping("/login")
    public ResponseEntity<BaseResponse<LoginResponse>> login(
            @Valid @RequestBody LoginRequest request) {
        LoginResponse response = authService.login(request);
        return ResponseEntity.ok(BaseResponse.success(response, "Login successful"));
    }

    @PostMapping("/first-login")
    public ResponseEntity<BaseResponse<Void>> firstLogin(
            @RequestHeader("Authorization") String authHeader,
            @Valid @RequestBody FirstLoginRequest request) {

        String token = authHeader.substring(7);
        String email = jwtService.extractEmail(token);

        authService.firstLogin(email, request);
        return ResponseEntity.ok(BaseResponse.success(null, "Password changed successfully"));
    }

    @PostMapping("/refresh-token")
    public ResponseEntity<BaseResponse<TokenResponse>> refreshToken(
            @Valid @RequestBody RefreshTokenRequest request) {
        TokenResponse response = authService.refreshToken(request);
        return ResponseEntity.ok(BaseResponse.success(response, "Token refreshed"));
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<String>> logout(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            logoutService.logout(token);
            return ResponseEntity.ok(ApiResponse.success("Logged out successfully."));
        }

        return ResponseEntity.badRequest().body(ApiResponse.error("Invalid logout request."));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<ApiResponse<String>> forgotPassword(
            @Valid @RequestBody ForgotPasswordRequest request) {

        authService.forgotPassword(request);

        return ResponseEntity.ok(
                ApiResponse.success("OTP has been sent to your email.")
        );
    }


    @PostMapping("/reset-password")
    public ResponseEntity<ApiResponse<String>> resetPassword(
            @Valid @RequestBody ResetPasswordRequest request) {

        authService.resetPassword(request);

        return ResponseEntity.ok(
                ApiResponse.success("Password has been reset successfully.")
        );
    }


    @PostMapping("/change-password")
    public ResponseEntity<ApiResponse<String>> changePassword(
            @Valid @RequestBody ChangePasswordRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        authService.changePassword(userDetails.getUsername(), request);

        return ResponseEntity.ok(
                ApiResponse.success("Password has been changed successfully.")
        );
    }
}
