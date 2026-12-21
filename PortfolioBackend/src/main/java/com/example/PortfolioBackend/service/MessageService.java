package com.example.PortfolioBackend.service;

import com.example.PortfolioBackend.Entity.ClientEntity;
import com.example.PortfolioBackend.Mapper.MessageMapper;
import com.example.PortfolioBackend.dto.ClientRequestDto;
import com.example.PortfolioBackend.dto.ClientResponseDto;
import com.example.PortfolioBackend.repository.ClientMessageRepository;
import org.springframework.stereotype.Service;

@Service
public class MessageService {


  ClientMessageRepository clientMessageRepository;

    public MessageService(ClientMessageRepository clientMessageRepository) {
        this.clientMessageRepository = clientMessageRepository;
    }

    public ClientResponseDto sendMessage(ClientRequestDto request){
        ClientEntity entity = MessageMapper.toEntity(request);
       ClientEntity  saved = clientMessageRepository.save(entity);
        return MessageMapper.toResponse(saved);
    }

    }
