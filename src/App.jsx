import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ChatbotsPage from './pages/ChatbotsPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<ChatbotsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
