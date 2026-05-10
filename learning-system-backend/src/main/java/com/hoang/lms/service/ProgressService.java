package com.hoang.lms.service;

import com.hoang.lms.common.BaseResponse;

public interface ProgressService {
    BaseResponse<String> completeLesson(Long userId, Long lessonId);
}