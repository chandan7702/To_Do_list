import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import { ThemeProvider } from './ThemeContext';
import { TodoProvider } from './TodoContext';
import Home from './pages/Home';
import About from './pages/About';
import Statistics from './pages/Statistics';
import './App.css';


const App: React.FC = () => (
  <BrowserRouter>
    <ThemeProvider>
      <TodoProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/statistics" element={<Statistics />} />
        </Routes>
      </TodoProvider>
    </ThemeProvider>
  </BrowserRouter>
);

export default App;
