# AI-Powered Research Visualizer Backend

## 🚀 Quick Start

1. Get Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add your API key to `.env` file:
   ```
   GEMINI_API_KEY=your-actual-api-key-here
   ```
3. Start the server:
   ```bash
   npm start
   ```

## 📡 API Endpoints

### 1. Health Check
```
GET /api/health
```

### 2. Text Analysis (Main Feature)
```
POST /api/analyze
```

### 3. Chat/Q&A
```
POST /api/chat
```

### 4. Word Frequency (For Charts)
```
POST /api/word-frequency
```

### 5. Job Recommendations 🆕
```
POST /api/recommend-jobs
```
**Request:**
```json
{
  "skills": ["Python", "JavaScript", "React", "SQL"]
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "recommendedJobs": [
      {
        "id": 1,
        "title": "Data Scientist",
        "matchScore": 85.2,
        "salary_range": "$80k - $120k",
        "required_skills": ["Python", "SQL", "..."],
        "matchingSkills": 3
      }
    ],
    "userSkills": ["Python", "JavaScript", "React", "SQL"],
    "totalJobsAnalyzed": 8
  }
}
```

### 6. Skill Gap Analysis 🆕
```
POST /api/skill-gap
```
**Request:**
```json
{
  "skills": ["Python", "JavaScript", "HTML"],
  "targetJob": "Data Scientist"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "targetJob": { "title": "Data Scientist", "..." },
    "readinessScore": 65.5,
    "matchingSkills": ["Python"],
    "missingRequired": ["Machine Learning", "Statistics", "SQL"],
    "learningResources": [
      {
        "skill": "Machine Learning",
        "resource": "Machine Learning Course (Coursera)",
        "timeToLearn": "8-12 weeks",
        "difficulty": "Intermediate",
        "priority": "High"
      }
    ],
    "careerAdvice": "You are 65.5% ready for this role. Focus on learning: Machine Learning, Statistics, SQL"
  }
}
```

## 🎯 Frontend Integration Examples

### Basic Fetch Example:
```javascript
// Analyze text
const response = await fetch('http://localhost:3001/api/analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: userInput })
});
const result = await response.json();
```

### Chat Example:
```javascript
// Ask question
const response = await fetch('http://localhost:3001/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ 
    question: "What is this document about?",
    context: documentText 
  })
});
const result = await response.json();
```

## 📊 Data for Visualizations

- **Word Cloud**: Use `keywords` array from `/api/analyze`
- **Sentiment Pie Chart**: Use `sentiment` object from `/api/analyze`
- **Word Frequency Bar Chart**: Use data from `/api/word-frequency`
- **Themes**: Use `themes` array for category charts

## 🛠️ Error Handling

All endpoints return errors in this format:
```json
{
  "success": false,
  "error": "Error message here"
}
```

## 🔧 Environment Variables

- `GEMINI_API_KEY`: Your Google Gemini API key
- `PORT`: Server port (default: 3001)
