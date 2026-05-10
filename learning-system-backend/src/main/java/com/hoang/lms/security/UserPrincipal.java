package com.hoang.lms.security;

import com.hoang.lms.entity.User; // Import entity User của bạn
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Collections;
import java.util.List;

@Getter
@AllArgsConstructor
public class UserPrincipal implements UserDetails {

    // Đây chính là cái ID mà TeacherScheduleController gọi ban nãy
    private Long id;

    private String username; // Có thể dùng email thay thế nếu dự án đăng nhập bằng email

    private String password;

    // Quyền của người dùng (Ví dụ: ROLE_TEACHER, ROLE_STUDENT)
    private Collection<? extends GrantedAuthority> authorities;

    /**
     * Hàm dùng để build UserPrincipal từ Entity User trong Database
     */
    public static UserPrincipal create(User user) {
        // Chuyển Enum Role của User thành GrantedAuthority của Spring Security
        // Trong hàm public static UserPrincipal create(User user)
        List<GrantedAuthority> authorities = Collections.singletonList(
                new SimpleGrantedAuthority("ROLE_" + user.getRole().name().toUpperCase()) // Thêm .toUpperCase()
        );

        return new UserPrincipal(
                user.getId(),
                user.getEmail(), // Lưu ý: Nếu Hoàng dùng username để đăng nhập thì đổi thành user.getUsername()
                user.getPassword(),
                authorities
        );
    }

    // =======================================================
    // CÁC HÀM BẮT BUỘC CỦA USERDETAILS (Mặc định cho trả về true hết)
    // =======================================================

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return authorities;
    }

    @Override
    public String getPassword() {
        return password;
    }

    @Override
    public String getUsername() {
        return username;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true; // Nếu Hoàng có trường "status" (đang khóa/hoạt động) thì check ở đây
    }
}