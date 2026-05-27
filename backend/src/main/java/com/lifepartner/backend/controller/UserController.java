package com.lifepartner.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.lifepartner.backend.model.User;
import com.lifepartner.backend.repository.UserRepository;

@RestController
@CrossOrigin("*")

public class UserController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")

    public User registerUser(
    @RequestBody User user) {

        return userRepository.save(user);

    }

    @PostMapping("/login")

    public String loginUser(
    @RequestBody User loginData){

        List<User> users =
        userRepository.findAll();

        for(User user : users){

            if(user.getEmail().equals(
            loginData.getEmail())

            &&

            user.getPassword().equals(
            loginData.getPassword())){

                return "Login Successful";
            }
        }

        return "Invalid Email or Password";
    }
}