export type Task = {
  id: number;
  title: string;
  category: string;
  completed: boolean;
};

export type Filter = "all" | "active" | "completed";

export function addTask(tasks: Task[], title: string, category?: string): Task[] {
  const trimmedTitle = title.trim();
  if (!trimmedTitle) return tasks;

  const maxId = tasks.reduce((max, task) => Math.max(max, task.id), 0);
  const newId = maxId + 1;

  const newTask: Task = {
    id: newId,
    title: trimmedTitle,
    category: category?.trim() || "General",
    completed: false,
  };

  return [...tasks, newTask];
}

export function toggleTaskCompleted(tasks: Task[], id: number): Task[] {
  return tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
}

export function deleteTask(tasks: Task[], id: number): Task[] {
  return tasks.filter(task => task.id !== id);
}

export function getFilteredTasks(tasks: Task[], filter: Filter): Task[] {
  if (filter === "active") return tasks.filter(task => !task.completed);
  if (filter === "completed") return tasks.filter(task => task.completed);
  return tasks;
}

export function summarizeTasks(tasks: Task[]): string {
  if (tasks.length === 0) return "";

  const counts = tasks.reduce<Record<string, number>>((groups, task) => {
    const cat = task.category;
    groups[cat] = (groups[cat] || 0) + 1;
    return groups;
  }, {});

  return Object.entries(counts)
    .map(([cat, count]) => `${cat}:${count}`)
    .join(" | ");
}

export function updateTaskTitle(tasks: Task[], id: number, newTitle: string) : Task[] {
  const trimmed = newTitle.trim()
  if(!trimmed) return tasks

  return tasks.map(task => task.id === id ? {... task, title: trimmed} : task)
}

export function renameCategory(tasks: Task[], oldName: string, newName: string) : Task[]{

  const trimmedOld = oldName.trim()
  const trimmedNew = newName.trim()

  if (!trimmedOld || !trimmedNew || trimmedOld === trimmedNew) {
    return tasks;
  }
  return tasks.map(task => task.category === trimmedOld ? {... task, category: trimmedNew} : task)
}