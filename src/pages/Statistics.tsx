import React from 'react';
import { useTodos } from '../TodoContext';
import { useTheme } from '../ThemeContext';

const Statistics: React.FC = () => {
  const { todos } = useTodos();
  const { darkMode } = useTheme();

  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const pendingTodos = totalTodos - completedTodos;
  const completionPercentage = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

  return (
    <div className={`page ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="container">
        <h1>Todo Statistics</h1>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Todos</h3>
            <p className="stat-number">{totalTodos}</p>
          </div>
          <div className="stat-card">
            <h3>Completed</h3>
            <p className="stat-number">{completedTodos}</p>
          </div>
          <div className="stat-card">
            <h3>Pending</h3>
            <p className="stat-number">{pendingTodos}</p>
          </div>
          <div className="stat-card">
            <h3>Completion</h3>
            <p className="stat-number">{completionPercentage}%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
