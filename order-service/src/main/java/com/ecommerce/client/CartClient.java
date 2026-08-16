package com.ecommerce.client;


import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMethod;

import com.ecommerce.dtos.CartItemResponse;

import java.util.List;

@FeignClient(name = "cart-service")
public interface CartClient {

    @org.springframework.web.bind.annotation.GetMapping(
            "/api/cart/{userId}"
    )
    List<CartItemResponse> getCart(
            @PathVariable Long userId
    );

    @DeleteMapping("/api/cart/clear/{userId}")
    String clearCart(
            @PathVariable Long userId
    );
}