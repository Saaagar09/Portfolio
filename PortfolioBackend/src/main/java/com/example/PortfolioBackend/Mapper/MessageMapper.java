package com.example.PortfolioBackend.Mapper;

import com.example.PortfolioBackend.Entity.ClientEntity;
import com.example.PortfolioBackend.dto.ClientRequestDto;
import com.example.PortfolioBackend.dto.ClientResponseDto;

public class MessageMapper {

    public static ClientEntity toEntity(ClientRequestDto dto) {

        ClientEntity entity = new ClientEntity();

        entity.setName(dto.getName());
        entity.setEmail(dto.getEmail());
        entity.setMessage(dto.getMessage());
        return entity;
    }

    public static ClientResponseDto toResponse(ClientEntity saved) {
        ClientResponseDto responsedto = new ClientResponseDto();
        responsedto.setName(saved.getName());
        responsedto.setEmail(saved.getEmail());
        responsedto.setMessage(saved.getMessage());
        return responsedto;
    }
}
