import React, { createContext, useContext, ReactNode } from 'react';
import { useTodoOperations, TodoContextType } from './hooks/useTodoOperations';

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const todoOperations = useTodoOperations();

  return (
    <TodoContext.Provider value={todoOperations}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) throw new Error('useTodos must be used within TodoProvider');
  return context;
};
