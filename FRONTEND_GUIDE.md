# Frontend Build Guide - CareerPath AI

## 🎯 **Project Overview**
Build a React frontend that connects to the backend API (running on `http://localhost:3001`) to create an AI-powered career guidance platform.

## 🏗️ **Quick Setup**

### 1. Create React App
```bash
cd d:/hackthon
npx create-react-app frontend
cd frontend
```

### 2. Install Required Dependencies
```bash
npm install axios recharts react-wordcloud framer-motion
npm install @tailwindcss/forms tailwindcss
```

### 3. Setup Tailwind CSS
```bash
npx tailwindcss init
```

## 📊 **API Endpoints Available**

| Endpoint | Method | Purpose | Data for UI |
|----------|--------|---------|-------------|
| `/api/analyze` | POST | Analyze resume text | Summary, keywords, sentiment |
| `/api/recommend-jobs` | POST | Get job matches | Job cards with match scores |
| `/api/chat` | POST | Q&A chatbot | Chat responses |
| `/api/word-frequency` | POST | Word frequency | Word cloud data |

## 🎨 **UI Components to Build**

### **1. Landing Page**
- **File upload** (PDF/text)
- **Text area** for manual input
- **Skills input** (comma-separated)
- **"Analyze" button**

### **2. Results Dashboard**
- **Summary card** (AI-generated summary)
- **Job recommendations** (cards with match scores)
- **Skills visualization** (word cloud)
- **Charts** (bar chart, pie chart)

### **3. Chat Interface**
- **Chat window**
- **Input field** for questions
- **Message history**

## 📱 **Sample API Calls**

### Job Recommendations:
```javascript
const getJobRecommendations = async (skills) => {
  const response = await axios.post('http://localhost:3001/api/recommend-jobs', {
    skills: skills // ["Python", "React", "JavaScript"]
  });
  return response.data;
};
```

### Text Analysis:
```javascript
const analyzeText = async (text) => {
  const response = await axios.post('http://localhost:3001/api/analyze', {
    text: text
  });
  return response.data;
};
```

### Chat:
```javascript
const chatWithAI = async (question, context) => {
  const response = await axios.post('http://localhost:3001/api/chat', {
    question: question,
    context: context
  });
  return response.data;
};
```

## 🎨 **UI Layout Structure**

```
App.js
├── Header (Navigation)
├── UploadSection (File upload + text input)
├── SkillsInput (Manual skills entry)
├── ResultsDashboard
│   ├── SummaryCard
│   ├── JobCards (with match scores)
│   ├── WordCloud
│   ├── Charts (Recharts)
│   └── ChatBot
└── Footer
```

## 📊 **Visualization Examples**

### 1. Job Match Bar Chart (Recharts):
```javascript
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const JobMatchChart = ({ jobs }) => {
  const data = jobs.map(job => ({
    name: job.title,
    matchScore: job.matchScore,
    salary: job.salary_range
  }));

  return (
    <BarChart width={600} height={300} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="matchScore" fill="#8884d8" />
    </BarChart>
  );
};
```

### 2. Word Cloud:
```javascript
import WordCloud from 'react-wordcloud';

const SkillsWordCloud = ({ keywords }) => {
  const words = keywords.map(keyword => ({
    text: keyword,
    value: Math.random() * 100 + 10
  }));

  return <WordCloud words={words} />;
};
```

### 3. Job Cards:
```javascript
const JobCard = ({ job }) => (
  <div className="bg-white p-6 rounded-lg shadow-md border">
    <h3 className="text-xl font-bold">{job.title}</h3>
    <p className="text-gray-600">{job.description}</p>
    <div className="mt-4">
      <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
        {job.matchScore}% Match
      </span>
      <span className="ml-2 text-gray-500">{job.salary_range}</span>
    </div>
    <div className="mt-2">
      <p className="text-sm text-gray-500">
        Required: {job.required_skills.slice(0, 3).join(', ')}
      </p>
    </div>
  </div>
);
```

## 🎯 **Sample Data Structure**

### Job Recommendations Response:
```javascript
{
  "success": true,
  "data": {
    "recommendedJobs": [
      {
        "id": 2,
        "title": "Frontend Developer",
        "matchScore": 85.2,
        "salary_range": "$60k - $90k",
        "required_skills": ["JavaScript", "React", "HTML"],
        "description": "Build user interfaces..."
      }
    ],
    "userSkills": ["Python", "React"],
    "totalJobsAnalyzed": 8
  }
}
```

## 🚀 **Step-by-Step Development**

### Day 1 (Today):
1. ✅ Setup React app
2. ✅ Create basic layout
3. ✅ Add file upload component
4. ✅ Test API connection

### Day 2:
1. ✅ Build job recommendation cards
2. ✅ Add charts with Recharts
3. ✅ Implement chat interface
4. ✅ Style with Tailwind

### Day 3:
1. ✅ Polish UI/UX
2. ✅ Add animations
3. ✅ Test all features
4. ✅ Deploy demo

## 🔧 **Environment Setup**

Create `.env` file in frontend:
```
REACT_APP_API_URL=http://localhost:3001/api
```

## 🎨 **Design Tips**

- **Use Tailwind** for quick styling
- **Make it responsive** (mobile-friendly)
- **Add loading states** for API calls
- **Use cards** for job recommendations
- **Dark/light theme** toggle (bonus)

## 🚀 **Deployment Ready**

When ready to deploy:
1. **Build**: `npm run build`
2. **Deploy**: Vercel/Netlify
3. **Update API URL** in production

## 🎯 **Success Metrics**

- ✅ User can upload resume
- ✅ Shows job recommendations with scores
- ✅ Displays visualizations (charts, word cloud)
- ✅ Chat works for Q&A
- ✅ Mobile responsive
- ✅ Looks professional

**The backend is ready - start building! 🚀**
