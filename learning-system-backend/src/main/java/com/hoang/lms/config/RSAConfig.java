package com.hoang.lms.config;

import com.hoang.lms.utils.RSAUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.security.PrivateKey;
import java.security.PublicKey;

@Configuration
public class RSAConfig {

    @Value("${lms.rsa.private-key}")
    private String privateKeyStr;

    @Value("${lms.rsa.public-key}")
    private String publicKeyStr;

    @Bean
    public PrivateKey systemPrivateKey() throws Exception {
        return RSAUtils.decodePrivateKey(privateKeyStr);
    }

    @Bean
    public PublicKey systemPublicKey() throws Exception {
        return RSAUtils.decodePublicKey(publicKeyStr);
    }
}