package com.hoang.lms.controller.teacher;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.request.AttendanceBatchRequest;
import com.hoang.lms.dto.request.WeeklyScheduleDTO;
import com.hoang.lms.dto.response.AttendanceResponseDTO;
import com.hoang.lms.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/v1/teacher/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    /**
     * API 1: Điểm danh hoặc Chỉnh sửa điểm danh hàng loạt
     * Nếu bản ghi (Schedule + Student + Date) đã tồn tại -> Tự động Update
     * Nếu chưa có -> Tự động Create
     */
    @PostMapping("/submit")
    public ResponseEntity<BaseResponse<Void>> submitAttendance(@RequestBody AttendanceBatchRequest request) {
        attendanceService.saveOrUpdateAttendance(request);
        return ResponseEntity.ok(BaseResponse.success(null, "Attendance processed successfully"));
    }

    /**
     * API 2: Lấy danh sách đã điểm danh để xem hoặc sửa
     * URL ví dụ: /v1/teacher/attendance/history?scheduleId=1&date=2026-04-12
     */
    @GetMapping("/history")
    public ResponseEntity<BaseResponse<List<AttendanceResponseDTO>>> getHistory(
            @RequestParam Long scheduleId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {

        List<AttendanceResponseDTO> data = attendanceService.getAttendanceHistory(scheduleId, date);
        return ResponseEntity.ok(BaseResponse.success(data, "Attendance history retrieved"));
    }


    /**
     * API 3: Lấy lịch dạy theo tuần của giảng viên (Không fix cứng ID)
     * URL ví dụ: /v1/teacher/attendance/schedules/weekly?startDate=2026-04-13&endDate=2026-04-19
     */
    @GetMapping("/schedules/weekly")
    public ResponseEntity<BaseResponse<List<WeeklyScheduleDTO>>> getMySchedules() {

        // 1. Bốc username (email) từ Token đang đăng nhập
        String currentUsername = SecurityContextHolder.getContext().getAuthentication().getName();

        // 2. Gọi Service lấy danh sách lịch dạy dựa trên username
        List<WeeklyScheduleDTO> data = attendanceService.getSchedulesByUsername(currentUsername);

        return ResponseEntity.ok(BaseResponse.success(data, "Schedules retrieved successfully for: " + currentUsername));
    }
}