package com.ecommerce.client;

import com.ecommerce.dto.CartResponse;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "CART-SERVICE")
public interface CartClient {

    @PostMapping("/api/cart/add")
    CartResponse addToCart(
            @RequestParam Long userId,
            @RequestParam Long productId,
            @RequestParam Integer quantity
    );

    @GetMapping("/api/cart/{userId}")
    CartResponse viewCart(
            @PathVariable Long userId
    );

    @PutMapping("/api/cart/update")
    CartResponse updateCart(
            @RequestParam Long userId,
            @RequestParam Long productId,
            @RequestParam Integer quantity
    );

    @DeleteMapping("/api/cart/remove")
    CartResponse removeFromCart(
            @RequestParam Long userId,
            @RequestParam Long productId
    );
}