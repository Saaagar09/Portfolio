package com.example.PortfolioBackend.controller;

import com.example.PortfolioBackend.dto.ClientRequestDto;
import com.example.PortfolioBackend.service.MessageService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class Message {
    MessageService messageservice;

    public Message(MessageService messageservice) {
        this.messageservice = messageservice;
    }

    @PostMapping("/contact")
    public ResponseEntity<String> getMessage(@Valid @RequestBody ClientRequestDto request) {
        messageservice.sendMessage(request);
        return ResponseEntity.ok("Submitted Successfully ");
    }

    @GetMapping("/health")
    public String health() {
        return "OK";
    }

}
