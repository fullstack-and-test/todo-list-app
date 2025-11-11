import "./TodoTabs.css";

export default function TodoTabs({ activeFilter, onFilterChange, children }) {
  const filters = [
    { label: "Усі", value: "all" },
    { label: "Активні", value: "active" },
    { label: "Виконані", value: "completed" },
  ];

  return (
    <div className="tabs-container">
      {filters.map((filter) => {
        return (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={`todo-tab ${
              activeFilter === filter.value ? "active" : ""
            }`}
          >
            {filter.label}
          </button>
        );
      })}

      {children}
    </div>
  );
}
