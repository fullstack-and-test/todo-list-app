import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import TodoItem from "./TodoItem";
import EmptyState from "./EmptyState";
import "./TodoList.css";

export default function TodoList({
  todos,
  onToggle,
  onDelete,
  onEdit,
  onUpdateDeadline,
  setTodos,
  setSortType,
  showCreatedAt,
  showDeadline,
  filter,
}) {
  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reordered = Array.from(todos);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);

    setSortType("manual");
    setTodos(reordered);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="todos">
        {(provided) => (
          <ul
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="todo-list"
          >
            {todos.length === 0 ? (
              <li>
                <EmptyState filter={filter} />
              </li>
            ) : (
              todos.map((todo, index) => (
                <Draggable
                  key={todo.id}
                  draggableId={todo.id.toString()}
                  index={index}
                >
                  {(provided, snapshot) => (
                    <li
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`todo-item-wrapper ${
                        snapshot.isDragging ? "dragging" : ""
                      }`}
                      style={provided.draggableProps.style}
                    >
                      <TodoItem
                        todo={todo}
                        onToggle={onToggle}
                        onDelete={onDelete}
                        onEdit={onEdit}
                        onUpdateDeadline={onUpdateDeadline}
                        showCreatedAt={showCreatedAt}
                        showDeadline={showDeadline}
                      />
                    </li>
                  )}
                </Draggable>
              ))
            )}
            {provided.placeholder}
          </ul>
        )}
      </Droppable>
    </DragDropContext>
  );
}
