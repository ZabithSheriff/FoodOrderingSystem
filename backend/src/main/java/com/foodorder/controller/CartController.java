package com.foodorder.controller;

import com.foodorder.dto.CartItemRequest;
import com.foodorder.entity.Cart;
import com.foodorder.service.CartService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {
    private final CartService cartService;
    public CartController(CartService cartService) { this.cartService = cartService; }

    @GetMapping
    public ResponseEntity<Cart> getCart(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(cartService.getCartByEmail(user.getUsername()));
    }

    @PostMapping("/add")
    public ResponseEntity<Cart> addItem(@AuthenticationPrincipal UserDetails user, @Valid @RequestBody CartItemRequest request) {
        return ResponseEntity.ok(cartService.addToCart(user.getUsername(), request));
    }

    @PutMapping("/item/{itemId}")
    public ResponseEntity<Cart> updateItem(@AuthenticationPrincipal UserDetails user,
                                            @PathVariable Long itemId, @Valid @RequestBody CartItemRequest request) {
        return ResponseEntity.ok(cartService.updateCartItem(user.getUsername(), itemId, request));
    }

    @DeleteMapping("/item/{itemId}")
    public ResponseEntity<Cart> removeItem(@AuthenticationPrincipal UserDetails user, @PathVariable Long itemId) {
        return ResponseEntity.ok(cartService.removeCartItem(user.getUsername(), itemId));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<Cart> clearCart(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(cartService.clearCart(user.getUsername()));
    }
}
