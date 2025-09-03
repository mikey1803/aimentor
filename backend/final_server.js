const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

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
    requirements: ['React', 'TypeScript', 'CSS', '2+ years experience'],
    salary_range: '₹5,50,000-₹9,00,000',
    job_type: 'Full-time'
  },
  {
    job_title: 'Backend Developer',
    company: 'Microservices Inc India',
    location: 'Chennai, India',
    requirements: ['Node.js', 'Express', 'MongoDB', '3+ years experience'],
    salary_range: '₹7,00,000-₹11,00,000',
    job_type: 'Full-time'
  },
  {
    job_title: 'ML Engineer',
    company: 'AI Solutions India',
    location: 'Bangalore, India',
    requirements: ['Python', 'TensorFlow', 'Machine Learning', '4+ years experience'],
    salary_range: '₹12,00,000-₹18,00,000',
    job_type: 'Full-time'
  }
];

// Simple skill extraction function
function extractSkills(resumeText) {
  const skillKeywords = [
    'javascript', 'python', 'react', 'node.js', 'java', 'c++', 'sql',
    'machine learning', 'data analysis', 'aws', 'docker', 'kubernetes',
    'angular', 'vue', 'typescript', 'mongodb', 'postgresql', 'git'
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

// Routes
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'CareerPath AI Backend'
  });
});

app.post('/api/analyze', (req, res) => {
  try {
    const { resumeText } = req.body;
    
    if (!resumeText) {
      return res.status(400).json({ error: 'Resume text is required' });
    }

    // Extract skills from resume
    const extractedSkills = extractSkills(resumeText);
    
    // Determine experience level
    const experienceMarkers = ['year', 'years', 'experience'];
    const hasExperience = experienceMarkers.some(marker => 
      resumeText.toLowerCase().includes(marker)
    );
    
    const experienceLevel = hasExperience ? 'Mid-level' : 'Entry-level';
    
    // Calculate salary prediction in INR
    const baseSalary = experienceLevel === 'Entry-level' ? 400000 : 700000; // Base in INR
    const skillBonus = extractedSkills.length * 50000; // Bonus per skill in INR
    const predictedSalary = baseSalary + skillBonus;

    // Generate job recommendations
    const jobMatches = jobDatabase.map(job => {
      const matchScore = calculateMatchScore(extractedSkills, job.requirements);
      return {
        ...job,
        match_score: matchScore,
        confidence: matchScore / 100,
        reasons: matchScore > 70 ? 
          ['Strong skill match', 'Experience level fit'] : 
          ['Some skill overlap', 'Growth opportunity']
      };
    }).sort((a, b) => b.match_score - a.match_score);

    const response = {
      salary_prediction: {
        predicted_salary: predictedSalary,
        confidence: 0.85,
        experience_level: experienceLevel,
        factors: {
          experience_impact: 0.4,
          education_impact: 0.2,
          skills_impact: 0.3,
          location_impact: 0.1
        }
      },
      job_matches: jobMatches.slice(0, 5),
      career_progression: {
        current_level: experienceLevel,
        next_level: experienceLevel === 'Entry-level' ? 'Mid-level' : 'Senior',
        timeline_years: 2,
        probability: 0.78,
        required_skills: ['Leadership', 'Project Management', 'Advanced Technical Skills'],
        salary_growth: 200000, // Growth in INR
        progression_path: [experienceLevel, 'Senior Developer', 'Tech Lead']
      },
      resume_analysis: {
        extracted_skills: extractedSkills,
        experience_level: experienceLevel,
        education_level: 'Bachelor\'s',
        sentiment_score: 0.8,
        recommendations: [
          'Add quantified achievements with metrics',
          'Include more technical project details',
          'Highlight leadership experience'
        ],
        skill_gaps: ['Cloud Computing', 'DevOps', 'System Design'],
        market_value_score: Math.min(82 + extractedSkills.length * 2, 95)
      },
      generated_at: new Date().toISOString()
    };

    res.json(response);
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze resume' });
  }
});

app.post('/api/job-recommendations', (req, res) => {
  try {
    const { skills = [], years_experience = 0, location, resume_text } = req.body;
    
    // Use skills from request or extract from resume
    const userSkills = skills.length > 0 ? skills : extractSkills(resume_text || '');
    
    const jobMatches = jobDatabase.map(job => {
      const matchScore = calculateMatchScore(userSkills, job.requirements);
      return {
        ...job,
        match_score: matchScore,
        confidence: matchScore / 100,
        reasons: matchScore > 70 ? 
          ['Strong skill match', 'Experience level fit'] : 
          ['Some skill overlap', 'Growth opportunity']
      };
    }).sort((a, b) => b.match_score - a.match_score);

    res.json(jobMatches);
  } catch (error) {
    console.error('Job recommendation error:', error);
    res.status(500).json({ error: 'Failed to get job recommendations' });
  }
});

app.post('/api/chat', (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Simple chat responses based on keywords
    let response = "I'm here to help with your career questions!";
    
    const messageLower = message.toLowerCase();
    
    if (messageLower.includes('salary') || messageLower.includes('pay')) {
      response = "Salary expectations should be based on your experience, skills, and market rates. I recommend researching industry standards for your role and location.";
    } else if (messageLower.includes('skill') || messageLower.includes('learn')) {
      response = "Focus on developing both technical and soft skills. Based on current market trends, cloud computing, AI/ML, and leadership skills are highly valued.";
    } else if (messageLower.includes('job') || messageLower.includes('career')) {
      response = "Job hunting success comes from a strong resume, networking, and interview preparation. Make sure to highlight quantifiable achievements!";
    } else if (messageLower.includes('resume')) {
      response = "A great resume should be concise, achievement-focused, and tailored to each job. Include metrics and specific technologies you've used.";
    }

    res.json({ response });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to process chat message' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 CareerPath AI Backend running on port ${PORT}`);
  console.log(`📊 Job Database: ${jobDatabase.length} jobs loaded`);
  console.log(`✅ All API endpoints ready`);
});

// Error handling
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
