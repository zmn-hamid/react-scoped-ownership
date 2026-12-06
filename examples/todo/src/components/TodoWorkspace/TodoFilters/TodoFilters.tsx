import {
  TODO_CATEGORIES,
  type TodoCategory,
  type TodoStatusFilter,
  type TodoView,
} from "@/entities/Todo/model";

type TodoFiltersProps = {
  status: TodoStatusFilter;
  category: TodoCategory | "all";
  text: string;
  view: TodoView;
  onStatusChange: (status: TodoStatusFilter) => void;
  onCategoryChange: (category: TodoCategory | "all") => void;
  onTextChange: (text: string) => void;
  onViewChange: (view: TodoView) => void;
};

const STATUS_OPTIONS: { value: TodoStatusFilter; label: string }[] = [
  { value: "all", label: "Everything" },
  { value: "active", label: "In progress" },
  { value: "completed", label: "Completed" },
];

export function TodoFilters({
  status,
  category,
  text,
  view,
  onStatusChange,
  onCategoryChange,
  onTextChange,
  onViewChange,
}: TodoFiltersProps) {
  return (
    <section className="filters" aria-label="Filter and view tasks">
      <label className="search-field">
        <span className="search-icon" aria-hidden="true">
          ⌕
        </span>
        <span className="sr-only">Search tasks</span>
        <input
          onChange={(event) => onTextChange(event.target.value)}
          placeholder="Search your tasks"
          type="search"
          value={text}
        />
      </label>
      <div className="filter-group">
        <p className="filter-label">Show</p>
        <div className="filter-pills">
          {STATUS_OPTIONS.map((option) => (
            <button
              aria-pressed={status === option.value}
              className={
                status === option.value ? "filter-pill selected" : "filter-pill"
              }
              key={option.value}
              onClick={() => onStatusChange(option.value)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-row">
        <label className="filter-select-label" htmlFor="filter-category">
          Area
        </label>
        <select
          id="filter-category"
          onChange={(event) =>
            onCategoryChange(event.target.value as TodoCategory | "all")
          }
          value={category}
        >
          <option value="all">All areas</option>
          {TODO_CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className="view-toggle" aria-label="Task layout" role="group">
        <button
          aria-pressed={view === "list"}
          className={view === "list" ? "view-button selected" : "view-button"}
          onClick={() => onViewChange("list")}
          type="button"
        >
          <span aria-hidden="true">☷</span> List
        </button>
        <button
          aria-pressed={view === "board"}
          className={view === "board" ? "view-button selected" : "view-button"}
          onClick={() => onViewChange("board")}
          type="button"
        >
          <span aria-hidden="true">▦</span> Board
        </button>
      </div>
    </section>
  );
}
