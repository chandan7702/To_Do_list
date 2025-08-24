import React from 'react';
import { TodoProps } from '../types';
import './Todo.css';

const Todo: React.FC<TodoProps> = ({ todo, toggleComplete, deleteTodo }) => {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <span 
        className="todo-text"
        onClick={() => toggleComplete(todo.id)}
      >
        {todo.text}
      </span>
      <button 
        className="delete-btn"
        onClick={() => deleteTodo(todo.id)}
      >
        Delete
      </button>
    </div>
  );
};

export default Todo;
