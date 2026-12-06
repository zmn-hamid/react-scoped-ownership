import type { TodoStats } from "@/entities/Todo/model";

type WorkspaceHeaderProps = {
  stats: TodoStats;
  onClearCompleted: () => void;
};

export function WorkspaceHeader({
  stats,
  onClearCompleted,
}: WorkspaceHeaderProps) {
  return (
    <header className="workspace-header">
      <div>
        <p className="eyebrow">Your personal command center</p>
        <h1>Make room for what matters.</h1>
        <p className="workspace-subtitle">
          Capture the work, choose a priority, and take it one step at a time.
        </p>
      </div>
      {stats.completed > 0 && (
        <button
          className="text-button clear-completed"
          onClick={onClearCompleted}
          type="button"
        >
          Clear {stats.completed} completed
        </button>
      )}
    </header>
  );
}
