import { randomUUID } from 'node:crypto';

// Tasks live in memory, so they are lost when the server restarts.
const tasks = [];

export async function listTasks() {
  return tasks;
}

export async function getTask(id) {
  return tasks.find((task) => task.id === id);
}

export async function createTask({ title }) {
  const task = {
    id: randomUUID(),
    title,
    done: false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  return task;
}

// Returns the updated task, or undefined if the id doesn't exist.
export async function updateTask(id, { title, done }) {
  const task = await getTask(id);
  if (!task) return undefined;

  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;
  return task;
}

// Returns true if a task was deleted, or false if the id doesn't exist.
export async function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
}
