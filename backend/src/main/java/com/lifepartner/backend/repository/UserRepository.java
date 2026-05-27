package com.lifepartner.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.lifepartner.backend.model.User;

public interface UserRepository
extends JpaRepository<User, Long> {

}