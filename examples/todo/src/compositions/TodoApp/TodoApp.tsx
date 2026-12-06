import { useState } from "react";
import { SurfaceBrand } from "@/@components/SurfaceBrand/SurfaceBrand";
import { InsightsSurface } from "./InsightsSurface/InsightsSurface";
import { TodoSurface } from "./TodoSurface/TodoSurface";
import { SurfaceNavigation } from "./_ui/SurfaceNavigation";
import { useTodoStore } from "./_model/useTodoStore";

type AppSurface = "tasks" | "insights";

export function TodoApp() {
  const [activeSurface, setActiveSurface] = useState<AppSurface>("tasks");
  const { todos, dispatch } = useTodoStore();
  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="app-shell">
      <header className="app-topbar">
        <SurfaceBrand />
        <SurfaceNavigation
          activeSurface={activeSurface}
          activeTodos={activeCount}
          onChange={setActiveSurface}
        />
        <span className="sync-indicator">
          <span /> Saved on this device
        </span>
      </header>
      <main className="app-main">
        {activeSurface === "tasks" ? (
          <TodoSurface todos={todos} onAction={dispatch} />
        ) : (
          <InsightsSurface todos={todos} />
        )}
      </main>
      <footer className="app-footer">
        <span>daymark</span>
        <span>Thoughtful work, one task at a time.</span>
      </footer>
    </div>
  );
}
