/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { useTheme } from '../ThemeContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { darkMode, toggleTheme } = useTheme();
  return (
    <nav className="navbar">
      <div></div>
      <div className="navbar-logo">ToDo App</div>
      <ul className="navbar-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Tasks</a></li>
        <li><a href="#">About</a></li>
        <li className="navbar-theme-toggle">
            
        <button onClick={toggleTheme} className={darkMode ? 'active' : ''}>Dark</button>
        <button onClick={toggleTheme} className={!darkMode ? 'active' : ''}>Light</button>
        </li>
      </ul>
      <div >
      </div>
    </nav>
  );
};

export default Navbar;
