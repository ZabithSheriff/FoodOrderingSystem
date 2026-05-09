package com.foodorder.service;

import com.foodorder.dto.CategoryRequest;
import com.foodorder.entity.Category;
import com.foodorder.exception.*;
import com.foodorder.repository.CategoryRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CategoryService {
    private static final Logger log = LoggerFactory.getLogger(CategoryService.class);
    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public Category getCategoryById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
    }

    public Category createCategory(CategoryRequest request) {
        if (categoryRepository.existsByName(request.getName())) {
            throw new BadRequestException("Category already exists: " + request.getName());
        }
        Category cat = Category.builder().name(request.getName()).description(request.getDescription()).build();
        log.info("Category created: {}", cat.getName());
        return categoryRepository.save(cat);
    }

    public Category updateCategory(Long id, CategoryRequest request) {
        Category cat = getCategoryById(id);
        cat.setName(request.getName());
        cat.setDescription(request.getDescription());
        return categoryRepository.save(cat);
    }

    public void deleteCategory(Long id) {
        Category cat = getCategoryById(id);
        categoryRepository.delete(cat);
        log.info("Category deleted: {}", id);
    }
}
