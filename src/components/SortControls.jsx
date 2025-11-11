import "./SortControls.css";

export default function SortControls({ sortType, sortOrder, onSortChange }) {
  const handleSort = (type) => {
    if (sortType === type) {
      const nextOrder = sortOrder === "asc" ? "desc" : "asc";
      onSortChange(type, nextOrder);
    } else {
      onSortChange(type, "asc");
    }
  };

  return (
    <div className="sort-controls">
      <button
        className={`sort-btn ${sortType === "date" ? "active" : ""}`}
        onClick={() => handleSort("date")}
      >
        <span>📅</span>
        <span className="label">Дедлайн</span>
        <span
          className={`arrow ${
            sortType === "date" && sortOrder === "desc" ? "down" : "up"
          }`}
        >
          ▲
        </span>
      </button>

      <button
        className={`sort-btn ${sortType === "alpha" ? "active" : ""}`}
        onClick={() => handleSort("alpha")}
      >
        <span>🔤</span>
        <span className="label">A–Z</span>
        <span
          className={`arrow ${
            sortType === "alpha" && sortOrder === "desc" ? "down" : "up"
          }`}
        >
          ▲
        </span>
      </button>
      <button
        className={`sort-btn ${sortType === "priority" ? "active" : ""}`}
        onClick={() => handleSort("priority")}
      >
        <span>⚡</span>
        <span className="label">Пріоритет</span>
        <span
          className={`arrow ${
            sortType === "priority" && sortOrder === "desc" ? "down" : "up"
          }`}
        >
          ▲
        </span>
      </button>
    </div>
  );
}
