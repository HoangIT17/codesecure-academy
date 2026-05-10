package com.hoang.lms.service.impl;

import com.hoang.lms.dto.request.DashboardStatsDTO;
import com.hoang.lms.enums.Role;
import com.hoang.lms.repository.CourseRepository;
import com.hoang.lms.repository.PaymentRepository;
import com.hoang.lms.repository.UserRepository;
import com.hoang.lms.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class DashboardServiceImpl implements DashboardService {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final PaymentRepository paymentRepository;

    @Override
    public DashboardStatsDTO getSystemStats() {
        long students = userRepository.countByRole(Role.STUDENT);
        long teachers = userRepository.countByRole(Role.TEACHER);
        long courses = courseRepository.count();

        // Lấy doanh thu từ Repository
        Double revenue = paymentRepository.sumSuccessfulPayments();

        return new DashboardStatsDTO(
                students,
                teachers,
                courses,
                revenue != null ? revenue : 0.0
        );
    }
}
