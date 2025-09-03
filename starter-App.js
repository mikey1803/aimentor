// Starter App.js for CareerPath AI Frontend
import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE = 'http://localhost:3001/api';

function App() {
  const [text, setText] = useState('');
  const [skills, setSkills] = useState('');
  const [results, setResults] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  // Test API connection
  const testConnection = async () => {
    try {
      const response = await axios.get(`${API_BASE}/health`);
      alert('✅ Backend connected: ' + response.data.message);
    } catch (error) {
      alert('❌ Backend connection failed');
    }
  };

  // Get job recommendations
  const getJobRecommendations = async () => {
    if (!skills) {
      alert('Please enter your skills');
      return;
    }

    setLoading(true);
    try {
      const skillsArray = skills.split(',').map(s => s.trim());
      const response = await axios.post(`${API_BASE}/recommend-jobs`, {
        skills: skillsArray
      });
      
      setJobs(response.data.data.recommendedJobs);
      alert('✅ Found ' + response.data.data.recommendedJobs.length + ' job matches!');
    } catch (error) {
      alert('❌ Error getting job recommendations');
    } finally {
      setLoading(false);
    }
  };

  // Analyze text
  const analyzeText = async () => {
    if (!text) {
      alert('Please enter some text to analyze');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/analyze`, {
        text: text
      });
      
      setResults(response.data.data);
      alert('✅ Text analyzed successfully!');
    } catch (error) {
      alert('❌ Error analyzing text');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#2563eb', fontSize: '2.5rem' }}>🚀 CareerPath AI</h1>
        <p style={{ color: '#6b7280', fontSize: '1.2rem' }}>
          AI-Powered Career Guidance Platform
        </p>
        <button 
          onClick={testConnection}
          style={{ 
            background: '#10b981', 
            color: 'white', 
            padding: '10px 20px', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer',
            marginTop: '10px'
          }}
        >
          🔌 Test Backend Connection
        </button>
      </header>

      {/* Skills Input Section */}
      <div style={{ marginBottom: '40px', background: '#f9fafb', padding: '20px', borderRadius: '10px' }}>
        <h2 style={{ color: '#1f2937' }}>💼 Enter Your Skills</h2>
        <input
          type="text"
          placeholder="e.g., Python, JavaScript, React, SQL (comma-separated)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            border: '1px solid #d1d5db',
            borderRadius: '5px',
            fontSize: '16px',
            marginBottom: '10px'
          }}
        />
        <button 
          onClick={getJobRecommendations}
          disabled={loading}
          style={{
            background: '#3b82f6',
            color: 'white',
            padding: '12px 24px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          {loading ? '🔄 Loading...' : '🎯 Get Job Recommendations'}
        </button>
      </div>

      {/* Text Analysis Section */}
      <div style={{ marginBottom: '40px', background: '#f0f9ff', padding: '20px', borderRadius: '10px' }}>
        <h2 style={{ color: '#1f2937' }}>📝 Analyze Resume/Text</h2>
        <textarea
          placeholder="Paste your resume text or any document here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          style={{
            width: '100%',
            padding: '12px',
            border: '1px solid #d1d5db',
            borderRadius: '5px',
            fontSize: '16px',
            marginBottom: '10px',
            resize: 'vertical'
          }}
        />
        <button 
          onClick={analyzeText}
          disabled={loading}
          style={{
            background: '#8b5cf6',
            color: 'white',
            padding: '12px 24px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          {loading ? '🔄 Analyzing...' : '🧠 Analyze with AI'}
        </button>
      </div>

      {/* Job Recommendations Results */}
      {jobs.length > 0 && (
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1f2937' }}>🎯 Recommended Jobs</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {jobs.map((job, index) => (
              <div 
                key={job.id} 
                style={{
                  background: 'white',
                  padding: '20px',
                  borderRadius: '10px',
                  border: '1px solid #e5e7eb',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              >
                <h3 style={{ color: '#1f2937', marginBottom: '10px' }}>{job.title}</h3>
                <p style={{ color: '#6b7280', marginBottom: '15px', fontSize: '14px' }}>
                  {job.description}
                </p>
                <div style={{ marginBottom: '10px' }}>
                  <span 
                    style={{
                      background: job.matchScore > 50 ? '#dcfce7' : '#fef3c7',
                      color: job.matchScore > 50 ? '#166534' : '#92400e',
                      padding: '4px 8px',
                      borderRadius: '15px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}
                  >
                    {job.matchScore}% Match
                  </span>
                  <span style={{ marginLeft: '10px', color: '#6b7280', fontSize: '14px' }}>
                    {job.salary_range}
                  </span>
                </div>
                <p style={{ fontSize: '12px', color: '#6b7280' }}>
                  <strong>Required:</strong> {job.required_skills.slice(0, 3).join(', ')}
                  {job.required_skills.length > 3 && '...'}
                </p>
                <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                  <strong>Growth:</strong> {job.growth_rate} | <strong>Level:</strong> {job.experience_level}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analysis Results */}
      {results && (
        <div style={{ marginBottom: '40px', background: '#f0fdf4', padding: '20px', borderRadius: '10px' }}>
          <h2 style={{ color: '#1f2937' }}>📊 Analysis Results</h2>
          
          {results.summary && (
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ color: '#374151' }}>Summary:</h3>
              <p style={{ color: '#6b7280' }}>{results.summary}</p>
            </div>
          )}

          {results.keywords && results.keywords.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ color: '#374151' }}>Key Skills Found:</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {results.keywords.slice(0, 10).map((keyword, index) => (
                  <span 
                    key={index}
                    style={{
                      background: '#dbeafe',
                      color: '#1e40af',
                      padding: '4px 12px',
                      borderRadius: '15px',
                      fontSize: '14px'
                    }}
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {results.sentiment && (
            <div>
              <h3 style={{ color: '#374151' }}>Sentiment:</h3>
              <span 
                style={{
                  background: results.sentiment.type === 'Positive' ? '#dcfce7' : 
                           results.sentiment.type === 'Negative' ? '#fee2e2' : '#f3f4f6',
                  color: results.sentiment.type === 'Positive' ? '#166534' : 
                         results.sentiment.type === 'Negative' ? '#dc2626' : '#374151',
                  padding: '6px 12px',
                  borderRadius: '5px',
                  fontSize: '14px'
                }}
              >
                {results.sentiment.type} ({results.sentiment.confidence}% confidence)
              </span>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <footer style={{ textAlign: 'center', marginTop: '60px', padding: '20px', borderTop: '1px solid #e5e7eb' }}>
        <p style={{ color: '#6b7280' }}>
          🚀 CareerPath AI - Powered by Gemini AI | 
          <span style={{ marginLeft: '10px' }}>
            Backend: {loading ? '🔄' : '✅'} Ready
          </span>
        </p>
      </footer>
    </div>
  );
}

export default App;
