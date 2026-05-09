package com.foodorder.service;

import com.foodorder.dto.CartItemRequest;
import com.foodorder.entity.*;
import com.foodorder.exception.*;
import com.foodorder.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class CartService {
    private static final Logger log = LoggerFactory.getLogger(CartService.class);
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final FoodItemRepository foodItemRepository;
    private final UserRepository userRepository;

    public CartService(CartRepository cartRepository, CartItemRepository cartItemRepository,
                       FoodItemRepository foodItemRepository, UserRepository userRepository) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.foodItemRepository = foodItemRepository;
        this.userRepository = userRepository;
    }

    public Cart getCartByEmail(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));
    }

    public Cart addToCart(String email, CartItemRequest request) {
        Cart cart = getCartByEmail(email);
        FoodItem foodItem = foodItemRepository.findById(request.getFoodItemId())
                .orElseThrow(() -> new ResourceNotFoundException("Food item not found"));
        cartItemRepository.findByCartIdAndFoodItemId(cart.getId(), foodItem.getId())
                .ifPresentOrElse(existing -> {
                    existing.setQuantity(existing.getQuantity() + request.getQuantity());
                    cartItemRepository.save(existing);
                }, () -> {
                    CartItem item = CartItem.builder().cart(cart).foodItem(foodItem).quantity(request.getQuantity()).build();
                    cartItemRepository.save(item);
                });
        log.info("Item added to cart for user: {}", email);
        return cartRepository.findById(cart.getId()).orElseThrow();
    }

    public Cart updateCartItem(String email, Long cartItemId, CartItemRequest request) {
        Cart cart = getCartByEmail(email);
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));
        if (!item.getCart().getId().equals(cart.getId())) throw new BadRequestException("Cart item does not belong to this user");
        item.setQuantity(request.getQuantity());
        cartItemRepository.save(item);
        return cartRepository.findById(cart.getId()).orElseThrow();
    }

    public Cart removeCartItem(String email, Long cartItemId) {
        Cart cart = getCartByEmail(email);
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));
        if (!item.getCart().getId().equals(cart.getId())) throw new BadRequestException("Cart item does not belong to this user");
        cartItemRepository.delete(item);
        return cartRepository.findById(cart.getId()).orElseThrow();
    }

    public Cart clearCart(String email) {
        Cart cart = getCartByEmail(email);
        cart.getCartItems().clear();
        return cartRepository.save(cart);
    }
}
