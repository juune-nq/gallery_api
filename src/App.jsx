import React from 'react';
import { useState } from 'react'
import Navbar from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home_Page from './pages/Home/Home_export.jsx';
import Not_Home_Page from './pages/Home/Home_export.jsx'; // placeholder until you add a NotHome page
import './App.css';

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app_root">
      <Navbar />
      <main>
        <Routes>
          <Route path="/home" element={<Home_Page />} />
          <Route path="/nothome" element={<Not_Home_Page />} />
        </Routes>
      </main>
    </div>
  );
}
