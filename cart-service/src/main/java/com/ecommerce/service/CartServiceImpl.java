package com.ecommerce.service;

import org.springframework.stereotype.Service;

import com.ecommerce.client.ProductClient;
import com.ecommerce.dtos.ProductResponse;
import com.ecommerce.entity.Cart;
import com.ecommerce.repositoty.CartRepository;

import java.util.List;

@Service
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;

    private final ProductClient productClient;

    public CartServiceImpl(CartRepository cartRepository,ProductClient productClient) {

        this.cartRepository = cartRepository;
        this.productClient = productClient;
    }

    @Override
    public Cart addToCart(
            Long userId,
            Long productId,
            Integer quantity) {

        // 1. Get product from Product Service
        ProductResponse product =
                productClient.getProductById(productId);

        // 2. Check whether product already exists
        return cartRepository.findByUserIdAndProductId(userId, productId)
                .map(existingCart -> {

                    existingCart.setQuantity(
                            existingCart.getQuantity() + quantity
                    );

                    return cartRepository.save(existingCart);
                })
                .orElseGet(() -> {

                    Cart cart = Cart.builder()
                            .userId(userId)
                            .productId(product.getId())
                            .productName(product.getName())
                            .price(product.getPrice())
                            .quantity(quantity)
                            .build();

                    return cartRepository.save(cart);
                });
    }

    @Override
    public List<Cart> getCart(Long userId) {

        return cartRepository.findByUserId(userId);
    }

    @Override
    public Cart updateQuantity(
            Long userId,
            Long productId,
            Integer quantity) {

        Cart cart = cartRepository
                .findByUserIdAndProductId(userId, productId)
                .orElseThrow(() ->
                        new RuntimeException("Cart item not found"));

        cart.setQuantity(quantity);

        return cartRepository.save(cart);
    }

    @Override
    public void removeFromCart(
            Long userId,
            Long productId) {

        Cart cart = cartRepository
                .findByUserIdAndProductId(userId, productId)
                .orElseThrow(() ->
                        new RuntimeException("Cart item not found"));

        cartRepository.delete(cart);
    }

    @Override
    public void clearCart(Long userId) {

        List<Cart> cartItems =
                cartRepository.findByUserId(userId);

        cartRepository.deleteAll(cartItems);
    }
}
