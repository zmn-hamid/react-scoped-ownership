import { getTodoStats, type Todo } from "@/entities/Todo/model";
import { SurfaceBrand } from "@/@components/SurfaceBrand/SurfaceBrand";
import { MetricCard } from "./_ui/MetricCard";
import { UpcomingTodo } from "./_ui/UpcomingTodo";

type InsightsPanelProps = {
  todos: Todo[];
};

export function InsightsPanel({ todos }: InsightsPanelProps) {
  const stats = getTodoStats(todos);
  const upcoming = todos
    .filter((todo) => !todo.completed && todo.dueDate !== null)
    .sort((left, right) => left.dueDate!.localeCompare(right.dueDate!))
    .slice(0, 5);
  const completionRate =
    stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  return (
    <section className="insights-panel">
      <header className="insights-heading">
        <SurfaceBrand compact />
        <div>
          <p className="eyebrow">A little perspective</p>
          <h1>Your progress, in focus.</h1>
          <p>Small wins add up. Here is where your attention is going.</p>
        </div>
      </header>
      <div className="metrics-grid">
        <MetricCard
          detail={`${completionRate}% of all tasks`}
          label="Completed"
          tone="green"
          value={stats.completed}
        />
        <MetricCard
          detail="Waiting for your next step"
          label="In progress"
          tone="blue"
          value={stats.active}
        />
        <MetricCard
          detail="Keep an eye on these"
          label="Due today"
          tone="amber"
          value={stats.dueToday}
        />
        <MetricCard
          detail="A good place to begin"
          label="Overdue"
          tone="rose"
          value={stats.overdue}
        />
      </div>
      <div className="insights-lower-grid">
        <section className="insights-card">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Coming up</p>
              <h2>Next on your list</h2>
            </div>
            <span className="subtle-count">{upcoming.length} tasks</span>
          </div>
          {upcoming.length > 0 ? (
            <ul className="upcoming-list">
              {upcoming.map((todo) => (
                <UpcomingTodo key={todo.id} todo={todo} />
              ))}
            </ul>
          ) : (
            <p className="insights-empty">
              Add a due date to see what is next.
            </p>
          )}
        </section>
        <section className="insights-card focus-card">
          <p className="eyebrow">Priority check</p>
          <h2>What needs focus?</h2>
          <div className="focus-number">{stats.highPriority}</div>
          <p>
            {stats.highPriority === 1
              ? "high-priority task is still open."
              : "high-priority tasks are still open."}
          </p>
          <div
            className="focus-meter"
            aria-label={`${stats.highPriority} high-priority tasks`}
          >
            <span
              style={{
                width: `${
                  stats.active === 0
                    ? 0
                    : Math.min((stats.highPriority / stats.active) * 100, 100)
                }%`,
              }}
            />
          </div>
          <small>Based on your active tasks</small>
        </section>
      </div>
    </section>
  );
}
