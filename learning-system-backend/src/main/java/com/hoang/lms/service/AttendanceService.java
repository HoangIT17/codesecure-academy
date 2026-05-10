package com.hoang.lms.service;

import com.hoang.lms.dto.request.AttendanceBatchRequest;
import com.hoang.lms.dto.request.WeeklyScheduleDTO;
import com.hoang.lms.dto.response.AttendanceResponseDTO;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceService {
    void saveOrUpdateAttendance(AttendanceBatchRequest request);
    List<AttendanceResponseDTO> getAttendanceHistory(Long scheduleId, LocalDate date);
    List<WeeklyScheduleDTO> getSchedulesByUsername(String username);

}