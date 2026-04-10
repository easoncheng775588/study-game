package com.mathgame.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class LoginRequest {
    @NotBlank(message = "用户名不能为空")
    private String username;

    @NotBlank(message = "密码不能为空")
    private String password;
}

@Data
public class RegisterRequest {
    @NotBlank(message = "用户名不能为空")
    private String username;

    @NotBlank(message = "密码不能为空")
    private String password;

    private String email;

    @NotNull(message = "年级不能为空")
    private Integer gradeLevel;
}

@Data
public class AuthResponse {
    private Long id;
    private String username;
    private String email;
    private Integer gradeLevel;
    private String role;
    private String token;
}
