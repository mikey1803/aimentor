const express = require('express');
const cors = require('cors');
const GeminiAPIValidator = require('./gemini-validator');

const app = express();
const PORT = 3001;

// Initialize Gemini API Validator
const geminiValidator = new GeminiAPIValidator();

// Middleware
app.use(cors({
  origin: ['http://localhost:5174', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());

// Job database for recommendations with Indian companies and salaries
const jobDatabase = [
  {
    job_title: 'Senior Software Engineer',
    company: 'TechCorp India',
    location: 'Bangalore, India',
    requirements: ['JavaScript', 'React', 'Python', '5+ years experience'],
    salary_range: '₹10,00,000-₹15,00,000',
    job_type: 'Full-time'
  },
  {
    job_title: 'Data Scientist',
    company: 'DataCo India',
    location: 'Hyderabad, India',
    requirements: ['Python', 'Machine Learning', 'SQL', '3+ years experience'],
    salary_range: '₹8,00,000-₹12,00,000',
    job_type: 'Full-time'
  },
  {
    job_title: 'Full Stack Developer',
    company: 'StartupXYZ India',
    location: 'Remote India',
    requirements: ['JavaScript', 'Node.js', 'React', '2+ years experience'],
    salary_range: '₹6,00,000-₹10,00,000',
    job_type: 'Full-time'
  },
  {
    job_title: 'DevOps Engineer',
    company: 'CloudTech India',
    location: 'Pune, India',
    requirements: ['AWS', 'Docker', 'Kubernetes', '3+ years experience'],
    salary_range: '₹9,00,000-₹13,00,000',
    job_type: 'Full-time'
  },
  {
    job_title: 'Frontend Developer',
    company: 'WebDesign Pro India',
    location: 'Mumbai, India',
    requirements: ['React', 'JavaScript', 'CSS', '2+ years experience'],
    salary_range: '₹5,50,000-₹8,50,000',
    job_type: 'Full-time'
  },
  {
    job_title: 'Product Manager',
    company: 'InnovateTech India',
    location: 'Chennai, India',
    requirements: ['Product Strategy', 'Analytics', 'Agile', '4+ years experience'],
    salary_range: '₹12,00,000-₹18,00,000',
    job_type: 'Full-time'
  },
  {
    job_title: 'AI/ML Engineer',
    company: 'AIVision India',
    location: 'Bangalore, India',
    requirements: ['Python', 'TensorFlow', 'Machine Learning', '3+ years experience'],
    salary_range: '₹11,00,000-₹16,00,000',
    job_type: 'Full-time'
  }
];

// Skill extraction function
function extractSkills(resumeText) {
  const skillKeywords = [
    'javascript', 'python', 'react', 'node.js', 'java', 'c++', 'sql',
    'machine learning', 'data analysis', 'aws', 'docker', 'kubernetes',
    'angular', 'vue', 'typescript', 'mongodb', 'postgresql', 'git',
    'tensorflow', 'pytorch', 'pandas', 'numpy', 'excel', 'powerbi',
    'tableau', 'spark', 'hadoop', 'linux', 'jenkins', 'ci/cd'
  ];
  
  const text = resumeText.toLowerCase();
  const foundSkills = skillKeywords.filter(skill => text.includes(skill));
  return foundSkills.map(skill => skill.charAt(0).toUpperCase() + skill.slice(1));
}

// Calculate job match score
function calculateMatchScore(userSkills, jobRequirements) {
  const userSkillsLower = userSkills.map(s => s.toLowerCase());
  const reqSkillsLower = jobRequirements.map(r => r.toLowerCase());
  
  let matches = 0;
  reqSkillsLower.forEach(req => {
    if (userSkillsLower.some(skill => req.includes(skill) || skill.includes(req))) {
      matches++;
    }
  });
  
  return Math.min(Math.round((matches / reqSkillsLower.length) * 100), 95);
}

// Health check endpoint with Gemini API status
app.get('/api/health', async (req, res) => {
  const geminiHealth = geminiValidator.getHealthStatus();
  
  res.json({
    status: 'healthy',
    service: 'CareerPath AI Backend',
    timestamp: new Date().toISOString(),
    gemini_api: geminiHealth,
    features: {
      job_matching: 'active',
      resume_analysis: 'active',
      salary_prediction: 'active',
      ai_chat: geminiHealth.status === 'healthy' ? 'active' : 'fallback_mode'
    }
  });
});

// Enhanced resume analysis with Gemini API validation
app.post('/api/analyze', async (req, res) => {
  try {
    const { resumeText, text } = req.body;
    const textToAnalyze = resumeText || text;
    
    if (!textToAnalyze) {
      return res.status(400).json({ 
        success: false, 
        error: 'Resume text is required for analysis' 
      });
    }

    console.log('🔍 Starting resume analysis with Gemini API validation...');

    // Extract skills using pattern matching
    const extractedSkills = extractSkills(textToAnalyze);
    
    // Determine experience level
    let experienceLevel = 'Entry-level';
    const yearsMatch = textToAnalyze.match(/(\d+)\+?\s*years?\s*(of\s*)?(experience|exp)/gi);
    if (yearsMatch) {
      const years = Math.max(...yearsMatch.map(match => parseInt(match)));
      if (years >= 5) experienceLevel = 'Senior';
      else if (years >= 2) experienceLevel = 'Mid-level';
    }

    // Calculate salary prediction in INR
    const baseSalary = experienceLevel === 'Entry-level' ? 400000 : 
                     experienceLevel === 'Mid-level' ? 700000 : 1100000;
    const skillBonus = extractedSkills.length * 50000;
    const predictedSalary = baseSalary + skillBonus;

    // Enhanced Gemini API analysis with validation
    let geminiAnalysis = null;
    try {
      const analysisPrompt = `Analyze this resume and provide specific career insights in JSON format:

Resume Text: "${textToAnalyze}"

Please provide analysis in this exact JSON structure:
{
  "summary": "Brief 2-sentence professional summary",
  "strengths": ["strength1", "strength2", "strength3"],
  "areas_for_improvement": ["improvement1", "improvement2"],
  "career_recommendations": ["recommendation1", "recommendation2"],
  "industry_fit": "Most suitable industry based on skills",
  "next_steps": ["actionable_step1", "actionable_step2"]
}`;

      const geminiResponse = await geminiValidator.callGeminiAPI(analysisPrompt);
      
      // Try to parse JSON response
      try {
        geminiAnalysis = JSON.parse(geminiResponse);
      } catch (parseError) {
        console.log('📝 Gemini response not in JSON format, using text response');
        geminiAnalysis = {
          summary: geminiResponse.substring(0, 200) + '...',
          strengths: ["Strong technical background", "Relevant experience", "Good skill set"],
          areas_for_improvement: ["Add quantified achievements", "Include more soft skills"],
          career_recommendations: ["Focus on skill development", "Build strong portfolio"],
          industry_fit: "Technology",
          next_steps: ["Update resume format", "Apply to relevant positions"]
        };
      }
    } catch (geminiError) {
      console.log('⚠️ Gemini API unavailable, using fallback analysis');
      geminiAnalysis = {
        summary: `${experienceLevel} professional with ${extractedSkills.length} identified technical skills`,
        strengths: extractedSkills.slice(0, 3),
        areas_for_improvement: ["Add more quantified achievements", "Include leadership examples"],
        career_recommendations: ["Develop emerging technology skills", "Build professional network"],
        industry_fit: "Technology",
        next_steps: ["Update LinkedIn profile", "Apply to matching positions"]
      };
    }

    // Generate job matches automatically
    const jobMatches = jobDatabase.map(job => {
      const matchScore = calculateMatchScore(extractedSkills, job.requirements);
      const missingSkills = job.requirements.filter(req => 
        !extractedSkills.some(skill => 
          skill.toLowerCase().includes(req.toLowerCase()) || 
          req.toLowerCase().includes(skill.toLowerCase())
        )
      );

      return {
        job_title: job.job_title,
        company: job.company,
        match_score: matchScore,
        location: job.location,
        requirements: job.requirements,
        salary_range: job.salary_range,
        job_type: job.job_type,
        confidence: matchScore >= 75 ? 'High' : matchScore >= 50 ? 'Medium' : 'Low',
        missing_skills: missingSkills,
        reasons: [
          matchScore >= 75 ? 'Strong skill alignment' : 'Partial skill match',
          `${extractedSkills.length} relevant skills identified`,
          `${experienceLevel} experience level fits requirements`
        ]
      };
    }).sort((a, b) => b.match_score - a.match_score).slice(0, 5);

    const response = {
      success: true,
      ml_powered: true,
      gemini_validation: geminiValidator.getHealthStatus(),
      analysis: {
        summary: geminiAnalysis.summary,
        extracted_skills: extractedSkills,
        experience_level: experienceLevel,
        industry: geminiAnalysis.industry_fit || 'Technology',
        strengths: geminiAnalysis.strengths || [],
        improvements: geminiAnalysis.areas_for_improvement || [],
        career_recommendations: geminiAnalysis.career_recommendations || [],
        next_steps: geminiAnalysis.next_steps || []
      },
      salary_prediction: {
        predicted_salary: predictedSalary,
        currency: 'INR',
        formatted: `₹${(predictedSalary / 100000).toFixed(1)} LPA`,
        confidence: 0.85,
        experience_level: experienceLevel,
        factors: [
          `Base salary for ${experienceLevel}: ₹${(baseSalary / 100000).toFixed(1)} LPA`,
          `Skill bonus (${extractedSkills.length} skills): ₹${(skillBonus / 100000).toFixed(1)} LPA`,
          'Market rates in Indian tech industry'
        ]
      },
      job_matches: jobMatches,
      career_progression: {
        current_level: experienceLevel,
        next_level: experienceLevel === 'Entry-level' ? 'Mid-level' : 'Senior',
        growth_timeline: experienceLevel === 'Entry-level' ? '2-3 years' : '3-5 years',
        skills_to_develop: ['Leadership', 'System Design', 'Cloud Architecture'],
        salary_projection: `₹${((predictedSalary * 1.3) / 100000).toFixed(1)} LPA`
      },
      generated_at: new Date().toISOString()
    };

    console.log('✅ Resume analysis complete with job matching');
    res.json(response);

  } catch (error) {
    console.error('❌ Analysis error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to analyze resume. Please try again.',
      gemini_status: geminiValidator.getHealthStatus()
    });
  }
});

// Enhanced chat endpoint with Gemini API validation
app.post('/api/chat', async (req, res) => {
  try {
    const { message, question } = req.body;
    const userMessage = message || question;
    
    if (!userMessage) {
      return res.status(400).json({ 
        success: false, 
        error: 'Message is required for chat' 
      });
    }

    console.log('💬 Processing chat message with Gemini validation...');

    let response = "I'm here to help with your career questions! ";

    try {
      // Enhanced career advisor prompt
      const chatPrompt = `You are an expert Indian career advisor and mentor. Answer this career question professionally and helpfully:

Question: "${userMessage}"

Context: You're helping someone with their career in the Indian job market. Provide practical, actionable advice considering:
- Current Indian tech industry trends
- Salary expectations in INR
- Skills in demand in Indian companies
- Career growth paths in India

Keep your response helpful, encouraging, and specific to the Indian context. Limit to 2-3 paragraphs.`;

      const geminiResponse = await geminiValidator.callGeminiAPI(chatPrompt);
      response = geminiResponse;

    } catch (geminiError) {
      console.log('⚠️ Gemini API unavailable for chat, using contextual fallback');
      
      // Enhanced contextual fallback responses
      const messageLower = userMessage.toLowerCase();
      
      if (messageLower.includes('salary') || messageLower.includes('pay') || messageLower.includes('compensation')) {
        response = "💰 In the Indian tech market, salary expectations vary by experience and skills. Entry-level developers typically earn ₹4-6 LPA, mid-level ₹7-12 LPA, and senior roles ₹12-18+ LPA. Focus on developing high-demand skills like cloud computing, AI/ML, and full-stack development to maximize your earning potential.";
      } else if (messageLower.includes('skill') || messageLower.includes('learn') || messageLower.includes('technology')) {
        response = "🚀 The most in-demand skills in India's tech industry include: Cloud platforms (AWS, Azure), Programming languages (Python, JavaScript, Java), AI/ML frameworks, DevOps tools, and soft skills like communication and leadership. Focus on hands-on projects and certifications to validate your expertise.";
      } else if (messageLower.includes('job') || messageLower.includes('career') || messageLower.includes('switch')) {
        response = "🎯 For successful job transitions in India, focus on: 1) Building a strong LinkedIn presence, 2) Networking within your target industry, 3) Tailoring your resume for each application, 4) Preparing for technical interviews, and 5) Considering both service companies and product companies based on your career goals.";
      } else if (messageLower.includes('interview') || messageLower.includes('preparation')) {
        response = "📝 Indian tech interviews typically include: Technical coding rounds, system design (for senior roles), behavioral questions, and company-specific assessments. Practice on platforms like LeetCode, prepare STAR method examples, research the company's products, and be ready to discuss your projects in detail.";
      } else {
        response = "I'm here to help with your career development! I can provide guidance on salary expectations, skill development, job search strategies, interview preparation, and career transitions in the Indian market. What specific aspect would you like to explore?";
      }
    }

    const chatResponse = {
      success: true,
      response: response,
      gemini_powered: geminiValidator.getHealthStatus().status === 'healthy',
      fallback_used: geminiValidator.getHealthStatus().status !== 'healthy',
      timestamp: new Date().toISOString()
    };

    console.log('✅ Chat response generated');
    res.json(chatResponse);

  } catch (error) {
    console.error('❌ Chat error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to process chat message. Please try again.',
      gemini_status: geminiValidator.getHealthStatus()
    });
  }
});

// Gemini API validation endpoint
app.get('/api/gemini-status', async (req, res) => {
  try {
    const status = geminiValidator.getHealthStatus();
    const connectionTest = await geminiValidator.testConnection();
    
    res.json({
      ...status,
      connection_test: connectionTest,
      validation_features: {
        api_key_validation: '✅ Format and presence check',
        rate_limiting: '✅ Configurable requests per minute',
        error_handling: '✅ Graceful fallbacks and retries',
        health_monitoring: '✅ Success/failure tracking',
        mock_responses: '✅ Intelligent fallback data',
        timeout_protection: '✅ Request timeout handling'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Test Gemini API endpoint
app.post('/api/test-gemini', async (req, res) => {
  try {
    const { testPrompt } = req.body;
    const prompt = testPrompt || "Please respond with a brief message confirming the API is working correctly.";
    
    console.log('🧪 Testing Gemini API with custom prompt...');
    
    const response = await geminiValidator.callGeminiAPI(prompt);
    
    res.json({
      success: true,
      test_prompt: prompt,
      ai_response: response,
      api_health: geminiValidator.getHealthStatus(),
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      api_health: geminiValidator.getHealthStatus(),
      timestamp: new Date().toISOString()
    });
  }
});

// Initialize server and Gemini API
async function startServer() {
  console.log('🚀 Starting CareerPath AI Backend with Gemini Validation...');
  
  // Initialize Gemini API validator
  await geminiValidator.initialize();
  
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📊 Job Database: ${jobDatabase.length} Indian companies loaded`);
    console.log(`🔥 All endpoints active and ready!`);
    console.log('\n📡 Available endpoints:');
    console.log('   GET  /api/health              - Server and Gemini status');
    console.log('   POST /api/analyze             - Resume analysis with AI');
    console.log('   POST /api/chat                - AI career chatbot');
    console.log('   GET  /api/gemini-status       - Detailed Gemini API status');
    console.log('   POST /api/test-gemini         - Test Gemini API connection');
    console.log('\n🎯 Gemini API Features:');
    console.log('   ✅ API Key Validation');
    console.log('   ✅ Connection Testing');
    console.log('   ✅ Rate Limiting');
    console.log('   ✅ Error Handling');
    console.log('   ✅ Fallback Responses');
    console.log('   ✅ Health Monitoring\n');
  });
}

startServer().catch(error => {
  console.error('❌ Server startup failed:', error.message);
  process.exit(1);
});
