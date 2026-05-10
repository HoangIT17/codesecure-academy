package com.hoang.lms.controller.admin;

import com.hoang.lms.dto.request.DashboardStatsDTO;
import com.hoang.lms.enums.Role;
import com.hoang.lms.repository.CourseRepository;
import com.hoang.lms.repository.PaymentRepository;
import com.hoang.lms.repository.UserRepository;
import com.hoang.lms.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/admin/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDTO> getStats() {
        return ResponseEntity.ok(dashboardService.getSystemStats());
    }
}
