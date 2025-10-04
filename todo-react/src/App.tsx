import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./component/Header";
import TodoListComponent from "./component/TodoList";
import TodoForm from "./component/TodoForm";
import TodoListFooter from "./component/Footer";

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Header></Header>
        <Routes>
          <Route path="/" element={<TodoListComponent />} />
          <Route path="/add-todo" element={<TodoForm />} />
        </Routes>
        <TodoListFooter />
      </BrowserRouter>
    </div>
  );
}
