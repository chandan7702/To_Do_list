import React from 'react';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { useTodos } from '../TodoContext';
import { useTheme } from '../ThemeContext';

const Home: React.FC = () => {
  const { todos, addTodo, toggleComplete, deleteTodo } = useTodos();
  const { darkMode } = useTheme();

  return (
    <div className={`page ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="container">
        <h1>Todo List</h1>
        <TodoForm addTodo={addTodo} />
        <TodoList 
          todos={todos} 
          toggleComplete={toggleComplete} 
          deleteTodo={deleteTodo} 
        />
      </div>
    </div>
  );
};

export default Home;
