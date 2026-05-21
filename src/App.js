import React, { useState } from "react";
import "./App.css";

function App() {
  // State to store input text
  const [task, setTask] = useState("");

  // State to store all tasks
  const [tasks, setTasks] = useState([]);

  // Function to add task
  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  // Function to delete task
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((t) => t.id !== id);
    setTasks(updatedTasks);
  };

  // Function to toggle completed
  const toggleTask = (id) => {
    const updatedTasks = tasks.map((t) =>
      t.id === id
        ? { ...t, completed: !t.completed }
        : t
    );

    setTasks(updatedTasks);
  };

  return (
    <div className="container">
      <h1>My Todo App</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <span
              className={t.completed ? "completed" : ""}
              onClick={() => toggleTask(t.id)}
            >
              {t.text}
            </span>

            <button onClick={() => deleteTask(t.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;