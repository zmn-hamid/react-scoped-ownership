import { useEffect, useReducer } from "react";
import {
  createTodo,
  isStoredTodoList,
  todoReducer,
  type Todo,
} from "@/entities/Todo/model";
import { createId } from "@/shared/create-id";
import { getDateOffset } from "@/shared/format-date";

const STORAGE_KEY = "scoped-ownership.todos.v1";

function createStarterTodos(): Todo[] {
  const now = new Date().toISOString();
  return [
    createTodo(
      createId(),
      {
        title: "Sketch the week",
        notes: "Choose the three outcomes that matter most.",
        category: "Work",
        priority: "high",
        dueDate: getDateOffset(0),
      },
      now,
    ),
    createTodo(
      createId(),
      {
        title: "Read a chapter",
        notes: "A little progress is still progress.",
        category: "Personal",
        priority: "low",
        dueDate: getDateOffset(2),
      },
      now,
    ),
    createTodo(
      createId(),
      {
        title: "Review the ownership guide",
        notes: "Notice which scope owns each decision.",
        category: "Learning",
        priority: "normal",
        dueDate: null,
      },
      now,
    ),
  ];
}

function loadTodos(): Todo[] {
  if (typeof window === "undefined") return createStarterTodos();

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return createStarterTodos();
    const parsed: unknown = JSON.parse(stored);
    return isStoredTodoList(parsed) ? parsed : createStarterTodos();
  } catch {
    return createStarterTodos();
  }
}

export function useTodoStore() {
  const [todos, dispatch] = useReducer(todoReducer, undefined, loadTodos);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // The app remains usable when browser storage is unavailable or full.
    }
  }, [todos]);

  return { todos, dispatch };
}
