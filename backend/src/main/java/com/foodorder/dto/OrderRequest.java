package com.foodorder.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
public class OrderRequest {
    @NotBlank private String deliveryAddress;
    @NotBlank private String paymentMethod;
}
