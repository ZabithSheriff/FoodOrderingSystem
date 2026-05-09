package com.foodorder.controller;

import com.foodorder.dto.OrderRequest;
import com.foodorder.entity.Order;
import com.foodorder.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService orderService;
    public OrderController(OrderService orderService) { this.orderService = orderService; }

    @PostMapping
    public ResponseEntity<Map<String, Object>> placeOrder(@AuthenticationPrincipal UserDetails user, @Valid @RequestBody OrderRequest request) {
        Order order = orderService.placeOrder(user.getUsername(), request);
        return ResponseEntity.ok(Map.of("id", order.getId(), "status", order.getStatus(), "totalAmount", order.getTotalAmount()));
    }

    @GetMapping("/my")
    public ResponseEntity<List<Order>> myOrders(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(orderService.getUserOrders(user.getUsername()));
    }

    @DeleteMapping("/my/clear")
    public ResponseEntity<Map<String, String>> clearMyOrders(@AuthenticationPrincipal UserDetails user) {
        orderService.clearUserOrders(user.getUsername());
        return ResponseEntity.ok(Map.of("message", "Order history cleared"));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Order>> allOrders() { return ResponseEntity.ok(orderService.getAllOrders()); }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrder(@PathVariable Long id) { return ResponseEntity.ok(orderService.getOrderById(id)); }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> updateStatus(@PathVariable Long id, @RequestParam String status) {
        Order order = orderService.updateOrderStatus(id, status);
        return ResponseEntity.ok(Map.of("id", order.getId(), "status", order.getStatus()));
    }

    @DeleteMapping("/admin/clear")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, String>> clearAllOrders() {
        orderService.clearAllOrders();
        return ResponseEntity.ok(Map.of("message", "All order history cleared"));
    }

    @DeleteMapping("/admin/user/{userId}/clear")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, String>> clearUserOrdersById(@PathVariable Long userId) {
        orderService.clearUserOrdersById(userId);
        return ResponseEntity.ok(Map.of("message", "User order history cleared"));
    }
}
