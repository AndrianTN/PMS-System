import { createTask, changeTaskStatus } from '../src/tasks.js';

const task = createTask('Test GitFlow release', 'Developer');
if (!task.id || task.status !== 'New') throw new Error('Task creation failed');

const updated = changeTaskStatus(task.id, 'In Progress');
if (!updated || updated.status !== 'In Progress') throw new Error('Status update failed');

console.log('Backend tests passed');
