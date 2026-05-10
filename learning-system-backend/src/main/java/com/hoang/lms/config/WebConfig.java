package com.hoang.lms.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Cấu hình này bảo Spring Boot:
        // "Khi có ai gọi link bắt đầu bằng /uploads/... thì hãy vào thư mục 'uploads' trên ổ cứng để lấy file trả về cho họ nhé!"
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:uploads/");
    }
}
