package com.example.demo.exception;

import java.time.LocalDateTime;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import jakarta.persistence.EntityNotFoundException;

@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {
	@ExceptionHandler({ EntityNotFoundException.class })
	public ResponseEntity<Object> customErrorHandler(Exception ex, WebRequest request) throws Exception {
		return handleExceptionInternal(ex, message(ex), new HttpHeaders(), HttpStatus.BAD_REQUEST, request);
	}

	// all user fault error code 400
	private ApiError message(Exception ex) {
		return new ApiError(ex.getMessage(), HttpStatus.BAD_REQUEST.value(), LocalDateTime.now());
	}
}
