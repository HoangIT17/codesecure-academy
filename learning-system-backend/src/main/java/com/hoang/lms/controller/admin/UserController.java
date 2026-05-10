package com.hoang.lms.controller.admin;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.request.UserCreateRequest;
import com.hoang.lms.dto.request.UserSearchFilter;
import com.hoang.lms.dto.request.UserUpdateRequest;
import com.hoang.lms.dto.response.user.UserResponse;
import com.hoang.lms.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<UserResponse>> create(@RequestBody UserCreateRequest request) {
        UserResponse data = userService.createUser(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(BaseResponse.success(data, "User created successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<UserResponse>> update(
            @PathVariable Long id,
            @RequestBody UserUpdateRequest request) {
        UserResponse data = userService.updateUser(id, request);
        return ResponseEntity.ok(BaseResponse.success(data, "User updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<Void>> delete(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok(BaseResponse.success(null, "User deleted successfully"));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<UserResponse>> getById(@PathVariable Long id) {
        UserResponse data = userService.getUserById(id);
        return ResponseEntity.ok(BaseResponse.success(data, "Get user details successfully"));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN')")
    public ResponseEntity<BaseResponse<Page<UserResponse>>> getUsers(
            Pageable pageable,
            UserSearchFilter filter) {

        Page<UserResponse> data = userService.getAllUsers(pageable, filter);

        return ResponseEntity.ok(BaseResponse.success(data, "Get users successfully"));
    }

    @PostMapping("/import")
    public ResponseEntity<?> importUsers(@RequestParam("file") MultipartFile file) {
        try {
            userService.importUsersFromExcel(file);
            return ResponseEntity.ok("Import thành công!");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Lỗi xử lý file: " + e.getMessage());
        }
    }
}