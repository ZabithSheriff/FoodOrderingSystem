package com.foodorder.controller;

import com.foodorder.dto.FoodItemRequest;
import com.foodorder.entity.FoodItem;
import com.foodorder.service.FoodItemService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/food")
public class FoodController {
    private final FoodItemService foodItemService;
    public FoodController(FoodItemService foodItemService) { this.foodItemService = foodItemService; }

    @GetMapping
    public ResponseEntity<List<FoodItem>> getAll() { return ResponseEntity.ok(foodItemService.getAllFoodItems()); }

    @GetMapping("/{id}")
    public ResponseEntity<FoodItem> getById(@PathVariable Long id) { return ResponseEntity.ok(foodItemService.getFoodItemById(id)); }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<FoodItem>> getByCategory(@PathVariable Long categoryId) {
        return ResponseEntity.ok(foodItemService.getFoodItemsByCategory(categoryId));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<FoodItem> create(@Valid @RequestBody FoodItemRequest request) {
        return ResponseEntity.ok(foodItemService.createFoodItem(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<FoodItem> update(@PathVariable Long id, @Valid @RequestBody FoodItemRequest request) {
        return ResponseEntity.ok(foodItemService.updateFoodItem(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        foodItemService.deleteFoodItem(id);
        return ResponseEntity.noContent().build();
    }
}
