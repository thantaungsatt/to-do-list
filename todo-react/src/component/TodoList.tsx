import React, { useEffect, useState } from "react";
import type { Todo } from "../model/Todo";
import {
  completedTodo,
  deleteTodo,
  getAllTodos,
  unCompletedTodo,
} from "../service/TodoService";
import { Link } from "react-router-dom";

export default function TodoListComponent() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showSpinner, setShowSpinner] = useState<boolean>(true);

  useEffect(() => {
    fetchAllTodos();
    const timer = setTimeout(() => setShowSpinner(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const fetchAllTodos = () => {
    setLoading(true);
    getAllTodos()
      .then((res) => {
        setTodos(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  const handleDelete = (id: number) => {
    deleteTodo(id)
      .then(() => fetchAllTodos())
      .catch((err) => console.error("Error deleting todo:", err));
  };

  const handleCompleted = (id: number) => {
    completedTodo(id)
      .then(() => fetchAllTodos())
      .catch((err) => console.error("Error marking todo as completed:", err));
  };

  const handleUnCompleted = (id: number) => {
    unCompletedTodo(id)
      .then(() => fetchAllTodos())
      .catch((err) => console.error("Error marking todo as uncompleted:", err));
  };

  const isLoading = loading || showSpinner;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white">
              <div className="d-flex align-items-center justify-content-between">
                <h1 className="h4 mb-0">Todo List</h1>
                <Link to="/add-todo" className="btn btn-light btn-sm">
                  Add Todo
                </Link>
              </div>
            </div>

            {/* Loading state */}
            {isLoading && (
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-center py-5">
                  <div
                    className="spinner-border"
                    style={{ width: "3rem", height: "3rem" }}
                    role="status"
                    aria-hidden="true"
                  />
                  <span className="ms-3 fw-medium">Loading todos…</span>
                </div>
              </div>
            )}

            {/* Loaded state */}
            {!isLoading && (
              <>
                {/* Empty state */}
                {todos.length === 0 ? (
                  <div className="card-body text-center py-5">
                    <p className="text-muted mb-3">
                      No todos yet. Click below to add your first one!
                    </p>
                    <Link to="/add-todo" className="btn btn-primary">
                      Create a Todo
                    </Link>
                  </div>
                ) : (
                  <div className="card-body">
                    <div className="table-responsive">
                      <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                          <tr>
                            <th style={{ width: "80px" }}>ID</th>
                            <th>Title</th>
                            <th style={{ width: "160px" }}>Status</th>
                            <th style={{ width: "260px" }}>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {todos.map((todo) => (
                            <tr key={todo.id}>
                              <td className="text-muted">{todo.id}</td>
                              <td className="fw-medium">{todo.title}</td>
                              <td>
                                {todo.is_completed ? (
                                  <span className="badge bg-success-subtle text-success border border-success-subtle">
                                    Completed
                                  </span>
                                ) : (
                                  <span className="badge bg-secondary-subtle text-secondary border border-secondary-subtle">
                                    Not Completed
                                  </span>
                                )}
                              </td>
                              <td>
                                <div
                                  className="btn-group"
                                  role="group"
                                  aria-label="Actions"
                                >
                                  <button
                                    className="btn btn-outline-secondary btn-sm"
                                    onClick={() => handleUnCompleted(todo.id!)}
                                    disabled={!todo.is_completed}
                                  >
                                    Mark Uncompleted
                                  </button>
                                  <button
                                    className="btn btn-outline-success btn-sm"
                                    onClick={() => handleCompleted(todo.id!)}
                                    disabled={todo.is_completed}
                                  >
                                    Mark Completed
                                  </button>
                                  <button
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => handleDelete(todo.id!)}
                                  >
                                    Delete
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Footer */}
            {!isLoading && todos.length > 0 && (
              <div className="card-footer bg-body-tertiary">
                <div className="d-flex justify-content-between small text-muted">
                  <span>Total: {todos.length}</span>
                  <span>
                    Completed: {todos.filter((t) => t.is_completed).length} •
                    &nbsp;Pending: {todos.filter((t) => !t.is_completed).length}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Subtle helper note */}
          <p className="text-muted small mt-3 mb-0">
            Tip: Use the buttons to change status or delete a todo.
          </p>
        </div>
      </div>
    </div>
  );
}
