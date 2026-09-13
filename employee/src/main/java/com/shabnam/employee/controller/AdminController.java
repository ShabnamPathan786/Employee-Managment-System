package com.shabnam.employee.controller;

import com.shabnam.employee.entity.AuditLog;
import com.shabnam.employee.entity.User;
import com.shabnam.employee.repository.UserRepo;
import com.shabnam.employee.service.AuditService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private AuditService auditService;

    // View all users (Admin only)
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepo.findAll();
    }

    // View all system audit logs (Admin only)
    @GetMapping("/audit-logs")
    public List<AuditLog> getAuditLogs() {
        return auditService.getAllAuditLogs();
    }

    // Update user role (Admin only)
    @PutMapping("/users/{id}/role")
    public ResponseEntity<?> updateUserRole(
            @PathVariable Long id,
            @RequestBody Map<String, String> request,
            Authentication auth
    ) {
        String newRoleStr = request.get("role");
        if (newRoleStr == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Role is required"));
        }

        return userRepo.findById(id).map(user -> {
            try {
                User.Role oldRole = user.getRole();
                user.setRole(User.Role.valueOf(newRoleStr));
                userRepo.save(user);

                String currentAdmin = (auth != null) ? auth.getName() : "ADMIN";
                auditService.logEvent("USER_ROLE_UPDATED", currentAdmin, "User", user.getId(),
                        "Changed role of user '" + user.getUsername() + "' from " + oldRole + " to " + newRoleStr);

                return ResponseEntity.ok(Map.of("message", "User role updated successfully", "user", user));
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().body(Map.of("message", "Invalid role specified"));
            }
        }).orElse(ResponseEntity.notFound().build());
    }

    // Delete user (Admin only)
    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id, Authentication auth) {
        return userRepo.findById(id).map(user -> {
            userRepo.deleteById(id);
            String currentAdmin = (auth != null) ? auth.getName() : "ADMIN";
            auditService.logEvent("USER_DELETED", currentAdmin, "User", id,
                    "Deleted user: " + user.getUsername());
            return ResponseEntity.ok(Map.of("message", "User deleted successfully"));
        }).orElse(ResponseEntity.notFound().build());
    }
}
