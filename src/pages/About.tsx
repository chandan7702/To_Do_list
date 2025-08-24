import React from 'react';
import { useTheme } from '../ThemeContext';

const About: React.FC = () => {
  const { darkMode } = useTheme();

  return (
    <div className={`page ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="container">
        <h1>About Todo App</h1>
        <p>This is a simple todo application built with React and TypeScript.</p>
        <p>Features include:</p>
        <ul>
          <li>Add, edit, and delete todos</li>
          <li>Mark todos as complete</li>
          <li>Dark/Light theme toggle</li>
          <li>Multiple page routing</li>
          <li>Context API for state management</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
