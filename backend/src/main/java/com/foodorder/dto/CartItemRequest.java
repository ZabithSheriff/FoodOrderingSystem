package com.foodorder.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
public class CartItemRequest {
    @NotNull private Long foodItemId;
    @NotNull @Positive private Integer quantity;
}
