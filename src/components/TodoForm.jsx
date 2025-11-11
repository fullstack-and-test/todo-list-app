import "./TodoForm.css";
import { useState } from "react";

export default function TodoForm({ onAddTodo }) {
  const [inputValue, setInputValue] = useState("");
  const [priority, setPriority] = useState("3");
  const [category, setCategory] = useState("3");
  const [deadline, setDeadline] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };
  const handleDeadlineChange = (e) => setDeadline(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) {
      setError("Поле не може бути порожнім");
      return;
    }

    onAddTodo(trimmedValue, priority, category, deadline);
    setInputValue("");
    setError("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <input
          type="text"
          name="add"
          value={inputValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Що потрібно зробити?"
          className="todo-input"
          autoComplete="off"
        />

        <input
          type="datetime-local"
          value={deadline}
          onChange={handleDeadlineChange}
          className="deadline-input"
        />

        <select
          name="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="1">🔴 Високий пріоритет</option>
          <option value="2">⚡ Середній пріоритет</option>
          <option value="3">🔵 Низький пріоритет</option>
        </select>

        <select
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="1">💼 Робота</option>
          <option value="2">📌 Дім</option>
          <option value="3">📚 Навчання</option>
        </select>

        <button className="add-button" type="submit">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="icon"
          >
            <path d="M5 12h14"></path>
            <path d="M12 5v14"></path>
          </svg>
          Додати
        </button>

        {error && <p className="error-message">{error}</p>}
      </div>
    </form>
  );
}
