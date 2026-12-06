import {
  createTodo,
  getTodoStats,
  type Todo,
  type TodoAction,
  type TodoDraft,
} from "@/entities/Todo/model";
import { createId } from "@/shared/create-id";
import { TodoBoard } from "./TodoBoard/TodoBoard";
import { TodoComposer } from "./TodoComposer/TodoComposer";
import { TodoFilters } from "./TodoFilters/TodoFilters";
import { TodoList } from "./TodoList/TodoList";
import { WorkspaceHeader } from "./_ui/WorkspaceHeader";
import { useWorkspaceView } from "./_model/useWorkspaceView";

type TodoWorkspaceProps = {
  todos: Todo[];
  onAction: (action: TodoAction) => void;
};

export function TodoWorkspace({ todos, onAction }: TodoWorkspaceProps) {
  const view = useWorkspaceView(todos);
  const stats = getTodoStats(todos);

  function addTodo(draft: TodoDraft) {
    onAction({ type: "add", todo: createTodo(createId(), draft) });
  }

  function toggleTodo(id: string) {
    onAction({ type: "toggle", id, at: new Date().toISOString() });
  }

  return (
    <section className="todo-workspace" aria-label="Todo workspace">
      <WorkspaceHeader
        onClearCompleted={() => onAction({ type: "clear-completed" })}
        stats={stats}
      />
      <div className="workspace-columns">
        <aside className="workspace-sidebar">
          <TodoComposer onCreate={addTodo} />
          <TodoFilters
            category={view.category}
            onCategoryChange={view.setCategory}
            onStatusChange={view.setStatus}
            onTextChange={view.setText}
            onViewChange={view.setView}
            status={view.status}
            text={view.text}
            view={view.view}
          />
        </aside>
        <section className="task-area" aria-live="polite">
          <div className="task-area-heading">
            <div>
              <p className="eyebrow">A steady pace wins</p>
              <h2>
                {view.status === "all"
                  ? "Your tasks"
                  : view.status === "active"
                    ? "In progress"
                    : "Completed"}
              </h2>
            </div>
            <span className="result-count">
              {view.visibleTodos.length} shown
            </span>
          </div>
          {view.view === "list" ? (
            <TodoList
              onRemove={(id) => onAction({ type: "remove", id })}
              onToggle={toggleTodo}
              todos={view.visibleTodos}
            />
          ) : (
            <TodoBoard
              onRemove={(id) => onAction({ type: "remove", id })}
              onToggle={toggleTodo}
              todos={view.visibleTodos}
            />
          )}
        </section>
      </div>
    </section>
  );
}
