import { useMemo, useState } from "react";
import type {
  Todo,
  TodoCategory,
  TodoStatusFilter,
  TodoView,
} from "@/entities/Todo/model";
import { filterTodos } from "@/entities/Todo/model";

export function useWorkspaceView(todos: Todo[]) {
  const [status, setStatus] = useState<TodoStatusFilter>("all");
  const [category, setCategory] = useState<TodoCategory | "all">("all");
  const [text, setText] = useState("");
  const [view, setView] = useState<TodoView>("list");
  const visibleTodos = useMemo(
    () => filterTodos(todos, { status, category, text }),
    [todos, status, category, text],
  );

  return {
    status,
    setStatus,
    category,
    setCategory,
    text,
    setText,
    view,
    setView,
    visibleTodos,
  };
}
