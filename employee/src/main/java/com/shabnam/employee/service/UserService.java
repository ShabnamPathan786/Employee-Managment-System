package com.shabnam.employee.service;

import com.shabnam.employee.request_response.LoginRequest;
import com.shabnam.employee.entity.User;
import com.shabnam.employee.repository.UserRepo;
import com.shabnam.employee.request_response.SignUpRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private UserRepo repo;

    @Value("${app.access-code.hr}")
    private String hrAccessCode;

    @Value("${app.access-code.manager}")
    private String managerAccessCode;

    public User adduser(SignUpRequest request) {
        User user = new User();
        user.setUsername(request.username());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setRole(request.role());

if(request.role()==User.Role.ROLE_HR || request.role()==User.Role.ROLE_MANAGER){
    validateAccessCode(request.role(),request.accessCode());
    user.setAccesscode(request.accessCode());

}

        return repo.save(user);
    }

    private  void validateAccessCode(User.Role role,String code){
        if(code==null || code.trim().isEmpty()){
            throw new IllegalArgumentException("Accesss code is required for "+ role+"role");
        }
        boolean isValid =false;
        if(role==User.Role.ROLE_HR && hrAccessCode.equals(code)){
            isValid=true;
        }else if(role==User.Role.ROLE_MANAGER && managerAccessCode.equals(code)){
            isValid =true;
        }
        if(!isValid){
            throw new IllegalArgumentException("Invalid Access code for  "+ role+"role");
        }
    }

}

