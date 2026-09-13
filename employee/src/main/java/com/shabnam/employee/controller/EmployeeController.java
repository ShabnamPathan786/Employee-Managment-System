package com.shabnam.employee.controller;

import com.shabnam.employee.entity.EmployeeEntity;
import com.shabnam.employee.request_response.PageResponse;
import com.shabnam.employee.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class EmployeeController {

    @Autowired
    private EmployeeService service;

    // Paginated & Filtered Employee List (Default endpoint)
    @PreAuthorize("hasAnyRole('ADMIN', 'USER', 'HR', 'MANAGER')")
    @GetMapping("/employees")
    public ResponseEntity<PageResponse<EmployeeEntity>> getEmployees(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String department
    ) {
        PageResponse<EmployeeEntity> response = service.getEmployeesPaginated(page, size, sortBy, sortDir, search, department);
        return ResponseEntity.ok(response);
    }

    // Unpaginated list for legacy/export use
    @PreAuthorize("hasAnyRole('ADMIN', 'USER', 'HR', 'MANAGER')")
    @GetMapping("/employees/all")
    public List<EmployeeEntity> getAll() {
        return service.getAllEmployee();
    }

    // Only Admin, HR, Manager can ADD employees
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @PostMapping("/employees")
    public ResponseEntity<EmployeeEntity> add(@Valid @RequestBody EmployeeEntity emp) {
        EmployeeEntity saved = service.addEmployee(emp);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // All authenticated users can view individual employee
    @PreAuthorize("hasAnyRole('ADMIN', 'USER', 'HR', 'MANAGER')")
    @GetMapping("/employees/{id}")
    public ResponseEntity<EmployeeEntity> getById(@PathVariable Long id) {
        return service.getById(id)
                .map(employee -> ResponseEntity.ok(employee))
                .orElse(ResponseEntity.notFound().build());
    }

    // Only Admin, HR, Manager can DELETE employees
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @DeleteMapping("/employees/{id}")
    public ResponseEntity<Void> deleteById(@PathVariable Long id) {
        boolean ans = service.deleteEmployee(id);
        if (ans) {
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Only Admin, HR, Manager can UPDATE employees
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'MANAGER')")
    @PutMapping("/employees/{id}")
    public ResponseEntity<EmployeeEntity> update(@PathVariable Long id, @RequestBody EmployeeEntity emp) {
        EmployeeEntity updated = service.updateEmployee(id, emp);
        return ResponseEntity.ok(updated);
    }
}