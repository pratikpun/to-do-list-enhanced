"use client";

import { useState } from "react";

type TaskFormProps = {
  onAdd: (title: string, category: string) => void;
};

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(title, category);
    setTitle("");
    setCategory("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        className="border px-2 py-1 flex-1"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      ></input>
      <input
        className="border px-2 py-1 flex-1"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      ></input>

      <button className="border px-3 py-1">Add task</button>
    </form>
  );
}
