"use client";

import { useEffect, useState } from "react";
import {
  Task,
  Filter,
  addTask,
  toggleTaskCompleted,
  deleteTask,
  getFilteredTasks,
  summarizeTasks,
  updateTaskTitle,
  renameCategory,
} from "@/lib/taskModel";
import { TaskForm } from "@/src/components/TaskForm";
import { FilterBar } from "@/src/components/FilterBar";
import { TaskList } from "@/src/components/TaskList";
import { CategoryRenamer } from "@/src/components/CategoryRenamer";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  // Load from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem("tasks");
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        setTasks(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  // Save to localStorage when tasks change
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = (title: string, category: string) => {
    setTasks((prev) => addTask(prev, title, category));
  };

  const handleToggle = (id: number) => {
    setTasks((prev) => toggleTaskCompleted(prev, id));
  };

  const handleDelete = (id: number) => {
    setTasks((prev) => deleteTask(prev, id));
  };

  const handleEditTitle = (id: number, newTitle: string) => {
    setTasks((prev) => updateTaskTitle(prev, id, newTitle));
  };
  const handleRenameCategory = (oldName: string, newName: string) => {
    setTasks((prev) => renameCategory(prev, oldName, newName));
  };

  const visibleTasks = getFilteredTasks(tasks, filter);
  const summary = summarizeTasks(tasks) || "No tasks yet";

  return (
    <main className="min-h-screen p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Dev Tracker APP</h1>

      <TaskForm onAdd={handleAdd} />
      <FilterBar current={filter} onChange={setFilter} />

      <div className="mb-2 text-sm">{summary}</div>
      <CategoryRenamer onRename={handleRenameCategory} />
      <TaskList
        tasks={visibleTasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEditTitle={handleEditTitle}
      />
    </main>
  );
}
