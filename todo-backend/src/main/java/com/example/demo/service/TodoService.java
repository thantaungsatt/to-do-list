package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.dao.TodoDao;
import com.example.demo.entity.Todo;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TodoService {

	private final TodoDao todoDao;

	public Todo createTodo(Todo todo) {
		return todoDao.save(todo);
	}

	public Todo findTodoById(long id) {
		return todoDao.findById(id).orElseThrow(() -> new EntityNotFoundException(id + " Not found"));
	}

	public List<Todo> findAllTodo() {
		return todoDao.findAll();
	}

	public void deleteTodo(long id) {
		if (todoDao.existsById(id)) {
			todoDao.deleteById(id);
			return;
		}
		entityNotFound(id);
	}

	private void entityNotFound(long id) {
		throw new EntityNotFoundException(id + " Not found!");
	}

	public Todo changeToCompleted(long id) {
		if (todoDao.existsById(id)) {
			Todo todo = findTodoById(id);
			todo.setCompleted(true);
			todo.setId(id);
			return todoDao.save(todo);
		}
		throw new EntityNotFoundException(id + " Not found!");
	}

	public Todo changeToUnCompleted(long id) {
		if (todoDao.existsById(id)) {
			Todo todo = findTodoById(id);
			todo.setCompleted(false);
			todo.setId(id);
			return todoDao.save(todo);
		}
		throw new EntityNotFoundException(id + " Not found!");
	}
}
