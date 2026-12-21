package com.example.PortfolioBackend.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
@Getter
@Setter
@Entity
public class ClientEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String email;

    @Column(length = 2000 ,columnDefinition = "TEXT")
    private String message;
    private LocalDateTime createdAt = LocalDateTime.now();


}




