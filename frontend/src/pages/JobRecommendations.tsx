import { useState } from 'react';
import { Briefcase, Search, Star } from 'lucide-react';
import apiService from '../services/api';
import type { JobMatch } from '../types/api';

const JobRecommendations = () => {
  const [jobs, setJobs] = useState<JobMatch[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    skills: '',
    experience: '',
    location: '',
    targetRole: ''
  });

  const handleSearch = async () => {
    setLoading(true);
    try {
      const jobMatches = await apiService.findJobMatches({
        skills: formData.skills.split(',').map(s => s.trim()),
        years_experience: parseInt(formData.experience) || 0,
        location: formData.location,
        target_roles: [formData.targetRole]
      });
      setJobs(jobMatches);
    } catch (error) {
      console.error('Job search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <div className="px-6 py-12 space-y-12">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <Briefcase className="h-16 w-16 text-green-600 animate-float" />
              <div className="absolute -top-1 -right-1">
                <Star className="h-6 w-6 text-yellow-500 animate-pulse" />
              </div>
            </div>
          </div>
          <h1 className="heading-xl">
            AI <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">Job Matching</span>
          </h1>
          <p className="text-xl text-gray-600 mx-auto">
            Find jobs matched by <span className="font-bold text-green-600">Gradient Boosting</span> ML algorithm with 
            confidence scoring and skill analysis
          </p>
        </div>

        {/* Search Form */}
        <div className="w-full">
          <div className="bg-white/90 backdrop-blur-sm p-12 rounded-3xl shadow-2xl border border-white/30 mx-8">
            <h2 className="heading-md text-center mb-8 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">Search Parameters</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Skills (comma separated)"
              value={formData.skills}
              onChange={(e) => setFormData({...formData, skills: e.target.value})}
              className="border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          <input
            type="number"
            placeholder="Years of experience"
            value={formData.experience}
            onChange={(e) => setFormData({...formData, experience: e.target.value})}
            className="border border-gray-300 rounded-lg px-3 py-2"
          />
          <input
            type="text"
            placeholder="Location"
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            className="border border-gray-300 rounded-lg px-3 py-2"
          />
          <input
            type="text"
            placeholder="Target role"
            value={formData.targetRole}
            onChange={(e) => setFormData({...formData, targetRole: e.target.value})}
            className="border border-gray-300 rounded-lg px-3 py-2"
          />
        </div>
        <button
          onClick={handleSearch}
          disabled={loading}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Searching...' : 'Find ML-Matched Jobs'}
        </button>
      </div>

      {/* Job Results */}
      <div className="space-y-4">
        {jobs.map((job, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{job.job_title}</h3>
                <p className="text-gray-600">{job.company} • {job.location}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="font-semibold">{(job.match_score * 100).toFixed(0)}%</span>
                </div>
                <div className="text-sm text-gray-500">ML Match Score</div>
              </div>
            </div>
            <p className="text-gray-700 mb-4">{job.salary_range}</p>
            <div className="flex flex-wrap gap-2">
              {job.requirements.map((req, reqIndex) => (
                <span key={reqIndex} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                  {req}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {jobs.length === 0 && !loading && (
        <div className="text-center py-12">
          <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Search for jobs to see ML-powered matches</p>
        </div>
      )}
        </div>
      </div>
    </div>
  );
};

export default JobRecommendations;
