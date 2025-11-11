import "./TodoItem.css";

import { useState } from "react";
function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
  showCreatedAt,
  showDeadline,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [isEditingDeadline, setIsEditingDeadline] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const [editDeadlineValue, setEditDeadlineValue] = useState(todo.deadline);

  const categoryOptions = {
    1: "💼 Робота",
    2: "📌 Дім",
    3: "📚 Навчання",
  };

  const priorityOptions = {
    1: "🔴 Високий",
    2: "⚡ Середній",
    3: "🔵 Низький",
  };

  const locale = navigator.language || "uk-UA";

  const formattedDate = (date) =>
    new Date(date).toLocaleString(locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const handleDelete = () => {
    onDelete(todo.id);
  };

  const handleToggle = () => {
    onToggle(todo.id);
  };

  const handleDoubleClick = (event) => {
    if (event.target.className.includes("todo-text")) {
      setIsEditing(true);
    } else {
      setIsEditingDeadline(true);
    }
  };
  const handleChange = (e) => setEditValue(e.target.value);
  const handleDeadlineChange = (e) => setEditDeadlineValue(e.target.value);

  const handleKeyDown = (e) => {
    console.log(e.target.type);
    const fieldType = e.target.type === "text" ? "text" : "date";

    if (e.key === "Enter") handleSave(fieldType);
    if (e.key === "Escape") cancelEdit(fieldType);
  };

  const handleSave = (fieldType) => {
    if (fieldType === "text") {
      const trimmedText = editValue.trim();
      if (trimmedText === "") {
        setEditValue(todo.text);
      } else if (trimmedText !== todo.text) {
        onEdit(todo.id, { text: trimmedText });
      }
      setIsEditing(false);
    } else {
      onEdit(todo.id, { deadline: editDeadlineValue });
      setIsEditingDeadline(false);
    }
  };

  const cancelEdit = (fieldType) => {
    if (fieldType === "text") {
      setEditValue(todo.text);
      setIsEditing(false);
    } else {
      setIsEditingDeadline(false);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? "done" : ""}`}>
      <input
        name="checkbox"
        type="checkbox"
        className="todo-checkbox todo-check"
        onChange={handleToggle}
        checked={todo.completed}
      />

      <div className="todo-content">
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onBlur={() => handleSave("text")}
            autoFocus
          />
        ) : (
          <span
            className={`todo-text ${todo.completed ? "completed" : ""}`}
            onDoubleClick={handleDoubleClick}
          >
            {todo.text}
          </span>
        )}

        <div className="todo-meta">
          <div>
            {showDeadline &&
              (isEditingDeadline ? (
                <div className="todo-deadline">
                  <span>📅 Дедлайн:&nbsp;</span>
                  <input
                    type="datetime-local"
                    value={editDeadlineValue}
                    onChange={handleDeadlineChange}
                    onKeyDown={handleKeyDown}
                    onBlur={() => handleSave("date")}
                    autoFocus
                  />
                </div>
              ) : (
                <div className="todo-deadline">
                  <span onDoubleClick={handleDoubleClick}>
                    📅 Дедлайн: {formattedDate(todo.deadline)}
                  </span>
                </div>
              ))}

            {showCreatedAt && (
              <span className="todo-created-date">
                🕐 Створено: {formattedDate(todo.createdAt)}
              </span>
            )}
          </div>

          {showCreatedAt && todo.updatedAt && (
            <span className="todo-updated-date">
              ✏️ Оновлено: {formattedDate(todo.updatedAt)}
            </span>
          )}
        </div>

        <div className="badges">
          <span className={`badge priority-${todo.priority}`}>
            {priorityOptions[todo.priority]}
          </span>
          <span className={`badge category-${todo.category}`}>
            {categoryOptions[todo.category]}
          </span>
        </div>
      </div>
      <button className="delete-button" onClick={handleDelete}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="delete-icon"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}

export default TodoItem;
