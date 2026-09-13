package com.shabnam.employee.controller;

import com.shabnam.employee.entity.RefreshToken;
import com.shabnam.employee.entity.User;
import com.shabnam.employee.request_response.*;
import com.shabnam.employee.service.JwtService;
import com.shabnam.employee.service.RefreshTokenService;
import com.shabnam.employee.service.UserService;
import jakarta.validation.Valid;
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

    @Autowired
    private RefreshTokenService refreshTokenService;

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest request) {
        try {
            Authentication auth = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.username(),
                            request.password()
                    )
            );

            UserDetails userDetails = userDetailsService.loadUserByUsername(request.username());
            String accessToken = jwtService.generateToken(userDetails);
            RefreshToken refreshToken = refreshTokenService.createRefreshToken(userDetails.getUsername());

            Map<String, Object> loginData = Map.of(
                    "token", accessToken,
                    "accessToken", accessToken,
                    "refreshToken", refreshToken.getToken(),
                    "username", userDetails.getUsername(),
                    "role", userDetails.getAuthorities()
            );

            return ResponseEntity.ok(new LoginResponse(200, "User Login Successfully", loginData));

        } catch (AuthenticationException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new LoginResponse(401, "Invalid credentials", null));
        }
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@Valid @RequestBody SignUpRequest request) {
        try {
            User savedUser = userService.adduser(request);
            Map<String, Object> signUpData = Map.of(
                    "username", savedUser.getUsername(),
                    "userId", savedUser.getId(),
                    "role", savedUser.getRole().toString()
            );

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new SignUpResponse(201, "User account created successfully", signUpData));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(new SignUpResponse(400, e.getMessage(), null));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new SignUpResponse(400, e.getMessage(), null));
        }
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refreshToken(@Valid @RequestBody TokenRefreshRequest request) {
        String requestRefreshToken = request.refreshToken();

        return refreshTokenService.findByToken(requestRefreshToken)
                .map(refreshTokenService::verifyExpiration)
                .map(refreshTokenService::rotateRefreshToken)
                .map(refreshToken -> {
                    User user = refreshToken.getUser();
                    UserDetails userDetails = userDetailsService.loadUserByUsername(user.getUsername());
                    String newAccessToken = jwtService.generateToken(userDetails);

                    Map<String, Object> tokenData = Map.of(
                            "accessToken", newAccessToken,
                            "token", newAccessToken,
                            "refreshToken", refreshToken.getToken()
                    );

                    return ResponseEntity.ok(new TokenRefreshResponse(200, "Token refreshed successfully", tokenData));
                })
                .orElseGet(() -> ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(new TokenRefreshResponse(403, "Refresh token is not in database or expired!", null)));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logoutUser(@RequestBody(required = false) Map<String, String> payload, Authentication authentication) {
        String username = null;

        if (authentication != null && authentication.isAuthenticated()) {
            username = authentication.getName();
        } else if (payload != null && payload.containsKey("username")) {
            username = payload.get("username");
        }

        if (username != null) {
            refreshTokenService.deleteByUsername(username);
        }

        return ResponseEntity.ok(Map.of("message", "User logged out successfully"));
    }
}