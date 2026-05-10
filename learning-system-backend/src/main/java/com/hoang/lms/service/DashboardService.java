package com.hoang.lms.service;

import com.hoang.lms.dto.request.DashboardStatsDTO;

public interface DashboardService {
    DashboardStatsDTO getSystemStats();
}