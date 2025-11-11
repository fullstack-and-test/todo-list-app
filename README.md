# 📝 Todo List App

A simple yet powerful **React-based Todo List** built with **Vite**.  
It supports task creation, sorting, filtering, drag-and-drop reordering, import/export, and dark theme.

---

## 🚀 How to Run

```bash
# 1. Clone the repository
git clone https://github.com/your-username/todo-list-app.git
cd todo-list-app

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

---

## ✨ Implemented Features

- ✅ Add, edit, delete, and complete tasks  
- 🕓 Show creation and deadline dates (toggle visibility)  
- 🔊 Audio feedback for checking/unchecking tasks  
- 🗂 Filter by **All / Active / Completed**  
- 🔍 Search tasks by text  
- ↕ Sort by **date**, **alphabet**, **priority**, or **manual drag order**  
- ✏️ Double-click to edit task text or deadline inline
- ❌ Delete individual tasks with confirmation dialog
🧹 Clear all completed tasks at once
- 📦 Export and import tasks as JSON files  
- 🌗 Theme toggle (light/dark mode)  
- 📊 Task statistics (total, completed, active)  
- 🧩 Tutorial and user-friendly interface
- 🧱 Built with `React`, `react-beautiful-dnd`, and `Vite`

---

## 🧰 Scripts

| Command         | Description                  |
|-----------------|------------------------------|
| `npm run dev`   | Run development server       |
| `npm run build` | Build for production         |
| `npm run preview` | Preview production build   |
| `npm run lint`  | Run ESLint for code quality  |

---

## 🧑‍💻 Tech Stack

- **React 18**
- **Vite 7**
- **react-beautiful-dnd**
- **ESLint + React Hooks plugin**

---

## 📁 Project Structure

```
src/
├── components
│   ├── App.jsx
│   ├── EmptyState.jsx
│   ├── ExportImport.jsx
│   ├── SearchBar.jsx
│   ├── SortControls.jsx
│   ├── ThemeToggle.jsx
│   ├── TodoForm.jsx
│   ├── TodoItem.jsx
│   ├── TodoList.jsx
│   ├── TodoStats.jsx
│   ├── TodoTabs.jsx
│   └── Tutorial.jsx
├── index.jsx
└── styles
    └── App.css


```

---

## 🧩 License

MIT License © 2025  
Created with ❤️ using React and Vite.
