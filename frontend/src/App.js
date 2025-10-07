import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import CVUpload from './components/CVUpload';
import JobAnalysis from './components/JobAnalysis';

const App = () => {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <Router>
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <a className="navbar-brand" href="/">AI CV Assistant</a>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav mr-auto">
              {token && (
                <li className="nav-item">
                  <a className="nav-link" href="/" onClick={logout}>Logout</a>
                </li>
              )}
            </ul>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={token ? <Home /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login setToken={setToken} />} />
          <Route path="/register" element={<Register setToken={setToken} />} />
          <Route path="/cv-upload" element={token ? <CVUpload token={token} /> : <Navigate to="/login" />} />
          <Route path="/job-analysis" element={token ? <JobAnalysis token={token} /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
