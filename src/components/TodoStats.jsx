import "./TodoStats.css";

export default function TodoStats({ todos }) {
  const activeTodosCount = todos.filter((todo) => !todo.completed).length;
  const completedTodosCount = todos.filter((todo) => todo.completed).length;
  const totalTodosCount = todos.length;

  const percentage =
    totalTodosCount > 0 ? (completedTodosCount / totalTodosCount) * 100 : 0;
  const percentageFormatted = percentage.toFixed(2);

  return (
    <>
      {todos && todos.length > 0 && (
        <div className="todo-stats">
          <div className="stats-text">
            <p>
              <strong>{activeTodosCount}</strong> активних з{" "}
              <strong>{totalTodosCount}</strong> загальних
            </p>
            <span className="completed">
              Відсоток виконання <strong>{percentageFormatted}%</strong>
            </span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
      )}
    </>
  );
}
