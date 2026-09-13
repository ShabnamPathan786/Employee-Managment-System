package com.shabnam.employee.Config;

import com.shabnam.employee.entity.User;
import com.shabnam.employee.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepo.findByUsername("admin@example.com").isEmpty()) {
            User admin = new User();
            admin.setUsername("admin@example.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(User.Role.ROLE_ADMIN);
            admin.setAccesscode("SYSTEM_INIT");
            userRepo.save(admin);
            System.out.println(">>> Default ADMIN account seeded: admin@example.com / admin123");
        }
    }
}

