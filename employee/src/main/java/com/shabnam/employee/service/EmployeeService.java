package com.shabnam.employee.service;

import com.shabnam.employee.entity.EmployeeEntity;
import com.shabnam.employee.repository.EmployeeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {
    @Autowired
    EmployeeRepo repo;

    public List<EmployeeEntity> getAllEmployee(){
        return repo.findAll();
    }

   public EmployeeEntity addEmployee(EmployeeEntity emp){
        return repo.save(emp);
   }
   public Optional<EmployeeEntity> getById(Long id){
        return repo.findById(id);
   }
   public boolean deleteEmployee(Long id){
        if(repo.existsById(id)){
           repo.deleteById(id);
           return true;
        }else{
            return false;
        }
   }
   public EmployeeEntity updateEmployee(Long id ,EmployeeEntity emp){
        return repo.findById(id)
                .map(existemp->{
                    existemp.setName(emp.getName());
                    existemp.setPhone(emp.getPhone());
                    existemp.setEmail(emp.getEmail());
                    existemp.setDepartment(emp.getDepartment());
                    return repo.save(existemp);
                })
                .orElseGet(()->{
                    emp.setId(id);
                    return repo.save(emp);
                });

   }
}
