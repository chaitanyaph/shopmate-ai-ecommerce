package com.ecommerce.client;

import com.ecommerce.dto.ProductResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;

@FeignClient(name = "PRODUCT-SERVICE")
public interface ProductClient {

    @GetMapping("/api/products/search") List<ProductResponse> searchProducts(
            @RequestParam String keyword,
            @RequestParam Double maxPrice
    );
    
    @GetMapping("/api/products/{id}")
    ProductResponse getProductById(
            @PathVariable Long id
    );
}