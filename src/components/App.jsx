import { useState } from "react";
import ExportImport from "./ExportImport";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import TodoTabs from "./TodoTabs";
import SortControls from "./SortControls";
import TodoStats from "./TodoStats";
import SearchBar from "./SearchBar";

import ThemeToggle from "./ThemeToggle";

import Tutorial from "./Tutorial";

import "../styles/App.css";

function App() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: "Підготувати презентацію",
      createdAt: "2025-11-01T10:00:00",
      updatedAt: null,
      deadline: "2025-11-14T10:00:00",
      priority: "1",
      category: "1",
      completed: false,
    },
    {
      id: 2,
      text: "Купити продукти",
      createdAt: "2025-11-02T14:30:00",
      updatedAt: "2025-11-03T09:15:00",
      deadline: "2025-11-18T10:00:00",
      priority: "2",
      category: "2",
      completed: false,
    },
    {
      id: 3,
      text: "Зателефонувати мамі",
      createdAt: "2025-11-03T08:00:00",
      updatedAt: null,
      deadline: "2025-11-18T10:00:00",
      priority: "3",
      category: "3",
      completed: true,
    },
    {
      id: 4,
      text: "Зробити домашнє завдання",
      createdAt: "2025-11-04T16:00:00",
      updatedAt: null,
      deadline: "2025-11-18T10:00:00",
      priority: "1",
      category: "3",
      completed: false,
    },
    {
      id: 5,
      text: "Зробити домашнє завдання домашнє завдання домашнє завдання домашнє завдання домашнє завдання домашнє завдання домашнє завдання домашнє завдання домашнє завдання",
      createdAt: "2025-11-04T16:00:00",
      updatedAt: null,
      deadline: "2025-11-18T10:00:00",
      priority: "1",
      category: "3",
      completed: false,
    },
  ]);
  const [filter, setFilter] = useState("all"); // 'all' | 'active' | 'completed'
  const [sortType, setSortType] = useState("date"); // 'date' | 'alpha' | 'manual'
  const [sortOrder, setSortOrder] = useState("desc"); // 'asc' | 'desc'

  const [searchTerm, setSearchTerm] = useState("");
  const [importError, setImportError] = useState("");
  const [showCreatedAt, setShowCreatedAt] = useState(true);
  const [showDeadline, setShowDeadline] = useState(true);

  const generateId = () => Date.now() + Math.random();

  const addTodo = (text, priority, category, deadline) => {
    const newTask = {
      id: generateId(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: null,
      deadline: deadline,
      priority: priority,
      category: category,
    };

    setTodos([...todos, newTask]);
  };

  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        const updated = { ...todo, completed: !todo.completed };

        if (!todo.completed && updated.completed) {
          const audio = new Audio("/sounds/complete.mp3");
          audio.play().catch(() => {});
        }

        if (todo.completed && !updated.completed) {
          const audio = new Audio("/sounds/unchecked.mp3");
          audio.play().catch(() => {});
        }

        return updated;
      }
      return todo;
    });

    setTodos(updatedTodos);
  };

  const deleteTodo = (id) => {
    const todoToDelete = todos.find((todo) => todo.id === id);
    if (!todoToDelete) return;

    const confirmed = window.confirm(
      `Ви дійсно хочете видалити завдання:\n"${todoToDelete.text}"?`
    );

    if (confirmed) {
      const filteredTodos = todos.filter((todo) => todo.id != id);
      setTodos(filteredTodos);
    }
  };

  const editTodo = (id, newData) => {
    console.log(newData);
    const updated = todos.map((todo) =>
      todo.id === id
        ? { ...todo, ...newData, updatedAt: new Date().toISOString() }
        : todo
    );
    setTodos(updated);
  };

  const clearCompleted = () => {
    const todosToDelete = todos.filter((todo) => todo.completed);
    if (!todosToDelete.length) return;

    const confirmed = window.confirm(
      `Ви дійсно хочете видалити завдання:\n${todosToDelete
        .map((todo) => todo.text)
        .join("\n")}\n?`
    );

    if (confirmed) {
      const filteredTodos = todos.filter((todo) => !todo.completed);
      setTodos(filteredTodos);
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(todos, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `todos_${Date.now()}.json`;
    link.click();

    URL.revokeObjectURL(URL);
  };
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedTodos = JSON.parse(event.target.result);
        if (Array.isArray(importedTodos)) {
          setTodos((prevTodos) => {
            const updated = [...prevTodos];

            importedTodos.forEach((newTodo) => {
              const index = updated.findIndex((t) => t.id === newTodo.id);
              if (index !== -1) {
                // overwrite existing task with same id
                updated[index] = newTodo;
              } else {
                // add as new task
                updated.push(newTodo);
              }
            });

            setImportError("");
            return updated;
          });
        } else {
          setImportError("Файл не містить правильний формат JSON!");
        }
      } catch (error) {
        console.log(error);
        setImportError("Помилка при читанні JSON!");
      }
    };
    reader.readAsText(file);
  };

  const getFilteredTodos = () => {
    let filtered = todos;

    if (filter === "active") {
      filtered = filtered.filter((todo) => !todo.completed);
    }
    if (filter === "completed") {
      filtered = filtered.filter((todo) => todo.completed);
    }
    if (searchTerm.trim()) {
      filtered = filtered.filter((todo) =>
        todo.text.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 🧠 Apply sorting here, after filtering
    if (sortType != "manual") {
      filtered = [...filtered].sort((a, b) => {
        if (sortType === "alpha") {
          return sortOrder === "asc"
            ? a.text.localeCompare(b.text)
            : b.text.localeCompare(a.text);
        } else if (sortType === "date") {
          return sortOrder === "asc"
            ? new Date(a.deadline) - new Date(b.deadline)
            : new Date(b.deadline) - new Date(a.deadline);
        } else if (sortType === "priority") {
          return sortOrder === "desc"
            ? a.priority - b.priority
            : b.priority - a.priority;
        }
        return 0;
      });
    }

    return filtered;
  };

  const filteredTodos = getFilteredTodos();

  return (
    <div className="todo-container">
      <div className="header">
        <h1 className="header-title">My Todo List</h1>
        <ThemeToggle />
      </div>

      <TodoStats todos={todos} />

      <TodoForm onAddTodo={addTodo} />
      <SearchBar searchTerm={searchTerm} onChange={setSearchTerm} />
      <TodoTabs activeFilter={filter} onFilterChange={setFilter}>
        <div className="show-info">
          <label>
            <input
              type="checkbox"
              checked={showCreatedAt}
              onChange={(e) => setShowCreatedAt(e.target.checked)}
            />
            Показати дату створення
          </label>

          <label>
            <input
              type="checkbox"
              checked={showDeadline}
              onChange={(e) => setShowDeadline(e.target.checked)}
            />
            Показати дедлайн
          </label>
        </div>
      </TodoTabs>

      <SortControls
        onSortChange={(type, order) => {
          setSortType(type);
          setSortOrder(order);
        }}
        sortType={sortType}
        sortOrder={sortOrder}
      />

      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
        setTodos={setTodos}
        sortType={sortType}
        setSortType={setSortType}
        showCreatedAt={showCreatedAt}
        showDeadline={showDeadline}
        filter={filter}
      ></TodoList>
      {todos.filter((todo) => todo.completed).length > 0 && (
        <div>
          <button className="clear" onClick={clearCompleted}>
            Очистити виконані
          </button>
        </div>
      )}

      <ExportImport
        onExport={handleExport}
        onImport={handleImport}
        onImportError={importError}
      />
      <Tutorial />
    </div>
  );
}

export default App;
