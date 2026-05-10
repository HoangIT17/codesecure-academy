package com.hoang.lms.service;

public interface RedisService {
    void blacklistToken(String token, long expirationMs);
    boolean isTokenBlacklisted(String token);
    void save(String key, Object value, long expirationMs);
    Object get(String key);
    void delete(String key);
}
