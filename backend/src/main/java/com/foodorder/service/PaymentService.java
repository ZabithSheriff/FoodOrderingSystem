package com.foodorder.service;

import com.foodorder.entity.*;
import com.foodorder.enums.PaymentStatus;
import com.foodorder.exception.ResourceNotFoundException;
import com.foodorder.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
public class PaymentService {
    private static final Logger log = LoggerFactory.getLogger(PaymentService.class);
    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;

    public PaymentService(PaymentRepository paymentRepository, OrderRepository orderRepository) {
        this.paymentRepository = paymentRepository;
        this.orderRepository = orderRepository;
    }

    public Payment getPaymentByOrderId(Long orderId) {
        return paymentRepository.findByOrderId(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found for order: " + orderId));
    }

    public Payment processPayment(Long orderId) {
        Payment payment = getPaymentByOrderId(orderId);
        payment.setStatus(PaymentStatus.COMPLETED);
        payment.setPaidAt(LocalDateTime.now());
        log.info("Payment completed for order: {}", orderId);
        return paymentRepository.save(payment);
    }

    public Payment failPayment(Long orderId) {
        Payment payment = getPaymentByOrderId(orderId);
        payment.setStatus(PaymentStatus.FAILED);
        return paymentRepository.save(payment);
    }
}
