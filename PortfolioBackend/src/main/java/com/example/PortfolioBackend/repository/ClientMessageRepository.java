package com.example.PortfolioBackend.repository;

import com.example.PortfolioBackend.Entity.ClientEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ClientMessageRepository extends JpaRepository<ClientEntity,Long> {


}
