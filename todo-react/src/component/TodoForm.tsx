import React, { useState } from "react";
import type { TodoRequest } from "../model/TodoRequest";
import { addTodo } from "../service/TodoService";
import { useNavigate } from "react-router-dom";

export default function TodoForm() {
  const [title, setTitle] = useState("");
  const navigator = useNavigate();

  const titleHandler = (e: React.ChangeEvent<HTMLInputElement>) =>
    setTitle(e.target.value);

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return; // simple validation

    const todoRequest: TodoRequest = { title };
    addTodo(todoRequest)
      .then((res) => {
        console.log("Todo added successfully:", res.data);
        navigator("/");
      })
      .catch((err) => {
        console.error("Error adding todo:", err);
      });
    setTitle("");
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white text-center">
              <h2 className="h5 mb-0">Add New Todo</h2>
            </div>
            <div className="card-body">
              <form onSubmit={submitHandler}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={titleHandler}
                    placeholder="Enter todo title"
                    required
                  />
                </div>
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary">
                    <i className="bi bi-plus-circle me-2"></i>
                    Add Todo
                  </button>
                </div>
              </form>
            </div>
            <div className="card-footer text-center text-muted small">
              Your new todo will appear in the list.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
