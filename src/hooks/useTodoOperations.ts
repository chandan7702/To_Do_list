import { useState } from 'react';
import { Todo } from '../types';

export interface TodoContextType {
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleComplete: (id: number) => void;
  deleteTodo: (id: number) => void;
  clearCompleted: () => void;
  getTodoStats: () => {
    total: number;
    completed: number;
    pending: number;
    completionPercentage: number;
  };
}

export const useTodoOperations = (): TodoContextType => {
  const [todos, setTodos] = useState<Todo[]>([]);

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

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const getTodoStats = () => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const pending = total - completed;
    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, completionPercentage };
  };

  return {
    todos,
    addTodo,
    toggleComplete,
    deleteTodo,
    clearCompleted,
    getTodoStats
  };
};

export default useTodoOperations;
