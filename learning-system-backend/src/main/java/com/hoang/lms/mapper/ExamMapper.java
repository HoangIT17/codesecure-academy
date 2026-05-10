package com.hoang.lms.mapper;

import com.hoang.lms.dto.request.ExamConfigDTO;
import com.hoang.lms.dto.response.ExamDetailResponse; // 🌟 Nhớ import cái này
import com.hoang.lms.dto.response.ExamResponse;
import com.hoang.lms.entity.Exam;
import com.hoang.lms.entity.Question; // 🌟 Import Entity Question
import org.mapstruct.*;

import java.util.List;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring", uses = {QuestionMapper.class})
public interface ExamMapper {

    Exam toEntity(ExamConfigDTO dto);

    @Mapping(target = "classId", source = "classroom.id")
    @Mapping(target = "totalQuestions", expression = "java(exam.getQuestions() != null ? exam.getQuestions().size() : 0)")
    ExamResponse toResponse(Exam exam);

    // 🌟 THÊM HÀM NÀY ĐỂ HẾT LỖI "Cannot resolve method"
    @Mapping(target = "classId", source = "classroom.id")
    // MapStruct sẽ tự dùng QuestionMapper để map List<Question> sang List<QuestionResponse>
    @Mapping(target = "questions", source = "questions")
    // Dùng expression để lấy danh sách ID cho nhanh
    @Mapping(target = "questionIds", expression = "java(mapQuestionToIds(exam.getQuestions()))")
    ExamDetailResponse toDetailResponse(Exam exam);

    void updateEntityFromDto(ExamConfigDTO dto, @MappingTarget Exam entity);

    // 🌟 Hàm hỗ trợ để lấy danh sách ID (Dùng trong expression ở trên)
    default List<Long> mapQuestionToIds(List<Question> questions) {
        if (questions == null) return null;
        return questions.stream().map(Question::getId).collect(Collectors.toList());
    }

    @AfterMapping
    default void linkQuestions(@MappingTarget Exam exam) {
        if (exam.getQuestions() != null) {
            exam.getQuestions().forEach(question -> question.setExam(exam));
        }
    }
}