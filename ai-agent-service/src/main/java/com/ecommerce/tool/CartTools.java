package com.ecommerce.tool;

import com.ecommerce.client.CartClient;
import com.ecommerce.dto.CartResponse;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.stereotype.Component;

@Component
public class CartTools {

    private final CartClient cartClient;

    public CartTools(CartClient cartClient) {
        this.cartClient = cartClient;
    }


    @Tool(
        name = "addToCart",
        description = """
                Add a product to the user's shopping cart.
                Use this tool when the user explicitly asks to add
                a product to their cart.
                Requires user ID, product ID and quantity.
                """
    )
    public CartResponse addToCart(Long userId,Long productId,Integer quantity) {

        return cartClient.addToCart(userId,productId,quantity);
    }


    @Tool(
        name = "viewCart",
        description = """
                View the current shopping cart of a user.
                Use this when the user asks what products are currently
                in their cart or asks for the cart total.
                """
    )
    public CartResponse viewCart(Long userId) {

        return cartClient.viewCart(userId);
    }


    @Tool(
        name = "updateCart",
        description = """
                Update the quantity of a product already present
                in the user's shopping cart.
                """
    )
    public CartResponse updateCart(Long userId,Long productId,Integer quantity) {

        return cartClient.updateCart(userId,productId,quantity);
    }


    @Tool(
        name = "removeFromCart",
        description = """
                Remove a product from the user's shopping cart.
                Use this only when the user explicitly asks to remove
                the product.
                """
    )
    public CartResponse removeFromCart(Long userId,Long productId) {

        return cartClient.removeFromCart(userId,productId);
    }
}
