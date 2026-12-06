export const TODO_CATEGORIES = ["Work", "Personal", "Learning"] as const;

export type TodoCategory = (typeof TODO_CATEGORIES)[number];
export type TodoPriority = "low" | "normal" | "high";
export type TodoStatusFilter = "all" | "active" | "completed";
export type TodoView = "list" | "board";

export type Todo = {
  id: string;
  title: string;
  notes: string;
  category: TodoCategory;
  priority: TodoPriority;
  dueDate: string | null;
  completed: boolean;
  createdAt: string;
  completedAt: string | null;
};

export type TodoDraft = Pick<
  Todo,
  "title" | "notes" | "category" | "priority" | "dueDate"
>;

export type TodoAction =
  | { type: "add"; todo: Todo }
  | { type: "toggle"; id: string; at: string }
  | { type: "remove"; id: string }
  | { type: "clear-completed" };

export type TodoQuery = {
  status: TodoStatusFilter;
  category: TodoCategory | "all";
  text: string;
};

export type TodoStats = {
  total: number;
  active: number;
  completed: number;
  dueToday: number;
  overdue: number;
  highPriority: number;
};

export function createTodo(
  id: string,
  draft: TodoDraft,
  createdAt = new Date().toISOString(),
): Todo {
  return {
    ...draft,
    id,
    title: draft.title.trim(),
    notes: draft.notes.trim(),
    completed: false,
    createdAt,
    completedAt: null,
  };
}

export function todoReducer(todos: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "add":
      return [action.todo, ...todos];
    case "toggle":
      return todos.map((todo) => {
        if (todo.id !== action.id) return todo;
        const completed = !todo.completed;
        return {
          ...todo,
          completed,
          completedAt: completed ? action.at : null,
        };
      });
    case "remove":
      return todos.filter((todo) => todo.id !== action.id);
    case "clear-completed":
      return todos.filter((todo) => !todo.completed);
  }
}

export function filterTodos(todos: Todo[], query: TodoQuery): Todo[] {
  const normalizedText = query.text.trim().toLocaleLowerCase();

  return todos.filter((todo) => {
    const matchesStatus =
      query.status === "all" ||
      (query.status === "active" && !todo.completed) ||
      (query.status === "completed" && todo.completed);
    const matchesCategory =
      query.category === "all" || todo.category === query.category;
    const matchesText =
      !normalizedText ||
      `${todo.title} ${todo.notes}`
        .toLocaleLowerCase()
        .includes(normalizedText);
    return matchesStatus && matchesCategory && matchesText;
  });
}

export function getTodoStats(
  todos: Todo[],
  today = new Date().toISOString().slice(0, 10),
): TodoStats {
  const activeTodos = todos.filter((todo) => !todo.completed);

  return {
    total: todos.length,
    active: activeTodos.length,
    completed: todos.length - activeTodos.length,
    dueToday: activeTodos.filter((todo) => todo.dueDate === today).length,
    overdue: activeTodos.filter(
      (todo) => todo.dueDate !== null && todo.dueDate < today,
    ).length,
    highPriority: activeTodos.filter((todo) => todo.priority === "high").length,
  };
}

export function isStoredTodoList(value: unknown): value is Todo[] {
  if (!Array.isArray(value)) return false;

  return value.every((item: unknown) => {
    if (!item || typeof item !== "object") return false;
    const todo = item as Partial<Todo>;
    return (
      typeof todo.id === "string" &&
      typeof todo.title === "string" &&
      typeof todo.notes === "string" &&
      TODO_CATEGORIES.includes(todo.category as TodoCategory) &&
      ["low", "normal", "high"].includes(todo.priority ?? "") &&
      (todo.dueDate === null || typeof todo.dueDate === "string") &&
      typeof todo.completed === "boolean" &&
      typeof todo.createdAt === "string" &&
      (todo.completedAt === null || typeof todo.completedAt === "string")
    );
  });
}
