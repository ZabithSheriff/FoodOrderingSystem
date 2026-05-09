package com.foodorder.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
public class SignUpRequest {
    @NotBlank private String name;
    @Email @NotBlank private String email;
    @NotBlank @Size(min = 6) private String password;
    @NotBlank private String phone;
    private String role; // ADMIN or CUSTOMER, defaults to CUSTOMER
}
