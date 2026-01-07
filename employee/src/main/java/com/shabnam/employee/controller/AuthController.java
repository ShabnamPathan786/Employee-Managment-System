package com.shabnam.employee.controller;

import com.shabnam.employee.request_response.LoginRequest;
import com.shabnam.employee.request_response.LoginResponse;
import com.shabnam.employee.entity.User;
import com.shabnam.employee.request_response.SignUpRequest;
import com.shabnam.employee.request_response.SignUpResponse;
import com.shabnam.employee.service.JwtService;
import com.shabnam.employee.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;


@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private JwtService jwtService;

    @PostMapping("/login")
    public ResponseEntity<?> LoginUser(@RequestBody LoginRequest request) {
        try {
            System.out.println("=== LOGIN ATTEMPT ===");
            System.out.println("Username: " + request.username());
            System.out.println("Password: " + request.password());

            Authentication auth = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.username(),
                            request.password()
                    )
            );

            System.out.println("Authentication successful!");

            UserDetails userDetails = userDetailsService.loadUserByUsername(request.username());
            String token = jwtService.generateToken(userDetails);

            System.out.println("Token generated successfully!");
            Map<String ,Object> loginData=Map.of(
                    "token" ,token,
                    "username",userDetails.getUsername(),
                    "role",userDetails.getAuthorities()
            );

            return ResponseEntity.ok(new LoginResponse(200,"User Login Successfully",loginData));

        } catch (AuthenticationException e) {
            System.out.println("Authentication failed: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(new LoginResponse(401,"Invalid credentials",null));
        }
    }

    @PostMapping("/signup")
    public ResponseEntity<?> RegisterUser(@RequestBody SignUpRequest request) {
        try {
            System.out.println("=== SIGNUP ATTEMPT ===");
            System.out.println("Username: " + request.username());
            System.out.println("Password: " + request.password());
            User savedUser = userService.adduser(request);
            Map<String,Object> signUpData=Map.of(
                    "username",savedUser.getUsername(),
                    "userId",savedUser.getId(),
                    "role",savedUser.getRole().toString()
            );
            System.out.println("User registered successfully with ID: " + savedUser.getId());

            return ResponseEntity.status(HttpStatus.CREATED).body(new SignUpResponse(201,"user acoount created successfully",signUpData));
        } catch(IllegalArgumentException e){
            return ResponseEntity .badRequest().body(new SignUpResponse(400,e.getMessage(),null));
        }
        catch (Exception e) {
            System.out.println("Signup failed: " + e.getMessage());
            e.printStackTrace();


            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new SignUpResponse(400,e.getMessage(),null));
        }
    }
}