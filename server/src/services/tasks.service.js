import mongoose from 'mongoose';
import Task from '../models/task.model.js';

// Every function takes the owner's user id and only touches that user's tasks.
// Someone else's task looks the same as one that doesn't exist.
//
// Mongoose throws on ids it can't convert to an ObjectId,
// so each function that takes an id checks it first.

export async function listTasks(owner) {
  return Task.find({ owner });
}

// Returns null if the id is invalid or doesn't exist.
export async function getTask(owner, id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Task.findOne({ _id: id, owner });
}

export async function createTask(owner, { title, done, dueDate, priority }) {
  return Task.create({ owner, title, done, dueDate, priority });
}

// Returns the updated task, or null if the id is invalid or doesn't exist.
// Mongoose ignores fields that are undefined.
export async function updateTask(
  owner,
  id,
  { title, done, dueDate, priority },
) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Task.findOneAndUpdate(
    { _id: id, owner },
    { title, done, dueDate, priority },
    { returnDocument: 'after', runValidators: true },
  );
}

// Returns true if a task was deleted, or false if the id is invalid or doesn't exist.
export async function deleteTask(owner, id) {
  if (!mongoose.isValidObjectId(id)) return false;
  const task = await Task.findOneAndDelete({ _id: id, owner });
  return task !== null;
}
