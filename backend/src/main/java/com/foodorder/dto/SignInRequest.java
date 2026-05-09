package com.foodorder.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
public class SignInRequest {
    @Email @NotBlank private String email;
    @NotBlank private String password;
}
