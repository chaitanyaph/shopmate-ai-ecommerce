package com.ecommerce.repositoty;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ecommerce.entity.Cart;

import java.util.List;
import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Long> {

    List<Cart> findByUserId(Long userId);

    Optional<Cart> findByUserIdAndProductId(
            Long userId,
            Long productId
    );
}
