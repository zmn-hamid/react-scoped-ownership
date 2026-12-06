import type { Todo } from "@/entities/Todo/model";
import { InsightsPanel } from "@/components/InsightsPanel/InsightsPanel";

type InsightsSurfaceProps = {
  todos: Todo[];
};

export function InsightsSurface({ todos }: InsightsSurfaceProps) {
  return (
    <section className="surface insights-surface">
      <InsightsPanel todos={todos} />
    </section>
  );
}
