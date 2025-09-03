import { useState } from 'react';
import { Upload, Brain, DollarSign, Target, TrendingUp, AlertCircle } from 'lucide-react';
import apiService from '../services/api';
import type { ResumeAnalysis, SalaryPrediction, JobMatch, MLAnalysisResponse } from '../types/api';

const ResumeAnalyzer = () => {
  const [resumeText, setResumeText] = useState('');
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [salaryPrediction, setSalaryPrediction] = useState<SalaryPrediction | null>(null);
  const [jobMatches, setJobMatches] = useState<JobMatch[]>([]);
  const [fullAnalysis, setFullAnalysis] = useState<MLAnalysisResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Convert USD to INR (approximate rate: 1 USD = 83 INR)
  const convertToINR = (usdAmount: number): string => {
    const inrAmount = usdAmount * 83;
    return `₹${inrAmount.toLocaleString('en-IN')}`;
  };

  // Parse salary range and convert to INR
  const convertSalaryRangeToINR = (salaryRange: string): string => {
    if (salaryRange.includes('₹')) return salaryRange; // Already in INR
    const match = salaryRange.match(/\$(\d+)k?-?\$?(\d+)?k?/);
    if (match) {
      const min = parseInt(match[1]) * (match[1].length <= 2 ? 1000 : 1);
      const max = match[2] ? parseInt(match[2]) * (match[2].length <= 2 ? 1000 : 1) : min;
      return `₹${(min * 83).toLocaleString('en-IN')} - ₹${(max * 83).toLocaleString('en-IN')}`;
    }
    return salaryRange;
  };

  const handleAnalyze = async () => {
    if (!resumeText.trim()) {
      setError('Please enter your resume text');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Get complete analysis with automatic job matching
      const completeAnalysis = await apiService.analyzeProfile({
        resume_text: resumeText,
        skills: [],
        years_experience: 0,
        location: 'India'
      });

      setFullAnalysis(completeAnalysis);
      setAnalysis(completeAnalysis.resume_analysis);
      setSalaryPrediction(completeAnalysis.salary_prediction);
      setJobMatches(completeAnalysis.job_matches || []);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      const result = await apiService.uploadResume(file);
      setResumeText(result.text);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'File upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
        {/* Header */}
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <Brain className="h-16 w-16 text-blue-600 animate-bounce" />
              <div className="absolute -top-1 -right-1">
                <DollarSign className="h-6 w-6 text-green-500 animate-pulse" />
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900">
            AI <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Resume Analyzer</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Upload your resume or paste the text to get automatic job matching, salary predictions in INR, and skill gap analysis
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/30">
          <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Upload Resume for Automatic Job Matching
          </h2>
          
          {/* File Upload */}
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 mb-6">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <label className="cursor-pointer">
              <span className="text-blue-600 hover:text-blue-700 font-semibold text-lg">Upload a file</span>
              <span className="text-gray-600 text-lg"> or drag and drop</span>
              <input
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileUpload}
              />
            </label>
            <p className="text-sm text-gray-500 mt-2">PDF, DOC, DOCX, TXT up to 10MB</p>
          </div>

          {/* Text Input */}
          <div className="space-y-4">
            <label className="block text-lg font-semibold text-gray-700">
              Or paste your resume text:
            </label>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your resume content here..."
              className="w-full h-48 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-700"
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading || !resumeText.trim()}
            className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300"
          >
            {loading ? 'Analyzing & Finding Jobs...' : 'Get Automatic Job Matches + Salary in INR'}
          </button>

          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl font-medium">
              {error}
            </div>
          )}
        </div>

        {/* Results Section */}
        {analysis && (
          <div className="space-y-8">
            {/* Salary Prediction in INR */}
            {salaryPrediction && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 p-8 rounded-2xl">
                <div className="flex items-center space-x-3 mb-6">
                  <DollarSign className="h-8 w-8 text-green-600" />
                  <h3 className="text-2xl font-bold text-green-900">💰 Salary Prediction (INR)</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-green-700 mb-2">
                      {convertToINR(salaryPrediction.predicted_salary)}
                    </div>
                    <div className="text-xl text-green-600 font-semibold">Predicted Annual Salary</div>
                    <div className="text-lg text-green-600 mt-2">
                      🎯 Confidence: {(salaryPrediction.confidence * 100).toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      (USD: ${salaryPrediction.predicted_salary.toLocaleString()})
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-700 mb-2">
                      {salaryPrediction.experience_level}
                    </div>
                    <div className="text-lg text-green-600">Experience Level</div>
                  </div>
                </div>
              </div>
            )}

            {/* Automatic Job Matches */}
            {jobMatches.length > 0 && (
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 p-8 rounded-2xl">
                <div className="flex items-center space-x-3 mb-6">
                  <Target className="h-8 w-8 text-blue-600" />
                  <h3 className="text-2xl font-bold text-blue-900">🎯 Automatic Job Matches Based on Your Resume</h3>
                </div>
                <div className="grid gap-6">
                  {jobMatches.slice(0, 5).map((job, index) => (
                    <div key={index} className="bg-white rounded-xl p-6 shadow-md border border-blue-100">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-gray-900">{job.job_title}</h4>
                          <p className="text-lg text-blue-600 font-semibold">{job.company}</p>
                          <p className="text-gray-600">📍 {job.location}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-green-600">
                            {job.match_score}%
                          </div>
                          <div className="text-sm text-gray-500">Match Score</div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <p className="text-xl font-bold text-green-700">
                          💰 {convertSalaryRangeToINR(job.salary_range)}
                        </p>
                        <p className="text-sm text-gray-500">Annual Salary Range</p>
                      </div>

                      <div className="mb-4">
                        <h5 className="font-semibold text-gray-700 mb-2">Required Skills:</h5>
                        <div className="flex flex-wrap gap-2">
                          {job.requirements.map((req, reqIndex) => (
                            <span
                              key={reqIndex}
                              className={`px-3 py-1 rounded-full text-sm font-medium ${
                                analysis.extracted_skills.some(skill => 
                                  skill.toLowerCase().includes(req.toLowerCase()) || 
                                  req.toLowerCase().includes(skill.toLowerCase())
                                )
                                  ? 'bg-green-100 text-green-800 border border-green-300'
                                  : 'bg-red-100 text-red-800 border border-red-300'
                              }`}
                            >
                              {req}
                            </span>
                          ))}
                        </div>
                      </div>

                      {job.reasons && (
                        <div className="border-t pt-4">
                          <h5 className="font-semibold text-gray-700 mb-2">Why you're a good match:</h5>
                          <ul className="space-y-1">
                            {job.reasons.map((reason, reasonIndex) => (
                              <li key={reasonIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills Analysis */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">📊 Skills Analysis & Gap Identification</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-700 mb-3">✅ Your Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.extracted_skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium border border-green-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                {analysis.skill_gaps.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-red-700 mb-3">⚠️ Skills to Develop</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysis.skill_gaps.map((gap, index) => (
                        <span
                          key={index}
                          className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium border border-red-300"
                        >
                          {gap}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Career Progression */}
            {fullAnalysis?.career_progression && (
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 p-8 rounded-2xl">
                <div className="flex items-center space-x-3 mb-6">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                  <h3 className="text-2xl font-bold text-purple-900">📈 Career Progression Path</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-3">Next Level Growth</h4>
                    <div className="space-y-2">
                      <p><span className="font-semibold">Current:</span> {fullAnalysis.career_progression.current_level}</p>
                      <p><span className="font-semibold">Next Level:</span> {fullAnalysis.career_progression.next_level}</p>
                      <p><span className="font-semibold">Timeline:</span> {fullAnalysis.career_progression.timeline_years} years</p>
                      <p><span className="font-semibold">Probability:</span> {(fullAnalysis.career_progression.probability * 100).toFixed(0)}%</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-3">Expected Salary Growth</h4>
                    <div className="text-3xl font-bold text-purple-600">
                      +{convertToINR(fullAnalysis.career_progression.salary_growth)}
                    </div>
                    <p className="text-sm text-gray-500">Potential annual increase</p>
                  </div>
                </div>
              </div>
            )}

            {/* Recommendations */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <AlertCircle className="h-6 w-6 text-yellow-600" />
                <h3 className="text-xl font-bold text-yellow-900">💡 Improvement Recommendations</h3>
              </div>
              <ul className="space-y-2">
                {analysis.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span className="text-yellow-800">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalyzer;
