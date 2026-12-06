import type { Todo } from "@/entities/Todo/model";
import { formatDate } from "@/shared/format-date";

type UpcomingTodoProps = {
  todo: Todo;
};

export function UpcomingTodo({ todo }: UpcomingTodoProps) {
  return (
    <li className="upcoming-todo">
      <span className="upcoming-date">
        {todo.dueDate ? formatDate(todo.dueDate) : "—"}
      </span>
      <span className="upcoming-title">{todo.title}</span>
      <span className={`mini-priority mini-${todo.priority}`}>
        {todo.priority}
      </span>
    </li>
  );
}
