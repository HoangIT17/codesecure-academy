package com.hoang.lms.utils;

import java.security.KeyPair;
import java.util.Base64;

public class RSAKeyGenerator {
    public static void main(String[] args) {
        try {
            // 1. Dùng Utils của mình để tạo cặp khóa 2048 bit
            KeyPair kp = RSAUtils.generateKeyPair();

            // 2. Encode sang Base64 để dán vào file .properties
            String privateKey = Base64.getEncoder().encodeToString(kp.getPrivate().getEncoded());
            String publicKey = Base64.getEncoder().encodeToString(kp.getPublic().getEncoded());

            System.out.println("--- lms.rsa.private-key ---");
            System.out.println(privateKey);

            System.out.println("\n---lms.rsa.public-key ---");
            System.out.println(publicKey);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}