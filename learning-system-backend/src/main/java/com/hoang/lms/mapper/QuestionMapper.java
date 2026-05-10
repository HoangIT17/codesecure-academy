package com.hoang.lms.mapper;

import com.hoang.lms.dto.request.QuestionDTO;
import com.hoang.lms.entity.Question;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

@Mapper(componentModel = "spring")
public interface QuestionMapper {
    // Nếu tên trường ở DTO và Entity đều là 'type', MapStruct sẽ tự gọi Enum.valueOf()
    Question toEntity(QuestionDTO dto);

    QuestionDTO toDto(Question question);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntityFromDto(QuestionDTO dto, @MappingTarget Question entity);
}