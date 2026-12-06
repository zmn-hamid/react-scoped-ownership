import { useState, type SubmitEvent } from "react";
import {
  TODO_CATEGORIES,
  type TodoCategory,
  type TodoDraft,
  type TodoPriority,
} from "@/entities/Todo/model";

type TodoComposerProps = {
  onCreate: (draft: TodoDraft) => void;
};

const EMPTY_DRAFT: TodoDraft = {
  title: "",
  notes: "",
  category: "Personal",
  priority: "normal",
  dueDate: "",
};

export function TodoComposer({ onCreate }: TodoComposerProps) {
  const [draft, setDraft] = useState<TodoDraft>(EMPTY_DRAFT);

  function update<K extends keyof TodoDraft>(key: K, value: TodoDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) return;

    onCreate({
      ...draft,
      title,
      notes: draft.notes.trim(),
      dueDate: draft.dueDate || null,
    });
    setDraft(EMPTY_DRAFT);
  }

  return (
    <form className="composer panel-card" onSubmit={submit}>
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Capture</p>
          <h2>New task</h2>
        </div>
        <span className="plus-mark" aria-hidden="true">
          +
        </span>
      </div>
      <label className="field-label" htmlFor="todo-title">
        Task
      </label>
      <input
        autoComplete="off"
        id="todo-title"
        maxLength={100}
        onChange={(event) => update("title", event.target.value)}
        placeholder="e.g. Prepare the project brief"
        required
        value={draft.title}
      />
      <label className="field-label" htmlFor="todo-notes">
        Notes <span>optional</span>
      </label>
      <textarea
        id="todo-notes"
        onChange={(event) => update("notes", event.target.value)}
        placeholder="Add a little context..."
        rows={3}
        value={draft.notes}
      />
      <div className="form-two-column">
        <div>
          <label className="field-label" htmlFor="todo-category">
            Area
          </label>
          <select
            id="todo-category"
            onChange={(event) =>
              update("category", event.target.value as TodoCategory)
            }
            value={draft.category}
          >
            {TODO_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="todo-priority">
            Priority
          </label>
          <select
            id="todo-priority"
            onChange={(event) =>
              update("priority", event.target.value as TodoPriority)
            }
            value={draft.priority}
          >
            <option value="low">Low</option>
            <option value="normal">Normal</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>
      <label className="field-label" htmlFor="todo-due-date">
        Due date <span>optional</span>
      </label>
      <input
        id="todo-due-date"
        onChange={(event) => update("dueDate", event.target.value)}
        type="date"
        value={draft.dueDate ?? ""}
      />
      <button className="primary-button create-button" type="submit">
        Add to my list <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
