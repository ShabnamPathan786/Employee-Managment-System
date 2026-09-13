package com.shabnam.employee.service;

import com.shabnam.employee.entity.EmployeeEntity;
import com.shabnam.employee.repository.EmployeeRepo;
import com.shabnam.employee.request_response.PageResponse;
import com.shabnam.employee.specification.EmployeeSpecification;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepo repo;

    @Autowired
    private AuditService auditService;

    private String getCurrentUsername() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return (auth != null && auth.isAuthenticated()) ? auth.getName() : "SYSTEM";
    }

    public List<EmployeeEntity> getAllEmployee() {
        return repo.findAll();
    }

    public PageResponse<EmployeeEntity> getEmployeesPaginated(
            int page,
            int size,
            String sortBy,
            String sortDir,
            String search,
            String department
    ) {
        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name())
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        Specification<EmployeeEntity> spec = Specification.where(EmployeeSpecification.search(search))
                .and(EmployeeSpecification.hasDepartment(department));

        Page<EmployeeEntity> employeesPage = repo.findAll(spec, pageable);

        return new PageResponse<>(
                employeesPage.getContent(),
                employeesPage.getNumber(),
                employeesPage.getSize(),
                employeesPage.getTotalElements(),
                employeesPage.getTotalPages(),
                employeesPage.isLast()
        );
    }

    @CacheEvict(value = "employees", allEntries = true)
    public EmployeeEntity addEmployee(EmployeeEntity emp) {
        EmployeeEntity saved = repo.save(emp);
        auditService.logEvent("EMPLOYEE_CREATED", getCurrentUsername(), "Employee", saved.getId(),
                "Created employee: " + saved.getName() + " (" + saved.getDepartment() + ")");
        return saved;
    }

    @Cacheable(value = "employees", key = "#id")
    public Optional<EmployeeEntity> getById(Long id) {
        return repo.findById(id);
    }

    @CacheEvict(value = "employees", allEntries = true)
    public boolean deleteEmployee(Long id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            auditService.logEvent("EMPLOYEE_DELETED", getCurrentUsername(), "Employee", id,
                    "Deleted employee with ID: " + id);
            return true;
        } else {
            return false;
        }
    }

    @CacheEvict(value = "employees", allEntries = true)
    public EmployeeEntity updateEmployee(Long id, EmployeeEntity emp) {
        EmployeeEntity updated = repo.findById(id)
                .map(existemp -> {
                    existemp.setName(emp.getName());
                    existemp.setPhone(emp.getPhone());
                    existemp.setEmail(emp.getEmail());
                    existemp.setDepartment(emp.getDepartment());
                    return repo.save(existemp);
                })
                .orElseGet(() -> {
                    emp.setId(id);
                    return repo.save(emp);
                });

        auditService.logEvent("EMPLOYEE_UPDATED", getCurrentUsername(), "Employee", updated.getId(),
                "Updated employee: " + updated.getName() + " (" + updated.getDepartment() + ")");

        return updated;
    }
}
