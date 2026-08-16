package com.ecommerce.service;


import java.util.List;

import com.ecommerce.entity.Order;
import com.ecommerce.entity.OrderStatus;

public interface OrderService {

    Order createOrder(Long userId);

    Order getOrderById(Long orderId);

    List<Order> getUserOrders(Long userId);

    Order updateOrderStatus(Long orderId, OrderStatus status);

    void cancelOrder(Long orderId);
}
