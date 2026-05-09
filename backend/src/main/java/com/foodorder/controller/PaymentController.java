package com.foodorder.controller;

import com.foodorder.entity.Payment;
import com.foodorder.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentService paymentService;
    public PaymentController(PaymentService paymentService) { this.paymentService = paymentService; }

    @GetMapping("/order/{orderId}")
    public ResponseEntity<Payment> getByOrder(@PathVariable Long orderId) {
        return ResponseEntity.ok(paymentService.getPaymentByOrderId(orderId));
    }

    @PostMapping("/order/{orderId}/process")
    public ResponseEntity<Payment> processPayment(@PathVariable Long orderId) {
        return ResponseEntity.ok(paymentService.processPayment(orderId));
    }

    @PostMapping("/order/{orderId}/fail")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Payment> failPayment(@PathVariable Long orderId) {
        return ResponseEntity.ok(paymentService.failPayment(orderId));
    }
}
