package com.ecommerce.tool;

import com.ecommerce.client.ProductClient;
import com.ecommerce.dto.ProductResponse;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class ProductTools {

    private final ProductClient productClient;

    public ProductTools(ProductClient productClient) {
        this.productClient = productClient;
    }

    @Tool(
        name = "searchProducts",
        description = """
                Search ecommerce products based on a keyword and maximum price.
                Use this tool when the user wants to find products.
                The keyword can be a product name or category such as laptop,
                mobile, headphones, shoes, etc.
                """
    )
    public List<ProductResponse> searchProducts(
            String keyword,
            Double maxPrice) {

        return productClient.searchProducts(keyword, maxPrice);
    }
    
    
    @Tool(
            name = "getProductById",
            description = """
                    Get complete details of a specific product using its product ID.
                    Use this tool when the user asks for details about a particular product.
                    """
        )
        public ProductResponse getProductById(Long productId) {

            return productClient.getProductById(productId);
        }
    
    
    
    
    
}