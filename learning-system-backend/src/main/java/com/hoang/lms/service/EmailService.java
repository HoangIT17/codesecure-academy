package com.hoang.lms.service;

public interface EmailService {
    void sendAccountInfoEmail(String to, String fullName, String username, String rawPassword);
}
