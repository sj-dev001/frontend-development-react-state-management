export default function TaskFilter({ filter, onFilterChange, sortBy, onSortChange }) {
  return (
    <div className="task-filter">
      <div className="filter-group">
        <label>Filter:</label>
        <select value={filter} onChange={(e) => onFilterChange(e.target.value)}>
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <div className="filter-group">
        <label>Sort:</label>
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>
    </div>
  );
}
