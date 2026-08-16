package com.ecommerce.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ecommerce.client.CartClient;
import com.ecommerce.dtos.CartItemResponse;
import com.ecommerce.entity.Order;
import com.ecommerce.entity.OrderItem;
import com.ecommerce.entity.OrderStatus;
import com.ecommerce.repository.OrderRepository;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;

    private final CartClient cartClient;

    public OrderServiceImpl(
            OrderRepository orderRepository,
            CartClient cartClient) {

        this.orderRepository = orderRepository;
        this.cartClient = cartClient;
    }

    @Override
    @Transactional
    public Order createOrder(Long userId) {

        // 1. Get user's cart
        List<CartItemResponse> cartItems =
                cartClient.getCart(userId);

        if (cartItems.isEmpty()) {
            throw new RuntimeException(
                    "Cart is empty"
            );
        }

        // 2. Create Order
        Order order = Order.builder()
                .userId(userId)
                .status(OrderStatus.CREATED)
                .orderDate(LocalDateTime.now())
                .build();

        // 3. Convert Cart Items -> Order Items
        List<OrderItem> orderItems =
                cartItems.stream()
                        .map(cartItem ->
                                OrderItem.builder()
                                        .productId(
                                                cartItem.getProductId()
                                        )
                                        .productName(
                                                cartItem.getProductName()
                                        )
                                        .price(
                                                cartItem.getPrice()
                                        )
                                        .quantity(
                                                cartItem.getQuantity()
                                        )
                                        .order(order)
                                        .build()
                        )
                        .toList();

        order.setItems(orderItems);

        // 4. Calculate total
        double totalAmount =
                orderItems.stream()
                        .mapToDouble(item ->
                                item.getPrice()
                                        * item.getQuantity()
                        )
                        .sum();

        order.setTotalAmount(totalAmount);

        // 5. Save order
        Order savedOrder =
                orderRepository.save(order);

        // 6. Clear cart
        cartClient.clearCart(userId);

        return savedOrder;
    }

    @Override
    public Order getOrderById(Long orderId) {

        return orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Order not found"
                        )
                );
    }

    @Override
    public List<Order> getUserOrders(Long userId) {

        return orderRepository.findByUserId(userId);
    }

    @Override
    public Order updateOrderStatus(
            Long orderId,
            OrderStatus status) {

        Order order =
                getOrderById(orderId);

        order.setStatus(status);

        return orderRepository.save(order);
    }

    @Override
    public void cancelOrder(Long orderId) {

        Order order =
                getOrderById(orderId);

        if (order.getStatus() == OrderStatus.DELIVERED) {
            throw new RuntimeException(
                    "Delivered order cannot be cancelled"
            );
        }

        order.setStatus(OrderStatus.CANCELLED);

        orderRepository.save(order);
    }
}