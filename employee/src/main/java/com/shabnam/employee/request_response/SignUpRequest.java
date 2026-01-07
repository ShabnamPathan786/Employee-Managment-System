package com.shabnam.employee.request_response;

import com.shabnam.employee.entity.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record SignUpRequest(
        @Email(message="Invalid email format")
        @NotBlank(message="Email is Required")
        String username,
        @Size(min=6,message="Password must be atleast 6 character")
        @NotBlank(message="Password is Required")
        String password,
        @NotNull(message = "Role is required")
        User.Role role,
        String accessCode) {


}
