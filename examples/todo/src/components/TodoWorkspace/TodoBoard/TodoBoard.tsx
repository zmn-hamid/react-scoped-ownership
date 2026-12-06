import {
  TODO_CATEGORIES,
  type Todo,
  type TodoCategory,
} from "@/entities/Todo/model";
import { TodoCard } from "./_ui/TodoCard";

type TodoBoardProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export function TodoBoard({ todos, onToggle, onRemove }: TodoBoardProps) {
  return (
    <div className="todo-board">
      {TODO_CATEGORIES.map((category: TodoCategory) => {
        const categoryTodos = todos.filter(
          (todo) => todo.category === category,
        );
        return (
          <section className="board-column" key={category}>
            <header className="board-column-header">
              <h3>{category}</h3>
              <span>{categoryTodos.length}</span>
            </header>
            {categoryTodos.length === 0 ? (
              <p className="board-empty">Nothing in this area.</p>
            ) : (
              <div className="board-card-list">
                {categoryTodos.map((todo) => (
                  <TodoCard
                    key={todo.id}
                    onRemove={onRemove}
                    onToggle={onToggle}
                    todo={todo}
                  />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
