package com.example.demo.security;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;

import jakarta.servlet.http.HttpServletRequest;

@Configuration
public class SecurityConfig {
	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
		http.httpBasic(Customizer.withDefaults());
		http.csrf(c -> c.disable());
		http.authorizeHttpRequests(c -> {
			c.anyRequest().permitAll();
		});
		http.cors(c -> {
			CorsConfigurationSource source = new CorsConfigurationSource() {

				@Override
				public CorsConfiguration getCorsConfiguration(HttpServletRequest request) {
					CorsConfiguration config = new CorsConfiguration();
					config.setAllowCredentials(true);
					config.setAllowedOrigins(List.of("http://localhost:5173", "http://localhost:4200"));
					config.setAllowedHeaders(List.of("*"));
					config.setAllowedMethods(List.of("*"));
					config.setExposedHeaders(List.of("*"));
					return config;
				}
			};
			c.configurationSource(source);
		});
		return http.build();
	}
}
