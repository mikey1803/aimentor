import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import JobRecommendations from './pages/JobRecommendations';
import CareerChatbot from './pages/CareerChatbot';
import Dashboard from './pages/Dashboard';
import './App.css';

// CareerPath AI - Full Width App
function App() {
  return (
    <Router>
      <div className="min-h-screen w-full" style={{width: '100%', maxWidth: 'none'}}>
        <Navigation />
        <main className="w-full" style={{width: '100%', maxWidth: 'none', margin: 0, padding: 0}}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analyze" element={<div style={{width: '100%', maxWidth: 'none'}}><ResumeAnalyzer /></div>} />
            <Route path="/jobs" element={<div style={{width: '100%', maxWidth: 'none'}}><JobRecommendations /></div>} />
            <Route path="/chat" element={<div style={{width: '100%', maxWidth: 'none'}}><CareerChatbot /></div>} />
            <Route path="/dashboard" element={<div style={{width: '100%', maxWidth: 'none'}}><Dashboard /></div>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
