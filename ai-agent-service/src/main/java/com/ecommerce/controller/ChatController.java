package com.ecommerce.controller;

import com.ecommerce.dto.ChatRequest;
import com.ecommerce.service.ShoppingAgentService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class ChatController {

    private final ShoppingAgentService shoppingAgentService;

    public ChatController(
            ShoppingAgentService shoppingAgentService) {

        this.shoppingAgentService = shoppingAgentService;
    }

    @PostMapping("/chat")
    public String chat(@RequestBody ChatRequest request) {

        return shoppingAgentService.chat(
                request.getMessage()
        );
    }
}