package com.shabnam.employee.service;

import com.shabnam.employee.entity.AuditLog;
import com.shabnam.employee.repository.AuditLogRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuditService {

    @Autowired
    private AuditLogRepo auditLogRepo;

    @Async
    public void logEvent(String action, String performedBy, String entityName, Long entityId, String details) {
        try {
            AuditLog log = new AuditLog(action, performedBy, entityName, entityId, details);
            auditLogRepo.save(log);
        } catch (Exception e) {
            System.err.println("Failed to save audit log: " + e.getMessage());
        }
    }

    public List<AuditLog> getAllAuditLogs() {
        return auditLogRepo.findAllByOrderByTimestampDesc();
    }
}
