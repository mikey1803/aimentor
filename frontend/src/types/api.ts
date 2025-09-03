// API Response Types for CareerPath AI ML Backend

export interface SalaryPrediction {
  predicted_salary: number;
  confidence: number;
  experience_level: string;
  factors: {
    experience_impact: number;
    education_impact: number;
    skills_impact: number;
    location_impact: number;
  };
}

export interface JobMatch {
  job_title: string;
  company: string;
  match_score: number;
  location: string;
  requirements: string[];
  salary_range: string;
  job_type: string;
  confidence: number;
  reasons: string[];
}

export interface CareerProgression {
  current_level: string;
  next_level: string;
  timeline_years: number;
  probability: number;
  required_skills: string[];
  salary_growth: number;
  progression_path: string[];
}

export interface ResumeAnalysis {
  extracted_skills: string[];
  experience_level: string;
  education_level: string;
  sentiment_score: number;
  recommendations: string[];
  skill_gaps: string[];
  market_value_score: number;
}

export interface MLAnalysisRequest {
  resume_text?: string;
  years_experience?: number;
  education_level?: string;
  current_role?: string;
  skills?: string[];
  location?: string;
  target_roles?: string[];
}

export interface MLAnalysisResponse {
  salary_prediction: SalaryPrediction;
  job_matches: JobMatch[];
  career_progression: CareerProgression;
  resume_analysis: ResumeAnalysis;
  generated_at: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface APIError {
  error: string;
  details?: string;
  status: number;
}
