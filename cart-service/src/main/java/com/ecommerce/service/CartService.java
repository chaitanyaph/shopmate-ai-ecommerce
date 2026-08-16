package com.ecommerce.service;

import java.util.List;

import com.ecommerce.entity.Cart;

public interface CartService {

    Cart addToCart(Long userId, Long productId, Integer quantity);

    List<Cart> getCart(Long userId);

    Cart updateQuantity(
            Long userId,
            Long productId,
            Integer quantity
    );

    void removeFromCart(Long userId, Long productId);

    void clearCart(Long userId);
}