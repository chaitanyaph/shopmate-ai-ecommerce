package com.ecommerce.tool;

import com.ecommerce.client.OrderClient;
import com.ecommerce.dto.OrderResponse;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class OrderTools {

    private final OrderClient orderClient;

    public OrderTools(OrderClient orderClient) {
        this.orderClient = orderClient;
    }


    @Tool(
        name = "createOrder",
        description = """
                Create an order for the user's current shopping cart.
                Use this tool ONLY when the user explicitly asks
                to place or create the order.
                Never create an order merely because the user is
                discussing or reviewing the cart.
                """
    )
    public OrderResponse createOrder(Long userId) {

        return orderClient.createOrder(userId);
    }


    @Tool(
        name = "getOrders",
        description = """
                Get the order history of a user.
                Use this when the user asks about previous orders,
                order history, or their past purchases.
                """
    )
    public List<OrderResponse> getOrders(Long userId) {

        return orderClient.getOrders(userId);
    }


    @Tool(
        name = "getOrderById",
        description = """
                Get details and current status of a specific order
                using its order ID.
                """
    )
    public OrderResponse getOrderById(Long orderId) {

        return orderClient.getOrderById(orderId);
    }
}
