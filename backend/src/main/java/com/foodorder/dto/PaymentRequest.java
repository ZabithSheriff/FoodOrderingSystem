package com.foodorder.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
public class PaymentRequest {
    @NotNull private Long orderId;
    @NotBlank private String paymentMethod;
}
