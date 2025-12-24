import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard/Dashboard';
import AskMeHome from './components/Pages/AskMeHome';
import AskMeEntry from './components/Pages/AskMeEntry';

function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/ask-me" element={<AskMeHome />} />
        <Route path="/ask-me/new" element={<AskMeEntry />} />
      </Routes>
    </div>
  );
}

export default App;
