package com.hoang.lms.security;

import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import java.util.Date;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class LogoutService {

    private final StringRedisTemplate redisTemplate;
    private final JwtService jwtService;

    public void logout(String token) {

        Date expirationDate = jwtService.extractExpiration(token);

        long currentTime = System.currentTimeMillis();
        long ttl = expirationDate.getTime() - currentTime;

        if (ttl > 0) {

            redisTemplate.opsForValue().set(
                    token,
                    "blacklisted",
                    ttl,
                    TimeUnit.MILLISECONDS
            );
        }
    }
}