package com.hoang.lms.mapper;

import com.hoang.lms.dto.response.ExamResultSummaryResponse;
import com.hoang.lms.dto.response.ExamResultDetailResponse;
import com.hoang.lms.entity.ExamResult;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ExamResultMapper {

    @Mapping(source = "student.fullName", target = "studentName")
    @Mapping(source = "student.username", target = "studentCode")
    @Mapping(source = "id", target = "resultId")
    ExamResultSummaryResponse toSummaryResponse(ExamResult entity);

    @Mapping(source = "student.fullName", target = "studentName")
    @Mapping(source = "exam.title", target = "examTitle")
        // Lưu ý: Trường 'details' trong DTO sẽ được xử lý thủ công ở Service
        // vì dữ liệu studentAnswers thường lưu dạng JSON/String trong DB.
    ExamResultDetailResponse toDetailResponse(ExamResult entity);
}