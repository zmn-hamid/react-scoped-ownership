import type { Todo } from "@/entities/Todo/model";
import { formatDate } from "@/shared/format-date";
import { PriorityBadge } from "@/components/TodoWorkspace/@PriorityBadge/PriorityBadge";

type TodoRowProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export function TodoRow({ todo, onToggle, onRemove }: TodoRowProps) {
  const overdue =
    !todo.completed &&
    todo.dueDate !== null &&
    todo.dueDate < new Date().toISOString().slice(0, 10);

  return (
    <li className={todo.completed ? "todo-row is-complete" : "todo-row"}>
      <label className="todo-check-label">
        <input
          aria-label={`Mark ${todo.title} ${todo.completed ? "incomplete" : "complete"}`}
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          type="checkbox"
        />
        <span className="custom-check" aria-hidden="true">
          ✓
        </span>
      </label>
      <div className="todo-row-main">
        <div className="todo-row-title-line">
          <h3>{todo.title}</h3>
          <PriorityBadge priority={todo.priority} />
        </div>
        {todo.notes && <p className="todo-notes">{todo.notes}</p>}
        <div className="todo-row-meta">
          <span className="category-label">{todo.category}</span>
          {todo.dueDate && (
            <span className={overdue ? "due-label overdue" : "due-label"}>
              <span aria-hidden="true">◷</span>
              {overdue ? "Overdue · " : "Due "}
              {formatDate(todo.dueDate)}
            </span>
          )}
        </div>
      </div>
      <button
        aria-label={`Remove ${todo.title}`}
        className="icon-button remove-todo"
        onClick={() => onRemove(todo.id)}
        type="button"
      >
        ×
      </button>
    </li>
  );
}
