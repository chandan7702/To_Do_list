import React, { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Navbar from './components/Navbar';
import { ThemeProvider, useTheme } from './ThemeContext';
import { Todo } from './types';
import './App.css';
// import { BrowserRouter } from 'react-router'; 


const AppContent: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const { darkMode } = useTheme();

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleComplete = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <>
      <Navbar />
      <div className={`App ${darkMode ? 'dark-mode' : 'light-mode'}`}>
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
    </>
  );
};


const App: React.FC = () => (
  <ThemeProvider>
    <AppContent />
  </ThemeProvider>
);

export default App;
