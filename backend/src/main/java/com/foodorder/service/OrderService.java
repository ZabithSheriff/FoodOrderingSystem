package com.foodorder.service;

import com.foodorder.dto.OrderRequest;
import com.foodorder.entity.*;
import com.foodorder.enums.*;
import com.foodorder.exception.*;
import com.foodorder.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class OrderService {
    private static final Logger log = LoggerFactory.getLogger(OrderService.class);
    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final PaymentRepository paymentRepository;

    public OrderService(OrderRepository orderRepository, CartRepository cartRepository,
                        CartItemRepository cartItemRepository, UserRepository userRepository,
                        PaymentRepository paymentRepository) {
        this.orderRepository = orderRepository;
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.userRepository = userRepository;
        this.paymentRepository = paymentRepository;
    }

    @Transactional
    public Order placeOrder(String email, OrderRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));

        if (cart.getCartItems().isEmpty()) throw new BadRequestException("Cart is empty");

        List<OrderItem> orderItems = cart.getCartItems().stream().map(ci -> OrderItem.builder()
                .foodItem(ci.getFoodItem())
                .quantity(ci.getQuantity())
                .price(ci.getFoodItem().getPrice())
                .build()).collect(Collectors.toList());

        double total = orderItems.stream().mapToDouble(oi -> oi.getPrice() * oi.getQuantity()).sum();

        Order order = Order.builder()
                .user(user).orderItems(orderItems).status(OrderStatus.PLACED)
                .totalAmount(total).deliveryAddress(request.getDeliveryAddress())
                .createdAt(LocalDateTime.now())
                .hiddenFromAdmin(false).hiddenFromUser(false)
                .build();

        orderItems.forEach(oi -> oi.setOrder(order));
        Order saved = orderRepository.save(order);

        Payment payment = Payment.builder()
                .order(saved).amount(total)
                .status(PaymentStatus.PENDING).paymentMethod(request.getPaymentMethod())
                .build();
        paymentRepository.save(payment);

        List<CartItem> itemsToDelete = new ArrayList<>(cart.getCartItems());
        cart.getCartItems().clear();
        cartRepository.save(cart);
        cartItemRepository.deleteAll(itemsToDelete);

        log.info("Order placed: {} for user: {}", saved.getId(), email);
        return saved;
    }

    public List<Order> getUserOrders(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return orderRepository.findByUserIdAndHiddenFromUserFalse(user.getId());
    }

    @Transactional
    public void clearUserOrders(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        orderRepository.hideFromUserByUserId(user.getId());
        log.info("Order history hidden from user: {}", email);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findByHiddenFromAdminFalse();
    }

    @Transactional
    public void clearAllOrders() {
        orderRepository.hideAllFromAdmin();
        log.info("All orders hidden from admin view");
    }

    @Transactional
    public void clearUserOrdersById(Long userId) {
        orderRepository.hideFromAdminByUserId(userId);
        log.info("Orders hidden from admin for userId: {}", userId);
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + id));
    }

    public Order updateOrderStatus(Long id, String status) {
        Order order = getOrderById(id);
        order.setStatus(OrderStatus.valueOf(status.toUpperCase()));
        log.info("Order {} status updated to {}", id, status);
        return orderRepository.save(order);
    }
}
