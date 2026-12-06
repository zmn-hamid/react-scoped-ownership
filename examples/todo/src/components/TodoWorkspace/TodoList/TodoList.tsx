import type { Todo } from "@/entities/Todo/model";
import { TodoRow } from "./_ui/TodoRow";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export function TodoList({ todos, onToggle, onRemove }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">
          ✳
        </span>
        <h3>No tasks match this view</h3>
        <p>Try another filter or add a new task to get moving.</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoRow
          key={todo.id}
          onRemove={onRemove}
          onToggle={onToggle}
          todo={todo}
        />
      ))}
    </ul>
  );
}
