package com.hoang.lms.service.impl;

import com.hoang.lms.dto.request.UserCreateRequest;
import com.hoang.lms.enums.Role;
import com.hoang.lms.dto.request.UserSearchFilter;
import com.hoang.lms.dto.request.UserUpdateRequest;
import com.hoang.lms.dto.request.user.UserImportRequest;
import com.hoang.lms.dto.response.user.UserResponse;
import com.hoang.lms.entity.User;
import com.hoang.lms.enums.Role;
import com.hoang.lms.enums.UserStatus;
import com.hoang.lms.mapper.UserMapper;
import com.hoang.lms.repository.UserRepository;
import com.hoang.lms.service.EmailService;
import com.hoang.lms.service.UserService;
import com.hoang.lms.specification.UserSpecification;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import java.io.IOException;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;


    private void processAndSaveUser(User user) {
        String rawPassword = UUID.randomUUID().toString().substring(0, 8);

        emailService.sendAccountInfoEmail(
                user.getEmail().trim(),
                user.getFullName(),
                user.getUsername(),
                rawPassword
        );
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setStatus(UserStatus.ACTIVE);
        user.setIsFirstLogin(true);

        userRepository.save(user);
    }

    @Override
    @Transactional
    public UserResponse createUser(UserCreateRequest request) {
        if (userRepository.existsByUsername(request.getUsername()))
            throw new RuntimeException("Username already exists!");
        if (userRepository.existsByEmail(request.getEmail()))
            throw new RuntimeException("Email already exists!");

        User user = userMapper.toUser(request);
        processAndSaveUser(user);

        return userMapper.toUserResponse(user);
    }

    // --- TẠO QUA EXCEL ---
    @Override
    @Transactional
    public void importUsersFromExcel(MultipartFile file) throws IOException {
        try (Workbook workbook = new XSSFWorkbook(file.getInputStream())) {
            Sheet sheet = workbook.getSheetAt(0);
            for (Row row : sheet) {
                if (row.getRowNum() == 0) continue; // Bỏ qua Header

                // Kiểm tra nếu dòng trống thì bỏ qua
                String username = getCellValue(row.getCell(0));
                if (username.isEmpty()) continue;

                User user = new User();
                user.setUsername(username);
                user.setFullName(getCellValue(row.getCell(1)));
                user.setEmail(getCellValue(row.getCell(2)));

                // Xử lý Role an toàn
                String roleStr = getCellValue(row.getCell(3)).toUpperCase().trim();
                user.setRole(Role.valueOf(roleStr));

                processAndSaveUser(user);
            }
        }
    }

    // --- HÀM ĐỌC CELL EXCEL AN TOÀN ---
    private String getCellValue(Cell cell) {
        if (cell == null) return "";
        switch (cell.getCellType()) {
            case STRING: return cell.getStringCellValue().trim();
            case NUMERIC: return String.valueOf((long) cell.getNumericCellValue());
            default: return "";
        }
    }

    @Override
    @Transactional
    public UserResponse updateUser(Long id, UserUpdateRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setFullName(request.getFullName());
        user.setPhone(request.getPhone());
        user.setStatus(UserStatus.valueOf(request.getStatus()));
        user.setRole(Role.valueOf(request.getRole()));

        return userMapper.toUserResponse(userRepository.save(user));
    }

    @Override
    @Transactional
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id))
            throw new RuntimeException("User not found");
        userRepository.deleteById(id);
    }

    @Override
    public UserResponse getUserById(Long id) {
        return userRepository.findById(id)
                .map(userMapper::toUserResponse)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<UserResponse> getAllUsers(Pageable pageable, UserSearchFilter filter) {
        Specification<User> spec = Specification.where(null);

        if (filter != null) {
            if (StringUtils.hasText(filter.getKeyword())) {
                spec = spec.and(UserSpecification.hasKeyword(filter.getKeyword()));
            }
            if (StringUtils.hasText(filter.getRole())) {
                spec = spec.and(UserSpecification.hasRole(filter.getRole()));
            }
            if (StringUtils.hasText(filter.getStatus())) {
                spec = spec.and(UserSpecification.hasStatus(filter.getStatus()));
            }
        }

        return userRepository.findAll(spec, pageable)
                .map(userMapper::toUserResponse);
    }
}