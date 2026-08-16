package com.ecommerce.service;

import com.ecommerce.tool.CartTools;
import com.ecommerce.tool.OrderTools;
import com.ecommerce.tool.ProductTools;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class ShoppingAgentService {

    private final ChatClient chatClient;

    private final ProductTools productTools;
    private final CartTools cartTools;
    private final OrderTools orderTools;

    public ShoppingAgentService(
            ChatClient.Builder chatClientBuilder,
            ProductTools productTools,
            CartTools cartTools,
            OrderTools orderTools) {

        this.chatClient = chatClientBuilder.build();

        this.productTools = productTools;
        this.cartTools = cartTools;
        this.orderTools = orderTools;
    }

    public String chat(String message) {

        return chatClient
                .prompt()
                .system("""
                        You are an AI Ecommerce Shopping Assistant.

                        Your responsibilities are:

                        1. Help users find products.
                        2. Provide accurate product information.
                        3. Manage the user's shopping cart.
                        4. Help users with their orders.

                        IMPORTANT RULES:

                        - Never invent product information.
                        - Use tools whenever real ecommerce information
                          is required.
                        - Use searchProducts when the user wants to
                          find products.
                        - Use getProductById when product details are needed.
                        - Use cart tools for cart operations.
                        - Use order tools for order operations.
                        - Never create an order unless the user explicitly
                          asks to place/create the order.
                        - If required information such as userId,
                          productId or quantity is missing, ask the user.
                        - Clearly explain the result of every operation.
                        """)
                .user(message)
                .tools(
                        productTools,
                        cartTools,
                        orderTools
                )
                .call()
                .content();
    }
}