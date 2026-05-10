package com.hoang.lms.service.impl;

import com.hoang.lms.dto.request.ForgotPasswordRequest;
import com.hoang.lms.dto.request.ResetPasswordRequest;
import com.hoang.lms.dto.request.auth.*;
import com.hoang.lms.dto.response.auth.*;
import com.hoang.lms.entity.User;
import com.hoang.lms.enums.UserStatus;
import com.hoang.lms.exception.*;
import com.hoang.lms.mapper.UserMapper;
import com.hoang.lms.repository.UserRepository;
import com.hoang.lms.security.JwtService;
import com.hoang.lms.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;

import java.time.LocalDateTime;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RedisService redisService;
    private final UserMapper userMapper;
    private final JavaMailSender mailSender;

    @Override
    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElse(null);

        if (user == null || !passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }

        if (user.getStatus() == UserStatus.BANNED) {
            throw new AppException(ErrorCode.USER_BANNED);
        }
        if (user.getStatus() == UserStatus.INACTIVE) {
            throw new AppException(ErrorCode.USER_INACTIVE);
        }

        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);

        return userMapper.toLoginResponse(user, accessToken, refreshToken);
    }

    @Override
    @Transactional
    public void firstLogin(String email, FirstLoginRequest request) {
        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new AppException(ErrorCode.VALIDATION_FAILED, "Passwords do not match");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        if (!user.getIsFirstLogin()) {
            throw new AppException(ErrorCode.FIRST_LOGIN_ALREADY_COMPLETED);
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.setIsFirstLogin(false);

    }

    @Override
    @Transactional
    public void changePassword(String email, ChangePasswordRequest request) {
        if (!request.getNewPassword().equals(request.getConfirmPassword()))
            throw new AppException(ErrorCode.VALIDATION_FAILED, "Passwords do not match");

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        if (!passwordEncoder.matches(request.getOldPassword(), user.getPassword()))
            throw new AppException(ErrorCode.WRONG_PASSWORD);

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    @Override
    public TokenResponse refreshToken(RefreshTokenRequest request) {
        String refreshToken = request.getRefreshToken();

        if (!jwtService.isTokenValid(refreshToken))
            throw new AppException(ErrorCode.TOKEN_INVALID);

        if (redisService.isTokenBlacklisted(refreshToken))
            throw new AppException(ErrorCode.TOKEN_BLACKLISTED);

        String email = jwtService.extractEmail(refreshToken);
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        redisService.blacklistToken(refreshToken,
                jwtService.getRefreshTokenExpiration());

        String newAccessToken = jwtService.generateAccessToken(user);
        String newRefreshToken = jwtService.generateRefreshToken(user);

        return TokenResponse.builder()
                .accessToken(newAccessToken)
                .refreshToken(newRefreshToken)
                .build();
    }

    @Override
    public void logout(String token) {
        if (jwtService.isTokenValid(token)) {
            redisService.blacklistToken(token,
                    jwtService.getRefreshTokenExpiration());
        }
    }

    @Override
    @Transactional
    public void forgotPassword(ForgotPasswordRequest request) {
        // Look up the user by email, throw custom exception if not found
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        // 1. Generate a random 6-digit numeric OTP (Raw OTP)
        String rawOtp = String.format("%06d", new Random().nextInt(999999));

        // 2. ENCRYPT THE OTP BEFORE SAVING TO DATABASE
        // We use BCrypt hashing to ensure that even if the DB is compromised,
        // the attacker cannot see the actual OTP.
        String hashedOtp = passwordEncoder.encode(rawOtp);

        // Update user entity with hashed OTP and 15-minute expiration time
        user.setResetOtp(hashedOtp);
        user.setOtpExpiryTime(LocalDateTime.now().plusMinutes(15));
        userRepository.save(user);

        // 3. SEND THE RAW OTP VIA EMAIL
        // Important: Only send the 'rawOtp' to the user's inbox, never the hash!
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("adminlms@gmail.com");
        message.setTo(user.getEmail());
        message.setSubject("Password Reset - CodeSecure Academy");
        message.setText("Your OTP for password reset is: " + rawOtp + "\n"
                + "This code will expire in 15 minutes for security reasons.");

        mailSender.send(message);
    }


    @Override
    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new AppException(ErrorCode.VALIDATION_FAILED, "Passwords do not match");
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));



        if (user.getResetOtp() == null || !passwordEncoder.matches(request.getOtp(), user.getResetOtp())) {
            throw new AppException(ErrorCode.VALIDATION_FAILED, "Invalid OTP");
        }

        if (user.getOtpExpiryTime().isBefore(LocalDateTime.now())) {
            throw new AppException(ErrorCode.VALIDATION_FAILED, "OTP has expired");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.setResetOtp(null);
        user.setOtpExpiryTime(null);
        userRepository.save(user);
    }


    @Override
    @Transactional
    public void changePassword(String username, com.hoang.lms.dto.request.ChangePasswordRequest request) {
        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new AppException(ErrorCode.VALIDATION_FAILED, "Passwords do not match");
        }

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        if (!passwordEncoder.matches(request.getOldPassword(), user.getPassword())) {
            throw new AppException(ErrorCode.WRONG_PASSWORD, "Old password is incorrect");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }
}