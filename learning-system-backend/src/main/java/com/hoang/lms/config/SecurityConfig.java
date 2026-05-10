package com.hoang.lms.config; // Nhớ check package name

import com.hoang.lms.security.*;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.*;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final CustomUserDetailsService userDetailsService;

    private static final String[] PUBLIC_URLS = {
            "/v1/auth/login",
            "/v1/auth/refresh-token",
            "/v1/auth/forgot-password",
            "/v1/auth/reset-password",
            "/v1/auth/first-login",
            "/v1/certificates/verify/**",
            "/swagger-ui/**",
            "/v3/api-docs/**",
            "/v3/api-docs",
            "/v1/chatbot/**",
            "/ws/**"
    };

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        // 1. PUBLIC URLS: Ai cũng vào được (Login, Swagger, v.v.)
                        .requestMatchers(PUBLIC_URLS).permitAll()
                        .requestMatchers("/uploads/**").permitAll()

                        // 2. AUTHENTICATED: Đã login là được dùng (Đổi pass, thông tin cá nhân)
                        .requestMatchers("/v1/auth/change-password", "/v1/auth/first-login-change-password").authenticated()
                        .requestMatchers("/v1/users/profile/**").authenticated()

                        // 3. CHAT MODULE: Teacher & Student dùng chung để trao đổi
                        .requestMatchers("/v1/messages/**", "/v1/chat-groups/**").hasAnyRole("TEACHER", "STUDENT", "ADMIN")

                        // 4. DOCUMENTS (Tài liệu): Teacher upload, Student xem
                        .requestMatchers("/v1/documents/upload/**").hasRole("TEACHER")
                        .requestMatchers("/v1/documents/manage/**").hasRole("TEACHER")
                        .requestMatchers("/v1/documents/**").hasAnyRole("TEACHER", "STUDENT", "ADMIN")

                        // 5. EXAM RESULTS (Kết quả thi): Phân quyền xem cụ thể
                        .requestMatchers("/v1/exam-results/my-results").hasRole("STUDENT")
                        .requestMatchers("/v1/exam-results/class/**").hasAnyRole("TEACHER", "ADMIN")
                        .requestMatchers("/v1/exam-results/**").hasRole("ADMIN")

                        // 6. ROLE-SPECIFIC: Phân vùng quản lý chính
                        .requestMatchers("/v1/admin/chatbot/**").hasRole("ADMIN")
                        .requestMatchers("/v1/admin/**").hasRole("ADMIN")
                        .requestMatchers("/v1/users/**").hasRole("ADMIN")

                        .requestMatchers("/v1/teacher/schedules/**").hasAnyRole("TEACHER", "ADMIN")
                        .requestMatchers("/v1/teacher/**").hasAnyRole("TEACHER", "ADMIN")
                        .requestMatchers("/v1/student/**").hasRole("STUDENT")

                        // 7. REMAINING: Tất cả các request còn lại phải login
                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOriginPatterns(List.of("http://localhost:*"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        config.setExposedHeaders(List.of("Authorization"));
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }
}