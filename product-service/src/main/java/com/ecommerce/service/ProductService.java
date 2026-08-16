package com.ecommerce.service;

import java.util.List;
import com.ecommerce.entity.Product;

public interface ProductService {

    Product createProduct(Product product);

    List<Product> getAllProducts();

    Product getProductById(Long id);

    Product updateProduct(Long id, Product product);

    void deleteProduct(Long id);

    List<Product> searchProducts(String keyword, Double maxPrice);
}
