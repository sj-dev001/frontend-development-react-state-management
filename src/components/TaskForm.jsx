import { useState, useEffect } from "react";

export default function TaskForm({ onSubmit, editTask, onCancelEdit }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTask) {
      setName(editTask.name);
      setDescription(editTask.description);
    }
  }, [editTask]);

  function validate() {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Task name is required.";
    if (!description.trim()) newErrors.description = "Description is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      name: name.trim(),
      description: description.trim(),
    });

    setName("");
    setDescription("");
    setErrors({});
  }

  function handleCancel() {
    setName("");
    setDescription("");
    setErrors({});
    onCancelEdit();
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editTask ? "Edit Task" : "Add New Task"}</h2>
      <div className="form-group">
        <label htmlFor="task-name">Task Name</label>
        <input
          id="task-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter task name"
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>
      <div className="form-group">
        <label htmlFor="task-desc">Description</label>
        <textarea
          id="task-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description"
          rows={3}
        />
        {errors.description && (
          <span className="error">{errors.description}</span>
        )}
      </div>
      <div className="form-actions">
        <button type="submit">{editTask ? "Update Task" : "Add Task"}</button>
        {editTask && (
          <button type="button" className="btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
