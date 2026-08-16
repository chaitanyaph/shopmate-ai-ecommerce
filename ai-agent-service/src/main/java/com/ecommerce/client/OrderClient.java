package com.ecommerce.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import com.ecommerce.dto.OrderResponse;

import java.util.List;

@FeignClient(name = "ORDER-SERVICE")
public interface OrderClient {

    @PostMapping("/api/orders/create")
    OrderResponse createOrder(
            @RequestParam Long userId
    );

    @GetMapping("/api/orders/user/{userId}")
    List<OrderResponse> getOrders(
            @PathVariable Long userId
    );

    @GetMapping("/api/orders/{orderId}")
    OrderResponse getOrderById(
            @PathVariable Long orderId
    );
}
