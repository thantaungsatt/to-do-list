import axios from "axios";
import type { Todo } from "../model/Todo";
import type { TodoRequest } from "../model/TodoRequest";

const TODO_BACKEND_URL = "http://localhost:8080/api/todos";

export const getAllTodos = () => axios.get(TODO_BACKEND_URL);

export const addTodo = (todoRequest: TodoRequest) =>
  axios.post<Todo>(TODO_BACKEND_URL, todoRequest);

export const deleteTodo = (id: number) =>
  axios.delete(`${TODO_BACKEND_URL}/${id}`);

export const unCompletedTodo = (id: number) =>
  axios.put<Todo>(`${TODO_BACKEND_URL}/${id}/is-uncompleted`);

export const completedTodo = (id: number) =>
  axios.put<Todo>(`${TODO_BACKEND_URL}/${id}/is-completed`);
