export default function TaskItem({ task, onEdit, onToggle, onDelete }) {
  function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.name}"?`
    );
    if (confirmed) onDelete(task.id);
  }

  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-content">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
          <span className="checkmark"></span>
        </label>
        <div className="task-text" onClick={() => onEdit(task)}>
          <strong className="task-name">{task.name}</strong>
          <p className="task-desc">{task.description}</p>
        </div>
      </div>
      <div className="task-actions">
        <button className="btn-edit" onClick={() => onEdit(task)} title="Edit">
          &#9998;
        </button>
        <button
          className="btn-delete"
          onClick={handleDelete}
          title="Delete"
        >
          &#10005;
        </button>
      </div>
    </li>
  );
}
