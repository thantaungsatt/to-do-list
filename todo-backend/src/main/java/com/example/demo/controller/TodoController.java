package com.example.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.Todo;
import com.example.demo.service.TodoService;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/todos")
public class TodoController {
	private final TodoService todoService;

	public record TodoRequest(String title) {
	};

	public record TodoResponse(long id, String title, @JsonProperty("is_completed") boolean isCompleted) {
	};

	@PostMapping
	public ResponseEntity<TodoResponse> createTodo(@RequestBody TodoRequest request) {
		Todo todo = todoService.createTodo(toEntity(request));
		return ResponseEntity.status(HttpStatus.CREATED).body(todoDto(todo));
	}

	private Todo toEntity(TodoRequest request) {
		Todo todo = new Todo();
		todo.setTitle(request.title);
		todo.setCompleted(false);
		return todo;
	}

	private TodoResponse todoDto(Todo todo) {
		return new TodoResponse(todo.getId(), todo.getTitle(), todo.isCompleted());
	}

	@GetMapping
	public List<TodoResponse> listAllTodo() {
		List<Todo> todoList = todoService.findAllTodo();
		return todoList.stream().map(this::todoDto).toList();
	}

	@GetMapping("/{id}")
	public TodoResponse findTodo(@PathVariable long id) {
		return todoDto(todoService.findTodoById(id));
	}

	@PutMapping("/{id}/is-completed")
	public TodoResponse changeCompleted
			(@PathVariable long id) {
		Todo todo = todoService.changeToCompleted(id);
		return todoDto(todo);
	}

	@PutMapping("/{id}/is-uncompleted")
	public TodoResponse changeUnCompleted(@PathVariable long id) {
		Todo todo = todoService.changeToUnCompleted(id);
		return todoDto(todo);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteTodo(@PathVariable long id) {
		todoService.deleteTodo(id);
		return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
	}
}
