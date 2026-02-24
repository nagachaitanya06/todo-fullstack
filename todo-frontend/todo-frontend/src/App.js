import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  // fetch todos from backend
  useEffect(() => {
    axios.get("http://localhost:8080/todos")
      .then(response => {
        setTodos(response.data);
      })
      .catch(error => {
        console.error("Error fetching todos:", error);
      });
  }, []);

  // add new todo
  const addTodo = () => {
    if (!title) return;

    axios.post("http://localhost:8080/todos", { title })
      .then(response => {
        setTodos([...todos, response.data]);
        setTitle("");
      })
      .catch(error => {
        console.error("Error adding todo:", error);
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo App</h2>

      <input
        type="text"
        placeholder="Enter todo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;