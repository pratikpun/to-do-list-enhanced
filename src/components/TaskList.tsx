"use client";

import type { Task } from "@/lib/taskModel";
import { useState } from "react";

type TaskListProps = {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEditTitle: (id: number, newTitle: string) => void;
};

export function TaskList({
  tasks,
  onToggle,
  onDelete,
  onEditTitle,
}: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="text-sm text-gray-500">No tasks yet.</p>;
  }

  return (
    <ul className="space=y-2">
      {tasks.map((task) => (
        <TaskListItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEditTitle={onEditTitle}
        />
      ))}
    </ul>
  );
}

type TaskListItemProp = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEditTitle: (id: number, newTitle: string) => void;
};

function TaskListItem({
  task,
  onToggle,
  onDelete,
  onEditTitle,
}: TaskListItemProp) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);

  const startEditing = () => {
    setDraftTitle(task.title);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraftTitle(task.title);
    setIsEditing(false);
  };

  const commitEditing = () => {
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      setIsEditing(false);
      setDraftTitle(task.title);
      return;
    }

    if (trimmed !== task.title) {
      onEditTitle(task.id, trimmed);
    }
    setIsEditing(false);
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    console.log("typing: ", e.key);
    if (e.key === "Enter") {
      commitEditing();
    } else if (e.key === "Escape") {
      cancelEditing;
    }
  };

  return (
    <li className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      {isEditing ? (
        <input
          className="border px-1 py-0.5 flex-1 text-sm"
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          onBlur={commitEditing}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span
          className={
            "cursor-text " + (task.completed ? "line-through opacity-60" : "")
          }
          onClick={startEditing}
        >
          {task.title} [{task.category}]
        </span>
      )}

      <button
        className="ml-2 text-xs bg-red-500 text-white px-2 py-1 rounded"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </li>
  );
}
