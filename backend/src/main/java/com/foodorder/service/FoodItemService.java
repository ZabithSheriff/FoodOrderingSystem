package com.foodorder.service;

import com.foodorder.dto.FoodItemRequest;
import com.foodorder.entity.*;
import com.foodorder.enums.FoodStatus;
import com.foodorder.exception.ResourceNotFoundException;
import com.foodorder.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FoodItemService {
    private static final Logger log = LoggerFactory.getLogger(FoodItemService.class);
    private final FoodItemRepository foodItemRepository;
    private final CategoryRepository categoryRepository;

    public FoodItemService(FoodItemRepository foodItemRepository, CategoryRepository categoryRepository) {
        this.foodItemRepository = foodItemRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<FoodItem> getAllFoodItems() {
        return foodItemRepository.findAll();
    }

    public FoodItem getFoodItemById(Long id) {
        return foodItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Food item not found: " + id));
    }

    public List<FoodItem> getFoodItemsByCategory(Long categoryId) {
        return foodItemRepository.findByCategoryId(categoryId);
    }

    public FoodItem createFoodItem(FoodItemRequest request) {
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + request.getCategoryId()));
        FoodStatus status = "OUT_OF_STOCK".equalsIgnoreCase(request.getStatus()) ? FoodStatus.OUT_OF_STOCK : FoodStatus.AVAILABLE;
        FoodItem item = FoodItem.builder()
                .name(request.getName()).description(request.getDescription())
                .price(request.getPrice()).imageUrl(request.getImageUrl())
                .status(status).category(category).build();
        log.info("Food item created: {}", item.getName());
        return foodItemRepository.save(item);
    }

    public FoodItem updateFoodItem(Long id, FoodItemRequest request) {
        FoodItem item = getFoodItemById(id);
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
        item.setName(request.getName());
        item.setDescription(request.getDescription());
        item.setPrice(request.getPrice());
        item.setImageUrl(request.getImageUrl());
        item.setCategory(category);
        if (request.getStatus() != null) {
            item.setStatus("OUT_OF_STOCK".equalsIgnoreCase(request.getStatus()) ? FoodStatus.OUT_OF_STOCK : FoodStatus.AVAILABLE);
        }
        return foodItemRepository.save(item);
    }

    public void deleteFoodItem(Long id) {
        FoodItem item = getFoodItemById(id);
        foodItemRepository.delete(item);
        log.info("Food item deleted: {}", id);
    }
}
