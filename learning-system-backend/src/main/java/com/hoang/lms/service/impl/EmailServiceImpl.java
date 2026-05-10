package com.hoang.lms.service.impl;

import com.hoang.lms.service.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;

    @Override
    public void sendAccountInfoEmail(String to, String fullName, String username, String rawPassword) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom("hpham172002@gmail.com", "CodeSecure Academy");
            helper.setTo(to.trim());
            helper.setSubject("Welcome to CodeSecure Academy - Get Started Now!");

            String htmlContent = String.format(
                    "<div style='font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; padding: 20px;'>" +
                            "   <div style='text-align: center; border-bottom: 2px solid #007bff; padding-bottom: 10px;'>" +
                            "       <h1 style='color: #007bff; margin: 0;'>CodeSecure Academy</h1>" +
                            "       <p style='font-style: italic; color: #555;'>Secure Coding - Secure Future</p>" +
                            "   </div>" +
                            "   " +
                            "   <div style='padding: 20px 0;'>" +
                            "       <p>Dear <b>%s</b>,</p>" +
                            "       <p>Welcome to <b>CodeSecure Academy</b>! We are thrilled to have you join our community of passionate developers.</p>" +
                            "       <p>Our academy specializes in providing industry-standard training with a focus on <b>Backend Mastery</b> and <b>Application Security</b>. We are committed to helping you achieve your career goals in the tech industry.</p>" +
                            "       <hr style='border: 0; border-top: 1px solid #eee;'>" +
                            "       <p><b>Your Access Credentials:</b></p>" +
                            "       <div style='background: #f9f9f9; padding: 15px; border-radius: 8px; border-left: 5px solid #007bff;'>" +
                            "           <p style='margin: 5px 0;'><strong>Username:</strong> <span style='color: #d9534f;'>%s</span></p>" +
                            "           <p style='margin: 5px 0;'><strong>Password:</strong> <span style='color: #007bff;'>%s</span></p>" +
                            "       </div>" +
                            "       <p style='font-size: 0.9em; color: #777;'><i>* Note: For your security, please change your password immediately after logging in.</i></p>" +
                            "   </div>" +
                            "   " +
                            "   <div style='text-align: center; margin-top: 20px;'>" +
                            "       <a href='http://localhost:5173/login' style='background: #007bff; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;'>Log in to Dashboard</a>" +
                            "   </div>" +
                            "   " +
                            "   <div style='margin-top: 30px; border-top: 1px solid #eee; padding-top: 10px; font-size: 0.8em; color: #999; text-align: center;'>" +
                            "       <p>CodeSecure Academy - Da Nang City</p>" +
                            "       <p>Support: support@codesecure.edu.vn | Phone: (+84) 374145631</p>" +
                            "   </div>" +
                            "</div>",
                    fullName, username, rawPassword
            );

            helper.setText(htmlContent, true);
            mailSender.send(message);
        } catch (Exception e) {
            throw new RuntimeException("Failed to send welcome email: " + e.getMessage());
        }
    }
}
