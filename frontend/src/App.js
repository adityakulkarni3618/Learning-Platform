import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
        
        {/* Basic Navigation Bar */}
        <nav style={{ marginBottom: '30px', paddingBottom: '15px', borderBottom: '2px solid #eee' }}>
          <h1 style={{ color: '#2c3e50' }}>UPSC & College MCQ Platform</h1>
          <div style={{ display: 'flex', gap: '20px', fontWeight: 'bold' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#3498db' }}>Dashboard</Link>
            <Link to="/upsc" style={{ textDecoration: 'none', color: '#3498db' }}>UPSC Section</Link>
            <Link to="/college" style={{ textDecoration: 'none', color: '#3498db' }}>College Section</Link>
            <Link to="/quiz" style={{ textDecoration: 'none', color: '#3498db' }}>Quiz Engine</Link>
          </div>
        </nav>

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={
            <div>
              <h2>User Dashboard</h2>
              <p>Welcome! Here you will track your progress, mock test scores, and bookmarks.</p>
            </div>
          } />
          <Route path="/upsc" element={
            <div>
              <h2>UPSC Aspirants</h2>
              <p>Select: Prelims (GS, CSAT) or Mains (GS I-IV, Essay, Ethics).</p>
            </div>
          } />
          <Route path="/college" element={
            <div>
              <h2>College Students</h2>
              <p>Select: COA, OS, Java, Python, DBMS, CN, DSA, or Web Dev.</p>
            </div>
          } />
          <Route path="/quiz" element={
            <div>
              <h2>Quiz Engine</h2>
              <p>Practice Mode | Timed | Mock | PYQ</p>
            </div>
          } />
        </Routes>
        
      </div>
    </Router>
  );
}

export default App;