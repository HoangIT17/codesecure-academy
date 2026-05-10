package com.hoang.lms.mapper;

import com.hoang.lms.dto.request.PaymentRequest;
import com.hoang.lms.dto.response.CourseResponse;
import com.hoang.lms.entity.Course;
import com.hoang.lms.entity.Payment;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ShoppingMapper {

    // Chuyển từ Course Entity sang CourseResponse DTO (Hoàng đã có DTO này)
    @Mapping(target = "creatorName", source = "creator.fullName") // 🌟 Lấy fullName của User gán vào creatorName
    CourseResponse toCourseResponse(Course course);


    // Chuyển từ PaymentRequest sang Payment Entity (Khởi tạo ban đầu)
    @Mapping(target = "status", constant = "PENDING")
    @Mapping(target = "student", ignore = true) // Sẽ gán thủ công từ SecurityContext
    @Mapping(target = "course", ignore = true)
    Payment toPayment(PaymentRequest request);

    // Có thể thêm các method khác nếu cần...
}
