package com.foodorder.repository;

import com.foodorder.entity.FoodItem;
import com.foodorder.enums.FoodStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FoodItemRepository extends JpaRepository<FoodItem, Long> {
    List<FoodItem> findByCategoryId(Long categoryId);
    List<FoodItem> findByStatus(FoodStatus status);
}
