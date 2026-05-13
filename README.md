# To-Do List Application

A React-based To-Do List application demonstrating state management with form validation, localStorage persistence, filtering, and sorting.

## Features

- Add tasks with name and description (with form validation)
- Edit task details (click task to edit, form pre-fills with current data)
- Delete tasks with confirmation prompt
- Mark tasks as completed (visually distinguished)
- Persist tasks across sessions using localStorage
- Filter tasks by status (All / Active / Completed)
- Sort tasks (Newest First / Oldest First / Name A-Z)

## Tech Stack

- React 19
- Vite 8
- CSS

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Folder Structure

```
src/
├── components/
│   ├── TaskForm.jsx    # Add/edit form with validation
│   ├── TaskItem.jsx    # Individual task display + actions
│   ├── TaskList.jsx    # Renders the task list
│   └── TaskFilter.jsx  # Filter/sort controls
├── hooks/
│   └── useLocalStorage.js  # Custom hook for localStorage
├── App.jsx             # Main app with state management
├── App.css             # Component styles
├── index.css           # Global styles
└── main.jsx            # Entry point
```
