type AppSurface = "tasks" | "insights";

type SurfaceNavigationProps = {
  activeSurface: AppSurface;
  activeTodos: number;
  onChange: (surface: AppSurface) => void;
};

export function SurfaceNavigation({
  activeSurface,
  activeTodos,
  onChange,
}: SurfaceNavigationProps) {
  return (
    <nav className="surface-navigation" aria-label="Application surfaces">
      <button
        className={
          activeSurface === "tasks" ? "nav-link is-active" : "nav-link"
        }
        onClick={() => onChange("tasks")}
        type="button"
      >
        My tasks <span className="nav-count">{activeTodos}</span>
      </button>
      <button
        className={
          activeSurface === "insights" ? "nav-link is-active" : "nav-link"
        }
        onClick={() => onChange("insights")}
        type="button"
      >
        Insights
      </button>
    </nav>
  );
}
