package com.hoang.lms.security;

import com.hoang.lms.service.RedisService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
@Slf4j
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final CustomUserDetailsService userDetailsService;
    private final RedisService redisService;

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain
    ) throws ServletException, IOException {

        // 1. Extract Authorization Header
        final String authHeader = request.getHeader("Authorization");
        final String token;
        final String userEmail;

        // 2. Validate Authorization Header format
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        token = authHeader.substring(7);

        // 🛡️ CRITICAL FIX: Handle cases where Frontend sends "null" or "undefined" strings
        if (token.isEmpty() || "null".equalsIgnoreCase(token) || "undefined".equalsIgnoreCase(token)) {
            log.warn("LMS_AUTH_LOG: Received empty or null token string. Path: {}", request.getServletPath());
            filterChain.doFilter(request, response);
            return;
        }

        try {
            // 3. Check Redis Blacklist (Prevent reuse of logged-out tokens)
            if (redisService.isTokenBlacklisted(token)) {
                log.warn("LMS_AUTH_LOG: Access denied - Token is blacklisted: {}", token);
                handleErrorResponse(response, "Unauthorized: Token has been invalidated", HttpServletResponse.SC_UNAUTHORIZED);
                return;
            }

            // 4. Extract User Email from JWT
            userEmail = jwtService.extractEmail(token);

            // 5. Authenticate if email is present and security context is empty
            if (userEmail != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                UserDetails userDetails = this.userDetailsService.loadUserByUsername(userEmail);

                // 6. Final JWT validation (Signature and Expiration)
                if (jwtService.isTokenValid(token, userDetails)) {
                    UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                            userDetails,
                            null,
                            userDetails.getAuthorities()
                    );

                    authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                    SecurityContextHolder.getContext().setAuthentication(authToken);

                    log.info("LMS_AUTH_LOG: Authentication Successful | User: {} | Authorities: {}", userEmail, userDetails.getAuthorities());
                }
            }
        } catch (Exception e) {
            log.error("LMS_AUTH_LOG: JWT processing failed -> Error: {} | Token: {}", e.getMessage(), token);
            handleErrorResponse(response, "Invalid Token format or signature", HttpServletResponse.SC_UNAUTHORIZED);
            return;
        }

        // 7. Proceed to next filter
        filterChain.doFilter(request, response);
    }

    /**
     * Helper method to return standardized JSON error responses
     */
    private void handleErrorResponse(HttpServletResponse response, String message, int status) throws IOException {
        response.setStatus(status);
        response.setContentType("application/json;charset=UTF-8");
        // Using a clean JSON format for the frontend to parse easily
        response.getWriter().write(String.format("{\"error\": \"%s\", \"status\": %d}", message, status));
    }
}