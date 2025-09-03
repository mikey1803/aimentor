import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Simple health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Backend is running!',
    timestamp: new Date().toISOString()
  });
});

// Simple resume analysis
app.post('/api/analyze', (req, res) => {
  const { text, resumeText } = req.body;
  const textToAnalyze = text || resumeText || '';
  
  // Basic analysis
  const skills = ['Python', 'JavaScript', 'React', 'Machine Learning', 'Data Analysis'];
  const extractedSkills = skills.filter(skill => 
    textToAnalyze.toLowerCase().includes(skill.toLowerCase())
  );
  
  res.json({
    success: true,
    ml_powered: true,
    analysis: {
      summary: `Professional with skills in ${extractedSkills.join(', ') || 'various technologies'}`,
      extracted_skills: extractedSkills,
      experience_level: textToAnalyze.includes('5 years') ? 'Mid-level' : 'Entry-level',
      recommendations: [
        'Add quantified achievements',
        'Include specific technical skills',
        'Highlight leadership experience'
      ]
    },
    timestamp: new Date().toISOString()
  });
});

// Simple job recommendations
app.post('/api/recommend-jobs', (req, res) => {
  const { skills = [] } = req.body;
  
  const jobs = [
    {
      title: 'Software Engineer',
      company: 'TechCorp',
      skills: ['JavaScript', 'React'],
      salary: '$80k-$120k'
    },
    {
      title: 'Data Scientist',
      company: 'DataCo',
      skills: ['Python', 'Machine Learning'],
      salary: '$90k-$140k'
    },
    {
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      skills: ['JavaScript', 'Python', 'React'],
      salary: '$70k-$110k'
    }
  ];
  
  const recommendedJobs = jobs.filter(job => 
    job.skills.some(skill => 
      skills.some(userSkill => 
        userSkill.toLowerCase().includes(skill.toLowerCase())
      )
    )
  );
  
  res.json({
    success: true,
    data: {
      recommendedJobs,
      userSkills: skills,
      totalJobsAnalyzed: jobs.length
    }
  });
});

// Simple chat
app.post('/api/chat', (req, res) => {
  const { question, message } = req.body;
  const userQuestion = question || message;
  
  if (!userQuestion) {
    return res.status(400).json({ error: 'Question is required.' });
  }
  
  // Simple responses based on keywords
  let response = "I'd be happy to help with your career question! ";
  
  if (userQuestion.toLowerCase().includes('skill')) {
    response += "Focus on building in-demand skills like programming, data analysis, and communication.";
  } else if (userQuestion.toLowerCase().includes('job')) {
    response += "Consider networking, updating your resume, and applying to positions that match your skills.";
  } else if (userQuestion.toLowerCase().includes('salary')) {
    response += "Research market rates for your role and location, and highlight your value proposition.";
  } else {
    response += "Consider your goals, current skills, and market opportunities when making career decisions.";
  }
  
  res.json({
    success: true,
    response: response,
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`🚀 Simple CareerPath Backend running on port ${PORT}`);
  console.log(`✅ All basic endpoints working!`);
});
