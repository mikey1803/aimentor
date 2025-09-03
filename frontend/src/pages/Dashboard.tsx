import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Target, Brain, CheckCircle, XCircle, Loader, Play } from 'lucide-react';
import apiService from '../services/api';

const Dashboard = () => {
  const [healthStatus, setHealthStatus] = useState({
    backend: 'Unknown',
    mlEngine: 'Unknown'
  });

  const [featureTests, setFeatureTests] = useState({
    resumeAnalysis: 'Not Tested',
    jobRecommendations: 'Not Tested',
    careerChat: 'Not Tested',
    salaryPrediction: 'Not Tested'
  });

  const [testing, setTesting] = useState(false);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        await apiService.checkBackendHealth();
        setHealthStatus(prev => ({ ...prev, backend: 'Online' }));
      } catch {
        setHealthStatus(prev => ({ ...prev, backend: 'Offline' }));
      }

      try {
        await apiService.checkMLEngineHealth();
        setHealthStatus(prev => ({ ...prev, mlEngine: 'Online' }));
      } catch {
        setHealthStatus(prev => ({ ...prev, mlEngine: 'Offline' }));
      }
    };

    checkHealth();
  }, []);

  const testAllFeatures = async () => {
    setTesting(true);
    
    // Test Resume Analysis
    try {
      const sampleResume = `John Doe, Software Engineer with 5 years experience in Python, JavaScript, React, Machine Learning, Data Analysis, Web Development. Bachelor's in Computer Science.`;
      await apiService.analyzeProfile({ 
        resume_text: sampleResume,
        years_experience: 5,
        skills: ['Python', 'JavaScript', 'React'],
        location: 'San Francisco' 
      });
      setFeatureTests(prev => ({ ...prev, resumeAnalysis: 'Passed' }));
    } catch {
      setFeatureTests(prev => ({ ...prev, resumeAnalysis: 'Failed' }));
    }

    // Test Job Recommendations
    try {
      await apiService.getJobRecommendations({ 
        skills: ['JavaScript', 'React', 'Python'],
        years_experience: 5,
        location: 'Remote'
      });
      setFeatureTests(prev => ({ ...prev, jobRecommendations: 'Passed' }));
    } catch {
      setFeatureTests(prev => ({ ...prev, jobRecommendations: 'Failed' }));
    }

    // Test Career Chat
    try {
      await apiService.sendChatMessage('What skills should I learn for data science?');
      setFeatureTests(prev => ({ ...prev, careerChat: 'Passed' }));
    } catch {
      setFeatureTests(prev => ({ ...prev, careerChat: 'Failed' }));
    }

    // Test Salary Prediction  
    try {
      await apiService.predictSalary({
        skills: ['Python', 'Machine Learning'],
        years_experience: 3,
        location: 'San Francisco'
      });
      setFeatureTests(prev => ({ ...prev, salaryPrediction: 'Passed' }));
    } catch {
      setFeatureTests(prev => ({ ...prev, salaryPrediction: 'Failed' }));
    }

    setTesting(false);
  };

  const mlModels = [
    {
      name: 'Random Forest',
      purpose: 'Salary Prediction',
      accuracy: '86.2%',
      icon: Target,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      name: 'Gradient Boosting',
      purpose: 'Job Matching',
      accuracy: '62.5%',
      icon: TrendingUp,
      color: 'text-green-600 bg-green-100'
    },
    {
      name: 'Neural Network',
      purpose: 'Career Progression',
      accuracy: '66.7%',
      icon: Brain,
      color: 'text-purple-600 bg-purple-100'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50">
      <div className="px-6 py-12 space-y-12">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <BarChart3 className="h-16 w-16 text-indigo-600 animate-float" />
              <div className="absolute -top-1 -right-1">
                <Brain className="h-6 w-6 text-purple-500 animate-pulse" />
              </div>
            </div>
          </div>
          <h1 className="heading-xl">
            ML System <span className="bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent">Dashboard</span>
          </h1>
          <p className="text-xl text-gray-600 mx-auto">
            Monitor your CareerPath AI <span className="font-bold text-indigo-600">machine learning system</span> performance 
            and health status
          </p>
        </div>

        {/* System Status */}
        <div className="grid md:grid-cols-2 gap-8 mx-auto">
          <div className="card bg-white p-8">
            <h3 className="heading-md mb-6 flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span>System Health</span>
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Node.js Backend</span>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  healthStatus.backend === 'Online' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {healthStatus.backend}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Python ML Engine</span>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  healthStatus.mlEngine === 'Online' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                {healthStatus.mlEngine}
              </span>
            </div>
          </div>
        </div>

        {/* Feature Testing Section */}
        <div className="card bg-white p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="heading-md flex items-center space-x-2">
              <CheckCircle className="h-6 w-6 text-green-500" />
              <span>Feature Integration Tests</span>
            </h3>
            <button
              onClick={testAllFeatures}
              disabled={testing}
              className="btn-primary flex items-center space-x-2"
            >
              {testing ? (
                <Loader className="h-4 w-4 animate-spin" />
              ) : (
                <Play className="h-4 w-4" />
              )}
              <span>{testing ? 'Testing...' : 'Test All Features'}</span>
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(featureTests).map(([feature, status]) => (
              <div key={feature} className="flex justify-between items-center p-4 border rounded-lg">
                <span className="font-medium capitalize">
                  {feature.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  status === 'Passed' ? 'bg-green-100 text-green-800' :
                  status === 'Failed' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Architecture</h3>
          <div className="space-y-2 text-sm">
            <div className="text-gray-600">React Frontend (Port 5174)</div>
            <div className="text-gray-600">↓ API Calls</div>
            <div className="text-gray-600">Node.js Backend (Port 3002)</div>
            <div className="text-gray-600">↓ ML API Calls</div>
            <div className="text-gray-600">Python ML Engine (Port 5001)</div>
          </div>
        </div>
      </div>

      {/* ML Models */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Machine Learning Models</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {mlModels.map((model, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className={`inline-flex p-3 rounded-full ${model.color} mb-4`}>
                <model.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{model.name}</h3>
              <p className="text-gray-600 mb-3">{model.purpose}</p>
              <div className="text-2xl font-bold text-gray-900">{model.accuracy}</div>
              <div className="text-sm text-gray-500">R² Score / Accuracy</div>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Details */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Technical Implementation</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Backend Technologies</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Python 3.13 with scikit-learn</li>
              <li>• Flask API server</li>
              <li>• Node.js with Express.js</li>
              <li>• Gemini AI integration</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">ML Features</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Ensemble learning methods</li>
              <li>• Neural network deep learning</li>
              <li>• Natural language processing</li>
              <li>• Feature engineering pipeline</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Dataset Information */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Training Data</h3>
        <div className="grid md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">1000+</div>
            <div className="text-gray-600">Training Samples</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">400+</div>
            <div className="text-gray-600">Job Listings</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">20+</div>
            <div className="text-gray-600">Skills Tracked</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-600">3</div>
            <div className="text-gray-600">ML Algorithms</div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Dashboard;
