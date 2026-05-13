import { useState, useMemo } from "react";
import "./App.css";
import { useLocalStorage } from "./hooks/useLocalStorage";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskFilter from "./components/TaskFilter";

let nextId = 1;

function generateId() {
  return Date.now() + Math.random();
}

export default function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [editTask, setEditTask] = useState(null);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  function addTask(taskData) {
    const newTask = {
      id: generateId(),
      name: taskData.name,
      description: taskData.description,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [...prev, newTask]);
  }

  function updateTask(taskData) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === editTask.id
          ? { ...t, name: taskData.name, description: taskData.description }
          : t
      )
    );
    setEditTask(null);
  }

  function handleFormSubmit(taskData) {
    if (editTask) {
      updateTask(taskData);
    } else {
      addTask(taskData);
    }
  }

  function handleEdit(task) {
    setEditTask(task);
  }

  function handleCancelEdit() {
    setEditTask(null);
  }

  function handleToggle(id) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  function handleDelete(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editTask && editTask.id === id) {
      setEditTask(null);
    }
  }

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (filter === "active") {
      result = result.filter((t) => !t.completed);
    } else if (filter === "completed") {
      result = result.filter((t) => t.completed);
    }

    if (sortBy === "newest") {
      result.sort((a, b) => b.createdAt - a.createdAt);
    } else if (sortBy === "oldest") {
      result.sort((a, b) => a.createdAt - b.createdAt);
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [tasks, filter, sortBy]);

  return (
    <div className="app">
      <h1>To-Do List</h1>
      <TaskForm
        onSubmit={handleFormSubmit}
        editTask={editTask}
        onCancelEdit={handleCancelEdit}
      />
      <TaskFilter
        filter={filter}
        onFilterChange={setFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
      <TaskList
        tasks={filteredTasks}
        onEdit={handleEdit}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}
