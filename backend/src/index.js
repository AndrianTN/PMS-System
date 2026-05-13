import express from 'express';
import cors from 'cors';
import { tasks, createTask, changeTaskStatus } from './tasks.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'pms-backend' });
});

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const { title, assignee } = req.body;
  if (!title || !assignee) return res.status(400).json({ error: 'title and assignee are required' });
  res.status(201).json(createTask(title, assignee));
});

app.patch('/api/tasks/:id/status', (req, res) => {
  const updated = changeTaskStatus(req.params.id, req.body.status);
  if (!updated) return res.status(404).json({ error: 'task not found' });
  res.json(updated);
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`PMS backend started on port ${port}`));
