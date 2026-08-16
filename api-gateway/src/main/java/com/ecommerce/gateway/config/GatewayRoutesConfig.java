package com.ecommerce.gateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.function.RouterFunction;
import org.springframework.web.servlet.function.ServerResponse;

import static org.springframework.cloud.gateway.server.mvc.filter.LoadBalancerFilterFunctions.lb;
import static org.springframework.cloud.gateway.server.mvc.handler.GatewayRouterFunctions.route;
import static org.springframework.cloud.gateway.server.mvc.handler.HandlerFunctions.http;
import static org.springframework.cloud.gateway.server.mvc.predicate.GatewayRequestPredicates.path;

@Configuration
public class GatewayRoutesConfig {

    @Bean
    public RouterFunction<ServerResponse> productRoute() {

        return route("product-service")
                .route(
                        path("/api/products/**"),
                        http()
                )
                .filter(
                        lb("PRODUCT-SERVICE")
                )
                .build();
    }


    @Bean
    public RouterFunction<ServerResponse> cartRoute() {

        return route("cart-service")
                .route(
                        path("/api/cart/**"),
                        http()
                )
                .filter(
                        lb("CART-SERVICE")
                )
                .build();
    }


    @Bean
    public RouterFunction<ServerResponse> orderRoute() {

        return route("order-service")
                .route(
                        path("/api/orders/**"),
                        http()
                )
                .filter(
                        lb("ORDER-SERVICE")
                )
                .build();
    }


    @Bean
    public RouterFunction<ServerResponse> aiAgentRoute() {

        return route("ai-agent-service")
                .route(
                        path("/api/ai/**"),
                        http()
                )
                .filter(
                        lb("AI-AGENT-SERVICE")
                )
                .build();
    }


    @Bean
    public RouterFunction<ServerResponse> authRoute() {

        return route("auth-service")
                .route(
                        path("/api/auth/**"),
                        http()
                )
                .filter(
                        lb("AUTH-SERVICE")
                )
                .build();
    }
}