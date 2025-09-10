import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import FetchConfiguration from './components/FetchConfiguration';
import UpdateRemark from './components/UpdateRemark';

function Navigation() {
  const location = useLocation();
  
  return (
    <div className="navigation">
      <Link 
        to="/" 
        className={`nav-btn ${location.pathname === '/' ? 'active' : ''}`}
      >
        Fetch Configuration
      </Link>
      <Link 
        to="/update" 
        className={`nav-btn ${location.pathname === '/update' ? 'active' : ''}`}
      >
        Update Remark
      </Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="container">
        <h1>CodeRower Assignment - Full Stack Application</h1>
        <Navigation />
        <Routes>
          <Route path="/" element={<FetchConfiguration />} />
          <Route path="/update" element={<UpdateRemark />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
