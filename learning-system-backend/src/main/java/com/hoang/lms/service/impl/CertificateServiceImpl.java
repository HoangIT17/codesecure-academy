package com.hoang.lms.service.impl;

import com.hoang.lms.repository.LessonRepository;
import com.hoang.lms.repository.ProgressRepository;
import com.hoang.lms.service.CertificateService;
import com.hoang.lms.utils.RSAUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.PrivateKey;
import java.security.PublicKey;
import java.security.Signature;
import java.util.Base64;

@Service
@RequiredArgsConstructor
@Transactional
public class CertificateServiceImpl implements CertificateService {

    private final LessonRepository lessonRepository;
    private final ProgressRepository progressRepository;
    private final PrivateKey systemPrivateKey;

    @Override
    public String generateDigitalSignature(Long userId, Long courseId) throws Exception {
        // 1. Kiểm tra tiến độ (Giữ lại để đảm bảo tính toàn vẹn của Service)
        long total = lessonRepository.countByCourseId(courseId);
        long completed = progressRepository.countByUserIdAndCourseIdAndIsCompletedTrue(userId, courseId);

        if (total == 0 || completed < total) {
            throw new RuntimeException("Not enough lessons completed to receive the certificate!");
        }

        // 2. Tạo Payload (USER:ID|COURSE:ID) - KHÔNG ĐỔI
        String payload = String.format("USER:%d|COURSE:%d", userId, courseId);

        // 3. Ký số bằng SHA256withRSA
        Signature signature = Signature.getInstance("SHA256withRSA");
        signature.initSign(systemPrivateKey);
        signature.update(payload.getBytes(StandardCharsets.UTF_8));

        byte[] signedData = signature.sign();

        // Trả về Base64
        return Base64.getEncoder().encodeToString(signedData);
    }

    @Override
    public boolean verifyCertificate(String payload, String signature, PublicKey publicKey) throws Exception {
        if (signature == null || signature.isBlank()) return false;

        return RSAUtils.verify(payload, signature.trim(), publicKey);
    }
}