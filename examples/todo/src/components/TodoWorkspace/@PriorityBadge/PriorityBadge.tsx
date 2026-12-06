import type { TodoPriority } from "@/entities/Todo/model";

type PriorityBadgeProps = {
  priority: TodoPriority;
};

const LABELS: Record<TodoPriority, string> = {
  low: "Low",
  normal: "Normal",
  high: "High",
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span className={`priority-badge priority-${priority}`}>
      <span className="priority-dot" aria-hidden="true" />
      {LABELS[priority]}
    </span>
  );
}
