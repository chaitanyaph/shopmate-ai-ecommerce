package com.ecommerce.dto;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class OrderResponse {

    private Long orderId;

    private Long userId;

    private List<OrderItemResponse> items;

    private Double totalAmount;

    private String status;

    private LocalDateTime orderDate;
}