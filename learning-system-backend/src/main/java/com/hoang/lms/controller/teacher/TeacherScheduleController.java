package com.hoang.lms.controller.teacher;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.response.ClassScheduleResponse;

import com.hoang.lms.dto.response.TeacherScheduleResponse;
import com.hoang.lms.security.UserPrincipal;
import com.hoang.lms.service.ClassRoomService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Controller quản lý các thao tác liên quan đến lịch dạy của Giảng viên.
 * Thuộc dự án CodeSecure Academy.
 */
@RestController
@RequestMapping("/v1/teacher/schedules")
@RequiredArgsConstructor
public class TeacherScheduleController {

    private final ClassRoomService classRoomService;

    /**
     * Lấy toàn bộ lịch dạy của giáo viên hiện tại.
     * Dữ liệu được sắp xếp theo Thứ và Slot học.
     *
     * @param currentUser Thông tin giáo viên đang đăng nhập lấy từ JWT
     * @return Danh sách các buổi dạy dưới dạng ClassScheduleResponse
     */
    @GetMapping("/my-schedules")
    public ResponseEntity<BaseResponse<List<TeacherScheduleResponse>>> getMySchedules(
            @AuthenticationPrincipal UserPrincipal currentUser) { // <-- THÊM CÁI NÀY VÀO TRONG NGOẶC

        List<TeacherScheduleResponse> data = classRoomService.getSchedulesForTeacher(currentUser.getId());
        return ResponseEntity.ok(BaseResponse.success(data, "Lesson schedule successfully downloaded."));
    }
}