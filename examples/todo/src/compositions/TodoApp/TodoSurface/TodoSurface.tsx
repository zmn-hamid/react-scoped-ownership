import type { Todo, TodoAction } from "@/entities/Todo/model";
import { SurfaceBrand } from "@/@components/SurfaceBrand/SurfaceBrand";
import { TodoWorkspace } from "@/components/TodoWorkspace/TodoWorkspace";

type TodoSurfaceProps = {
  todos: Todo[];
  onAction: (action: TodoAction) => void;
};

export function TodoSurface({ todos, onAction }: TodoSurfaceProps) {
  return (
    <section className="surface todo-surface">
      <div className="surface-kicker">
        <SurfaceBrand compact />
        <span>Monday, made manageable</span>
      </div>
      <TodoWorkspace onAction={onAction} todos={todos} />
    </section>
  );
}
