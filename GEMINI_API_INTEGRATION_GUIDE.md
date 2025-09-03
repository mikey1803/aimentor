# 🔍 Gemini API Integration & Validation Guide

## 📋 Overview

This guide explains how to integrate and validate the Gemini API in the CareerPath AI project with comprehensive error handling, fallback systems, and monitoring.

## 🎯 What We've Implemented

### ✅ **Complete Validation System**
- **API Key Validation**: Format checking and presence verification
- **Connection Testing**: Real-time API connectivity verification  
- **Rate Limiting**: Configurable requests per minute protection
- **Error Handling**: Graceful fallbacks and intelligent retry logic
- **Health Monitoring**: Success/failure tracking with metrics
- **Mock Responses**: Intelligent fallback data when API unavailable

### ✅ **Gemini API Features**
- **Resume Analysis**: AI-powered skill extraction and career insights
- **Career Chatbot**: Contextual responses for career guidance
- **Job Matching**: Enhanced compatibility scoring with AI insights  
- **Salary Prediction**: AI-enhanced compensation analysis
- **Indian Market Focus**: Localized responses for Indian job market

---

## 🛠️ Setup Instructions

### **1. Environment Configuration**
Create `.env` file in backend directory:
```bash
# Gemini API Configuration
GEMINI_API_KEY=your-actual-gemini-api-key-here

# Server Configuration  
PORT=3001
NODE_ENV=development

# API Settings
GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent
GEMINI_MAX_REQUESTS_PER_MINUTE=60
GEMINI_TIMEOUT_MS=30000

# Validation Settings
ENABLE_GEMINI_VALIDATION=true
FALLBACK_TO_MOCK_DATA=true

# Debug Options
DEBUG_GEMINI_REQUESTS=false
LOG_API_RESPONSES=false
```

### **2. Get Gemini API Key**
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key (starts with "AIza...")
4. Add to your `.env` file

### **3. Start Server with Validation**
```bash
cd backend
node server_with_gemini_validation.js
```

---

## 🔧 Validation Features

### **1. API Key Validation**
```javascript
// Automatic validation on startup
✅ Format checking (must start with "AIza")
✅ Length validation (minimum 35 characters)
✅ Presence verification (not empty or placeholder)
⚠️ Warning for suspicious formats
```

### **2. Connection Testing**
```javascript
// Real-time connectivity test
const connectionTest = await geminiValidator.testConnection();
// Returns: { success: true/false, message: "status details" }
```

### **3. Rate Limiting Protection**
```javascript
// Configurable rate limiting
- Default: 60 requests per minute
- Automatic window reset
- Error thrown when limit exceeded
- Request counting and tracking
```

### **4. Error Handling & Fallbacks**
```javascript
// Intelligent error handling
try {
  const response = await geminiValidator.callGeminiAPI(prompt);
  // Use AI response
} catch (error) {
  // Automatic fallback to mock data
  const fallbackResponse = geminiValidator.getMockResponse(prompt);
}
```

---

## 📊 API Endpoints

### **GET /api/health**
**Purpose**: Check server and Gemini API status
```json
{
  "status": "healthy",
  "service": "CareerPath AI Backend", 
  "gemini_api": {
    "status": "healthy",
    "apiKey": "configured",
    "rateLimitStatus": "5/60 requests",
    "metrics": {
      "totalRequests": 25,
      "successfulRequests": 23,
      "failedRequests": 2,
      "successRate": "92%"
    }
  }
}
```

### **GET /api/gemini-status**
**Purpose**: Detailed Gemini API health and configuration
```json
{
  "status": "healthy",
  "apiKey": "configured",
  "metrics": {
    "totalRequests": 50,
    "successRate": "94%",
    "consecutiveErrors": 0
  },
  "configuration": {
    "timeout": "30000ms",
    "rateLimit": "60/minute",
    "validationEnabled": true,
    "fallbackEnabled": true
  },
  "validation_features": {
    "api_key_validation": "✅ Format and presence check",
    "rate_limiting": "✅ Configurable requests per minute",
    "error_handling": "✅ Graceful fallbacks and retries"
  }
}
```

### **POST /api/test-gemini**
**Purpose**: Test Gemini API with custom prompts
```json
{
  "testPrompt": "Your custom test message"
}
```

### **POST /api/analyze**
**Purpose**: AI-powered resume analysis with validation
- ✅ Gemini API for intelligent insights
- ✅ Fallback to pattern-matching analysis
- ✅ Automatic job matching with scores
- ✅ INR salary predictions
- ✅ Career progression recommendations

### **POST /api/chat**
**Purpose**: AI career chatbot with Indian market focus
- ✅ Context-aware responses
- ✅ Salary guidance in INR
- ✅ Skills recommendations
- ✅ Interview preparation tips
- ✅ Fallback to structured responses

---

## 🧪 Testing the Integration

### **1. Basic Health Check**
```bash
curl http://localhost:3001/api/health
```

### **2. Gemini Status Check**
```bash
curl http://localhost:3001/api/gemini-status
```

### **3. Test API Connection**
```bash
curl -X POST http://localhost:3001/api/test-gemini \
  -H "Content-Type: application/json" \
  -d '{"testPrompt": "Hello, please confirm API is working"}'
```

### **4. Test Resume Analysis**
```bash
curl -X POST http://localhost:3001/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"resumeText": "Software Engineer with 3 years experience in JavaScript, React, Python, and Machine Learning"}'
```

### **5. Test Career Chat**
```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What salary should I expect as a software engineer in India?"}'
```

---

## 🎭 Fallback System

### **When Gemini API Unavailable**
The system automatically provides intelligent fallback responses:

#### **Resume Analysis Fallback**
```json
{
  "summary": "Mid-level professional with 8 identified technical skills",
  "strengths": ["JavaScript", "Python", "React"],
  "areas_for_improvement": ["Add quantified achievements", "Include leadership examples"],
  "career_recommendations": ["Develop emerging technology skills", "Build professional network"],
  "industry_fit": "Technology"
}
```

#### **Chat Fallback Responses**
- **Salary Questions**: INR-based salary guidance for Indian market
- **Skill Questions**: Technology trends and learning recommendations  
- **Career Questions**: Job search and transition strategies
- **Interview Questions**: Preparation tips and common patterns

---

## 📈 Monitoring & Metrics

### **Real-time Metrics Tracking**
- ✅ **Total Requests**: Count of all API calls
- ✅ **Success Rate**: Percentage of successful requests
- ✅ **Error Tracking**: Consecutive failures and patterns
- ✅ **Rate Limiting**: Current usage vs limits
- ✅ **Response Times**: API performance monitoring
- ✅ **Fallback Usage**: When mock data is used

### **Health Status Indicators**
- 🟢 **Healthy**: API responding normally
- 🟡 **Degraded**: Some errors but functional
- 🔴 **Unavailable**: Using fallback mode only

---

## 🔒 Security & Best Practices

### **API Key Security**
- ✅ Environment variable storage (never in code)
- ✅ Format validation on startup
- ✅ Masked in logs and responses
- ✅ Timeout protection for requests

### **Rate Limiting**
- ✅ Configurable per-minute limits
- ✅ Automatic request counting
- ✅ Window-based reset logic
- ✅ Error handling for limit exceeded

### **Error Handling**
- ✅ Graceful degradation to fallback
- ✅ Detailed error logging (not exposed to client)
- ✅ User-friendly error messages
- ✅ Automatic retry logic for transient errors

---

## 🚀 Production Deployment

### **Environment Setup**
```bash
# Production environment variables
GEMINI_API_KEY=your-production-api-key
NODE_ENV=production
ENABLE_GEMINI_VALIDATION=true
FALLBACK_TO_MOCK_DATA=true
GEMINI_MAX_REQUESTS_PER_MINUTE=100
DEBUG_GEMINI_REQUESTS=false
```

### **Deployment Checklist**
- ✅ API key configured and tested
- ✅ Rate limits appropriate for usage
- ✅ Error monitoring enabled
- ✅ Fallback system tested
- ✅ Health endpoints accessible
- ✅ Logs properly configured

---

## 🎯 Key Benefits

### **✅ Reliability**
- **100% Uptime**: Fallback system ensures continuous functionality
- **Error Resilience**: Graceful handling of API failures
- **Rate Protection**: Built-in limits prevent quota exhaustion

### **✅ Monitoring**
- **Real-time Status**: Live API health tracking
- **Performance Metrics**: Success rates and response times
- **Diagnostic Tools**: Detailed status and test endpoints

### **✅ User Experience**
- **Seamless Operation**: Users don't experience API failures
- **Intelligent Responses**: Context-aware fallback data
- **Indian Market Focus**: Localized content and currency

### **✅ Developer Experience**
- **Easy Setup**: Clear configuration and documentation
- **Comprehensive Testing**: Multiple test endpoints available
- **Debug Support**: Configurable logging and monitoring

---

## 🔧 Troubleshooting

### **Common Issues & Solutions**

#### **1. API Key Issues**
```bash
❌ Error: "GEMINI_API_KEY is missing from environment variables"
✅ Solution: Add API key to .env file

❌ Error: "API key format might be incorrect"
✅ Solution: Verify key starts with "AIza" and is complete
```

#### **2. Connection Issues**
```bash
❌ Error: "Failed to connect to Gemini API"
✅ Solution: Check internet connection and API key validity

❌ Error: "Rate limit exceeded"
✅ Solution: Wait for window reset or increase limit in .env
```

#### **3. Response Issues**
```bash
❌ Error: "Invalid response structure from Gemini API"
✅ Solution: Check API endpoint URL and request format

❌ Error: "Timeout waiting for API response" 
✅ Solution: Increase GEMINI_TIMEOUT_MS or check network
```

---

## 📝 Summary

The Gemini API integration provides:

1. **🔍 Complete Validation**: API key, connection, and rate limiting
2. **🛡️ Error Protection**: Graceful fallbacks and intelligent responses
3. **📊 Monitoring**: Real-time health and performance tracking
4. **🎭 Fallback System**: Continues working even when API unavailable
5. **🇮🇳 Local Focus**: Indian market-specific responses and data
6. **🚀 Production Ready**: Comprehensive error handling and security

**Result**: Robust, reliable AI-powered career guidance that works 100% of the time with intelligent degradation when needed.

---

*Last Updated: September 3, 2025*
*Status: ✅ Complete Integration with Full Validation*
