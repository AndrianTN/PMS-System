export const tasks = [
  { id: 1, title: 'Create PMS architecture', status: 'Assigned', assignee: 'Developer' },
  { id: 2, title: 'Prepare QA strategy', status: 'In Progress', assignee: 'QA' }
];

export function createTask(title, assignee) {
  const task = { id: tasks.length + 1, title, status: 'New', assignee };
  tasks.push(task);
  return task;
}

export function changeTaskStatus(id, status) {
  const task = tasks.find(t => t.id === Number(id));
  if (!task) return null;
  task.status = status;
  return task;
}
