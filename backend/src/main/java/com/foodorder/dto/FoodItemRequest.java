package com.foodorder.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
public class FoodItemRequest {
    @NotBlank private String name;
    private String description;
    @NotNull @Positive private Double price;
    private String imageUrl;
    @NotNull private Long categoryId;
    private String status; 
}
