import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TASKS_PATH = path.join(__dirname, '..', 'data', 'tasks.json');



let tasks = [];

function nextId(list) {
  const max = list.reduce((acc, t) => Math.max(acc, t.id), 0);
  return max + 1;
}

async function persistTasks() {
  await fs.mkdir(path.dirname(TASKS_PATH), { recursive: true });
  await fs.writeFile(TASKS_PATH, JSON.stringify(tasks, null, 2), 'utf8');
}

async function loadTasks() {
  try {
    const raw = await fs.readFile(TASKS_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error('tasks.json is not an array');
    tasks = parsed;
  } catch {
    tasks = [];
    await persistTasks();
  }
}


await loadTasks();


router.get('/', (req, res) => {
  res.json(tasks);
});


router.post('/', async (req, res) => {
  const newTask = {
    id: nextId(tasks),
    title: req.body.title,
    completed: false,

    created_At: new Date().toISOString()

  };



  tasks.push(newTask);
  await persistTasks();
  res.status(201).json(newTask);
});

router.put('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) return res.status(404).send('Task not found');

  if (req.body.title !== undefined) task.title = req.body.title;
  if (req.body.completed !== undefined) task.completed = req.body.completed;

  await persistTasks();
  res.json(task);
});

router.delete('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== id);

  await persistTasks();
  res.sendStatus(204);
});

export default router;