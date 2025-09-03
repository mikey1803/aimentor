import type { 
  MLAnalysisRequest, 
  MLAnalysisResponse, 
  SalaryPrediction, 
  JobMatch, 
  CareerProgression,
  ResumeAnalysis
} from '../types/api';

const API_BASE_URL = 'http://localhost:3001/api';

// Mock data for when backend is not available
const mockJobs: JobMatch[] = [
  {
    job_title: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    match_score: 92,
    location: 'Bangalore, India',
    requirements: ['JavaScript', 'React', 'Python', '5+ years experience'],
    salary_range: '₹10,00,000-₹15,00,000',
    job_type: 'Full-time',
    confidence: 0.92,
    reasons: ['Strong skill match', 'Experience level fit', 'Technology alignment']
  },
  {
    job_title: 'Data Scientist',
    company: 'DataCo India',
    match_score: 88,
    location: 'Hyderabad, India',
    requirements: ['Python', 'Machine Learning', 'SQL', '3+ years experience'],
    salary_range: '₹8,00,000-₹12,00,000',
    job_type: 'Full-time',
    confidence: 0.88,
    reasons: ['ML expertise match', 'Python skills', 'Analytics background']
  },
  {
    job_title: 'Full Stack Developer',
    company: 'StartupXYZ India',
    match_score: 85,
    location: 'Remote India',
    requirements: ['JavaScript', 'Node.js', 'React', '2+ years experience'],
    salary_range: '₹6,00,000-₹10,00,000',
    job_type: 'Full-time',
    confidence: 0.85,
    reasons: ['Full-stack skills', 'Remote work option', 'Startup experience']
  },
  {
    job_title: 'DevOps Engineer',
    company: 'CloudTech India',
    match_score: 82,
    location: 'Pune, India',
    requirements: ['AWS', 'Docker', 'Kubernetes', '3+ years experience'],
    salary_range: '₹9,00,000-₹13,00,000',
    job_type: 'Full-time',
    confidence: 0.82,
    reasons: ['Cloud skills match', 'DevOps experience', 'Infrastructure knowledge']
  },
  {
    job_title: 'Frontend Developer',
    company: 'WebDesign Pro India',
    match_score: 78,
    location: 'Mumbai, India',
    requirements: ['React', 'TypeScript', 'CSS', '2+ years experience'],
    salary_range: '₹5,50,000-₹9,00,000',
    job_type: 'Full-time',
    confidence: 0.78,
    reasons: ['Frontend expertise', 'UI/UX skills', 'Modern framework knowledge']
  }
];

const mockSalaryPrediction: SalaryPrediction = {
  predicted_salary: 750000, // ₹7.5 LPA equivalent
  confidence: 0.85,
  experience_level: 'Mid-level',
  factors: {
    experience_impact: 0.4,
    education_impact: 0.2,
    skills_impact: 0.3,
    location_impact: 0.1
  }
};

const mockResumeAnalysis: ResumeAnalysis = {
  extracted_skills: ['JavaScript', 'Python', 'React', 'Node.js', 'Machine Learning'],
  experience_level: 'Mid-level',
  education_level: 'Bachelor\'s',
  sentiment_score: 0.8,
  recommendations: [
    'Add quantified achievements with specific metrics',
    'Include leadership and project management experience',
    'Highlight specific technologies and frameworks used'
  ],
  skill_gaps: ['Cloud Computing', 'DevOps', 'System Design'],
  market_value_score: 82
};

class APIService {
  private async fetchWithFallback<T>(url: string, options: RequestInit, fallbackData: T): Promise<T> {
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.log('Backend unavailable, using mock data for demo');
      return fallbackData;
    }
  }

  // Complete ML Analysis
  async analyzeProfile(data: MLAnalysisRequest): Promise<MLAnalysisResponse> {
    const mockResponse: MLAnalysisResponse = {
      salary_prediction: mockSalaryPrediction,
      job_matches: mockJobs,
      career_progression: {
        current_level: 'Mid-level',
        next_level: 'Senior',
        timeline_years: 2,
        probability: 0.78,
        required_skills: ['Leadership', 'Architecture', 'Mentoring'],
        salary_growth: 200000, // INR
        progression_path: ['Mid-level Developer', 'Senior Developer', 'Tech Lead']
      },
      resume_analysis: mockResumeAnalysis,
      generated_at: new Date().toISOString()
    };

    console.log('Calling analyzeProfile with data:', data);
    
    try {
      const response = await fetch(`${API_BASE_URL}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          resumeText: data.resume_text,
          text: data.resume_text 
        }),
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Backend response received:', result);
        return result;
      } else {
        console.log('Backend failed, using mock data');
        throw new Error(`HTTP ${response.status}`);
      }
    } catch (error) {
      console.log('Backend unavailable, using mock data for demo');
      return mockResponse;
    }
  }

  // Salary prediction
  async predictSalary(data: MLAnalysisRequest): Promise<SalaryPrediction> {
    return this.fetchWithFallback(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      body: JSON.stringify({ resumeText: data.resume_text }),
    }, mockSalaryPrediction);
  }

  // Job matching
  async getJobRecommendations(data: MLAnalysisRequest): Promise<JobMatch[]> {
    return this.fetchWithFallback(`${API_BASE_URL}/job-recommendations`, {
      method: 'POST',
      body: JSON.stringify({
        skills: data.skills,
        years_experience: data.years_experience,
        location: data.location,
        resume_text: data.resume_text
      }),
    }, mockJobs);
  }

  // Resume analysis
  async analyzeResume(resumeText: string): Promise<ResumeAnalysis> {
    return this.fetchWithFallback(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      body: JSON.stringify({ resumeText }),
    }, mockResumeAnalysis);
  }

  // Chat functionality
  async sendChatMessage(message: string): Promise<{ response: string }> {
    // Enhanced mock responses based on message content
    const messageLower = message.toLowerCase();
    let mockResponse = {
      response: "I'm here to help with your career questions! Based on current market trends, I'd recommend focusing on developing both technical skills and soft skills like leadership and communication."
    };

    if (messageLower.includes('salary') || messageLower.includes('pay') || messageLower.includes('money')) {
      mockResponse.response = "💰 Salary expectations should be based on your experience, skills, and market rates. For software engineers: Entry-level ($60k-$80k), Mid-level ($80k-$120k), Senior ($120k-$180k). Location and specific technologies can significantly impact these ranges.";
    } else if (messageLower.includes('skill') || messageLower.includes('learn') || messageLower.includes('technology')) {
      mockResponse.response = "🚀 Focus on developing both technical and soft skills! Currently in-demand: Cloud Computing (AWS/Azure), AI/ML, JavaScript/Python, DevOps, and leadership skills. Also important: problem-solving, communication, and project management.";
    } else if (messageLower.includes('job') || messageLower.includes('career') || messageLower.includes('opportunity')) {
      mockResponse.response = "🎯 Job hunting success comes from: 1) Strong, tailored resume with quantifiable achievements 2) Active networking and LinkedIn presence 3) Interview preparation 4) Portfolio showcasing your work 5) Continuous skill development.";
    } else if (messageLower.includes('resume') || messageLower.includes('cv')) {
      mockResponse.response = "📄 A great resume should be: Concise (1-2 pages), achievement-focused with metrics, tailored to each job, ATS-friendly, and include relevant keywords. Highlight projects, quantify impact, and showcase progression.";
    } else if (messageLower.includes('data science') || messageLower.includes('machine learning') || messageLower.includes('ai')) {
      mockResponse.response = "🤖 For Data Science/ML roles: Master Python/R, SQL, statistics, and ML algorithms. Build a portfolio with real projects, learn cloud platforms, and understand business applications. Key skills: pandas, scikit-learn, TensorFlow, data visualization.";
    } else if (messageLower.includes('progression') || messageLower.includes('growth') || messageLower.includes('promotion')) {
      mockResponse.response = "📈 Career progression tips: 1) Set clear goals and timelines 2) Seek mentorship and feedback 3) Take on leadership opportunities 4) Develop both technical and soft skills 5) Network within your industry 6) Consider lateral moves for experience.";
    }

    return this.fetchWithFallback(`${API_BASE_URL}/chat`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    }, mockResponse);
  }

  // File upload
  async uploadResume(file: File): Promise<{ text: string }> {
    const formData = new FormData();
    formData.append('resume', file);

    const mockResponse = {
      text: "PDF upload successful! For now, please copy and paste your resume text into the analyzer for detailed analysis."
    };

    return this.fetchWithFallback(`${API_BASE_URL}/upload-resume`, {
      method: 'POST',
      body: formData,
      headers: {}, // Don't set Content-Type for FormData
    }, mockResponse);
  }

  // Health checks
  async checkBackendHealth(): Promise<{ status: string; timestamp: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.log('Backend health check failed');
    }
    
    return {
      status: 'Mock Mode - Backend Unavailable',
      timestamp: new Date().toISOString()
    };
  }

  async checkMLEngineHealth(): Promise<{ status: string; models_loaded: boolean }> {
    return {
      status: 'Mock Mode',
      models_loaded: true
    };
  }

  // ML model info
  async getMLModelInfo(): Promise<any> {
    return {
      models: [
        {
          name: 'Resume Analysis Engine',
          status: 'Active (Mock)',
          accuracy: '88%'
        },
        {
          name: 'Job Matching Algorithm', 
          status: 'Active (Mock)',
          accuracy: '85%'
        }
      ]
    };
  }

  // Career progression analysis
  async analyzeCareerProgression(data: MLAnalysisRequest): Promise<CareerProgression> {
    return {
      current_level: 'Mid-level',
      next_level: 'Senior',
      timeline_years: 2,
      probability: 0.78,
      required_skills: ['Leadership', 'Architecture', 'Mentoring'],
      salary_growth: 25000,
      progression_path: ['Mid-level Developer', 'Senior Developer', 'Tech Lead']
    };
  }

  // Find job matches (alias for getJobRecommendations)
  async findJobMatches(data: MLAnalysisRequest): Promise<JobMatch[]> {
    return this.getJobRecommendations(data);
  }
}

export const apiService = new APIService();
export default apiService;
