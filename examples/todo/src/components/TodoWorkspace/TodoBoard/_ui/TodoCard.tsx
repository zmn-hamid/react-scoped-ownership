import type { Todo } from "@/entities/Todo/model";
import { formatDate } from "@/shared/format-date";
import { PriorityBadge } from "@/components/TodoWorkspace/@PriorityBadge/PriorityBadge";

type TodoCardProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export function TodoCard({ todo, onToggle, onRemove }: TodoCardProps) {
  return (
    <article
      className={todo.completed ? "board-card is-complete" : "board-card"}
    >
      <div className="board-card-topline">
        <span className="category-label">{todo.category}</span>
        <button
          aria-label={`Remove ${todo.title}`}
          className="icon-button remove-todo"
          onClick={() => onRemove(todo.id)}
          type="button"
        >
          ×
        </button>
      </div>
      <h3>{todo.title}</h3>
      {todo.notes && <p className="todo-notes">{todo.notes}</p>}
      <div className="board-card-footer">
        <PriorityBadge priority={todo.priority} />
        {todo.dueDate && (
          <span className="due-label">{formatDate(todo.dueDate)}</span>
        )}
      </div>
      <button
        className={todo.completed ? "complete-task completed" : "complete-task"}
        onClick={() => onToggle(todo.id)}
        type="button"
      >
        {todo.completed ? "✓ Completed" : "Mark complete"}
      </button>
    </article>
  );
}
