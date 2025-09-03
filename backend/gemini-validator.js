// Gemini API Validation and Integration System
const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

class GeminiAPIValidator {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    this.apiUrl = process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
    this.maxRequestsPerMinute = parseInt(process.env.GEMINI_MAX_REQUESTS_PER_MINUTE) || 60;
    this.timeoutMs = parseInt(process.env.GEMINI_TIMEOUT_MS) || 30000;
    this.enableValidation = process.env.ENABLE_GEMINI_VALIDATION === 'true';
    this.fallbackToMock = process.env.FALLBACK_TO_MOCK_DATA === 'true';
    this.debugRequests = process.env.DEBUG_GEMINI_REQUESTS === 'true';
    
    // Rate limiting tracking
    this.requestCount = 0;
    this.requestWindow = Date.now();
    
    // API status tracking
    this.apiStatus = {
      isConnected: false,
      lastSuccessTime: null,
      lastErrorTime: null,
      consecutiveErrors: 0,
      totalRequests: 0,
      successfulRequests: 0,
      failedRequests: 0
    };
  }

  // 🔍 Validate API Key Format
  validateApiKeyFormat() {
    if (!this.apiKey) {
      throw new Error('🚨 GEMINI_API_KEY is missing from environment variables');
    }
    
    if (this.apiKey === 'your-gemini-api-key-here') {
      throw new Error('🚨 Please replace GEMINI_API_KEY with your actual API key');
    }
    
    // Basic format validation for Gemini API keys
    if (!this.apiKey.startsWith('AIza') || this.apiKey.length < 35) {
      console.warn('⚠️ API key format might be incorrect. Gemini keys usually start with "AIza"');
    }
    
    return true;
  }

  // 🌐 Test API Connectivity
  async testConnection() {
    try {
      const testPrompt = "Hello, this is a test message. Please respond with 'API connection successful'";
      const response = await this.callGeminiAPI(testPrompt, true);
      
      if (response && response.includes('successful')) {
        this.apiStatus.isConnected = true;
        this.apiStatus.lastSuccessTime = new Date().toISOString();
        console.log('✅ Gemini API connection test: SUCCESS');
        return { success: true, message: 'API connection verified' };
      } else {
        throw new Error('Unexpected response from API');
      }
    } catch (error) {
      this.apiStatus.isConnected = false;
      this.apiStatus.lastErrorTime = new Date().toISOString();
      console.error('❌ Gemini API connection test: FAILED', error.message);
      return { success: false, error: error.message };
    }
  }

  // ⏱️ Rate Limiting Check
  checkRateLimit() {
    const now = Date.now();
    const oneMinute = 60 * 1000;
    
    // Reset counter if window has passed
    if (now - this.requestWindow > oneMinute) {
      this.requestCount = 0;
      this.requestWindow = now;
    }
    
    if (this.requestCount >= this.maxRequestsPerMinute) {
      throw new Error(`🚨 Rate limit exceeded: ${this.maxRequestsPerMinute} requests per minute`);
    }
    
    this.requestCount++;
    return true;
  }

  // 🔧 Enhanced Gemini API Call with Validation
  async callGeminiAPI(prompt, isTestCall = false) {
    try {
      // Validate setup
      if (this.enableValidation && !isTestCall) {
        this.validateApiKeyFormat();
        this.checkRateLimit();
      }

      this.apiStatus.totalRequests++;

      if (this.debugRequests) {
        console.log('🔄 Sending Gemini API request:', {
          promptLength: prompt.length,
          timestamp: new Date().toISOString(),
          requestCount: this.requestCount
        });
      }

      const requestBody = {
        contents: [{ 
          parts: [{ text: prompt }] 
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH", 
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      };

      const response = await axios.post(
        `${this.apiUrl}?key=${this.apiKey}`,
        requestBody,
        {
          headers: { 
            'Content-Type': 'application/json',
            'User-Agent': 'CareerPath-AI/1.0'
          },
          timeout: this.timeoutMs
        }
      );

      // Validate response structure
      if (!response.data || !response.data.candidates || !response.data.candidates[0]) {
        throw new Error('Invalid response structure from Gemini API');
      }

      const aiResponse = response.data.candidates[0].content.parts[0].text;
      
      // Update success metrics
      this.apiStatus.successfulRequests++;
      this.apiStatus.consecutiveErrors = 0;
      this.apiStatus.lastSuccessTime = new Date().toISOString();
      
      if (this.debugRequests) {
        console.log('✅ Gemini API response received:', {
          responseLength: aiResponse.length,
          finishReason: response.data.candidates[0].finishReason
        });
      }

      return aiResponse;

    } catch (error) {
      // Update error metrics
      this.apiStatus.failedRequests++;
      this.apiStatus.consecutiveErrors++;
      this.apiStatus.lastErrorTime = new Date().toISOString();
      
      console.error('❌ Gemini API error:', {
        message: error.message,
        status: error.response?.status,
        consecutiveErrors: this.apiStatus.consecutiveErrors
      });

      // Return fallback data if enabled
      if (this.fallbackToMock && !isTestCall) {
        console.log('🎭 Using fallback mock data due to API error');
        return this.getMockResponse(prompt);
      }

      throw error;
    }
  }

  // 🎭 Mock Response Generator for Fallback
  getMockResponse(prompt) {
    const promptLower = prompt.toLowerCase();
    
    if (promptLower.includes('resume') || promptLower.includes('analyze')) {
      return `{
        "summary": "Professional with strong technical background and relevant experience",
        "skills": ["JavaScript", "Python", "React", "Data Analysis", "Problem Solving"],
        "experience_level": "Mid-level",
        "industry": "Technology",
        "recommendations": [
          "Add more quantified achievements to demonstrate impact",
          "Include relevant certifications to strengthen profile",
          "Highlight leadership and teamwork experiences"
        ]
      }`;
    }
    
    if (promptLower.includes('career') || promptLower.includes('advice')) {
      return "Based on current market trends, I recommend focusing on developing skills in cloud computing, AI/ML, and data analysis. These are high-demand areas with excellent career growth potential. Consider pursuing relevant certifications and building a portfolio of projects to demonstrate your expertise.";
    }
    
    if (promptLower.includes('salary') || promptLower.includes('compensation')) {
      return "Salary expectations should align with your experience level, skills, and market rates. For software engineers in India: Entry-level (₹4-6 LPA), Mid-level (₹7-12 LPA), Senior (₹12-18 LPA). Consider total compensation including benefits, growth opportunities, and work-life balance.";
    }
    
    return "I'm here to help with your career questions! While the AI service is temporarily unavailable, I can still provide general guidance on career development, skills, and job search strategies.";
  }

  // 📊 Get API Status and Health Metrics
  getHealthStatus() {
    const uptime = this.apiStatus.totalRequests > 0 ? 
      ((this.apiStatus.successfulRequests / this.apiStatus.totalRequests) * 100).toFixed(2) : 0;
    
    return {
      status: this.apiStatus.isConnected ? 'healthy' : 'degraded',
      apiKey: this.apiKey ? 'configured' : 'missing',
      rateLimitStatus: `${this.requestCount}/${this.maxRequestsPerMinute} requests`,
      metrics: {
        totalRequests: this.apiStatus.totalRequests,
        successfulRequests: this.apiStatus.successfulRequests,
        failedRequests: this.apiStatus.failedRequests,
        successRate: `${uptime}%`,
        consecutiveErrors: this.apiStatus.consecutiveErrors,
        lastSuccessTime: this.apiStatus.lastSuccessTime,
        lastErrorTime: this.apiStatus.lastErrorTime
      },
      configuration: {
        timeout: `${this.timeoutMs}ms`,
        rateLimit: `${this.maxRequestsPerMinute}/minute`,
        validationEnabled: this.enableValidation,
        fallbackEnabled: this.fallbackToMock,
        debugMode: this.debugRequests
      }
    };
  }

  // 🔄 Initialize and Test API
  async initialize() {
    console.log('🚀 Initializing Gemini API Validator...');
    
    try {
      this.validateApiKeyFormat();
      console.log('✅ API key format validation: PASSED');
      
      const connectionTest = await this.testConnection();
      if (connectionTest.success) {
        console.log('✅ Gemini API initialization: COMPLETE');
        return true;
      } else {
        console.warn('⚠️ API connection failed, fallback mode enabled');
        return false;
      }
    } catch (error) {
      console.error('❌ Gemini API initialization: FAILED', error.message);
      if (this.fallbackToMock) {
        console.log('🎭 Fallback mode enabled for demo functionality');
      }
      return false;
    }
  }
}

module.exports = GeminiAPIValidator;
