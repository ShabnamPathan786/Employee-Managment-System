package com.shabnam.employee.request_response;

public record TokenRefreshResponse(int code, String message, Object data) {
}
