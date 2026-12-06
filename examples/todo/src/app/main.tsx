import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TodoApp } from "@/compositions/TodoApp/TodoApp";
import "@/shared/styles.css";

const mount = document.getElementById("root");

if (!mount) {
  throw new Error("Missing #root application mount");
}

createRoot(mount).render(
  <StrictMode>
    <TodoApp />
  </StrictMode>,
);
