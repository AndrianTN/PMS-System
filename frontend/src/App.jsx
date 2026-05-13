import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const tasks = [
    { title: 'Create task', status: 'Assigned' },
    { title: 'QA review', status: 'Under Review' },
    { title: 'Billing report', status: 'Done' }
  ];

  return (
    <main className="page">
      <section className="hero">
        <h1>PMS System</h1>
        <p>Project Management System skeleton for SDLC, GitFlow and CI/CD laboratory work.</p>
      </section>
      <section className="board">
        {tasks.map((task) => (
          <article className="card" key={task.title}>
            <h2>{task.title}</h2>
            <span>{task.status}</span>
          </article>
        ))}
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
