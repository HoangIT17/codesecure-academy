package com.hoang.lms.service;

import java.security.PublicKey;

public interface CertificateService {
    // Hàm ký (chỉ cần PrivateKey nội bộ)
    String generateDigitalSignature(Long userId, Long courseId) throws Exception;

    // ✅ Hàm verify (Cần truyền PublicKey vào để đối soát)
    boolean verifyCertificate(String payload, String signature, PublicKey publicKey) throws Exception;
}