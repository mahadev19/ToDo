import { PRIORITIES } from '../models/task.model.js';
import * as tasksService from '../services/tasks.service.js';

// Express 5 passes errors from async functions to the error handler,
// so these don't need try/catch.

function isValidTitle(title) {
  return typeof title === 'string' && title.trim() !== '';
}

// Returns an error message, or null if the fields are valid.
// Fields that aren't sent are skipped.
function findDetailsError({ done, dueDate, priority }) {
  if (done !== undefined && typeof done !== 'boolean') {
    return 'Done must be true or false';
  }
  if (
    dueDate !== undefined &&
    (typeof dueDate !== 'string' || !/^(\d{4}-\d{2}-\d{2})?$/.test(dueDate))
  ) {
    return 'Due date must be YYYY-MM-DD or empty';
  }
  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    return `Priority must be one of: ${PRIORITIES.join(', ')}`;
  }
  return null;
}

function sendNotFound(res) {
  res.status(404).json({ error: 'Task not found' });
}

export async function list(req, res) {
  res.json(await tasksService.listTasks(req.userId));
}

export async function getOne(req, res) {
  const task = await tasksService.getTask(req.userId, req.params.id);
  if (!task) return sendNotFound(res);
  res.json(task);
}

export async function create(req, res) {
  // req.body is undefined when the request has no JSON body.
  const { title, done, dueDate, priority } = req.body ?? {};
  if (!isValidTitle(title)) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const detailsError = findDetailsError({ done, dueDate, priority });
  if (detailsError) return res.status(400).json({ error: detailsError });

  const task = await tasksService.createTask(req.userId, {
    title: title.trim(),
    done,
    dueDate,
    priority,
  });
  res.status(201).json(task);
}

// Changes only the fields that are sent.
export async function update(req, res) {
  const { title, done, dueDate, priority } = req.body ?? {};
  if (title !== undefined && !isValidTitle(title)) {
    return res.status(400).json({ error: 'Title cannot be empty' });
  }
  const detailsError = findDetailsError({ done, dueDate, priority });
  if (detailsError) return res.status(400).json({ error: detailsError });

  const task = await tasksService.updateTask(req.userId, req.params.id, {
    title: title?.trim(),
    done,
    dueDate,
    priority,
  });
  if (!task) return sendNotFound(res);
  res.json(task);
}

export async function remove(req, res) {
  const deleted = await tasksService.deleteTask(req.userId, req.params.id);
  if (!deleted) return sendNotFound(res);
  res.status(204).end();
}
