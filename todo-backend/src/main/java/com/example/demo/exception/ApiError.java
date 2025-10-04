package com.example.demo.exception;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ApiError {
	private String errorMessage;
	private int statusCode;
	private LocalDateTime errorOccurTime;

	public ApiError(String errorMessage, int statusCode, LocalDateTime errorOccurTime) {
		super();
		this.errorMessage = errorMessage;
		this.statusCode = statusCode;
		this.errorOccurTime = errorOccurTime;
	}

}
